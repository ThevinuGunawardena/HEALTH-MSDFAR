import { Injectable, OnDestroy, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subject, Subscription, forkJoin, interval, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment.development';
import { AuthService } from './auth.service';
import { CertificateRequestResponse, CertificateRequestService } from './certificate-request.service';

export type NotificationStatus = 'Pending' | 'Confirmed' | 'Approved' | 'Rejected';

export interface AdminNotificationItem {
    id: string; // e.g. "cert-8039" or "rep-12"
    kind: 'certificate' | 'replacement';
    requestId: number;
    refNumber: string;
    replacementRefNumber?: string | null;
    companyName: string;
    country: string;
    certificateType: 'EU' | 'NONEU';
    status: NotificationStatus;
    createdAt: string;
    isRead: boolean;
    /** True when the notification is still Pending AND has not been marked read yet */
    isNew: boolean;
    title: string;
    subtitle: string;
    reason?: string | null;
    cancelsAndReplacesRef?: string | null;
    cancelsAndReplacesDate?: string | Date | null;
}

const SEEN_STORAGE_KEY = 'dfar_admin_seen_notifications_v1';
const SOUND_STORAGE_KEY = 'dfar_admin_notif_sound_v1';
const PING_STORAGE_KEY = 'dfar_new_submission_ping';

@Injectable({
    providedIn: 'root'
})
export class AdminNotificationService implements OnDestroy {
    private readonly _allNotifications = signal<AdminNotificationItem[]>([]);
    private readonly _loading = signal<boolean>(false);
    private readonly _hasNewPulse = signal<boolean>(false);
    private readonly _lastCheckedAt = signal<Date | null>(null);
    private readonly _soundEnabled = signal<boolean>(true);

    /** All submitted company notifications (Pending + Confirmed/Approved + Rejected), newest first */
    readonly allNotifications = this._allNotifications.asReadonly();

    /** Pending notifications awaiting Admin review (used for bell badge & quick dropdown) */
    readonly notifications = computed(() => this._allNotifications().filter((n) => n.status === 'Pending'));

    /** Brand-new / unread pending notifications */
    readonly newNotifications = computed(() => this._allNotifications().filter((n) => n.isNew));

    /** Already-processed notifications (Confirmed / Approved / Rejected) */
    readonly processedNotifications = computed(() => this._allNotifications().filter((n) => n.status !== 'Pending'));

    readonly loading = this._loading.asReadonly();
    readonly hasNewPulse = this._hasNewPulse.asReadonly();
    readonly lastCheckedAt = this._lastCheckedAt.asReadonly();
    readonly soundEnabled = this._soundEnabled.asReadonly();

    readonly unreadCount = computed(() => this.newNotifications().length);
    readonly pendingCount = computed(() => this.notifications().length);
    readonly allCount = computed(() => this._allNotifications().length);
    readonly processedCount = computed(() => this.processedNotifications().length);

    readonly pendingCertificatesCount = computed(
        () => this.notifications().filter((n) => n.kind === 'certificate').length
    );
    readonly pendingReplacementsCount = computed(
        () => this.notifications().filter((n) => n.kind === 'replacement').length
    );
    readonly allCertificatesCount = computed(
        () => this._allNotifications().filter((n) => n.kind === 'certificate').length
    );
    readonly allReplacementsCount = computed(
        () => this._allNotifications().filter((n) => n.kind === 'replacement').length
    );
    readonly todayCount = computed(() => {
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const cutoff = startOfToday.getTime();
        return this._allNotifications().filter((n) => new Date(n.createdAt).getTime() >= cutoff).length;
    });

    private readonly _newSubmissions$ = new Subject<AdminNotificationItem[]>();
    readonly newSubmissions$ = this._newSubmissions$.asObservable();

    private pollSub: Subscription | null = null;
    private hasInitialized = false;
    private knownPendingIds = new Set<string>();
    private seenIds = new Set<string>();
    private pulseTimeout: any = null;
    private storageHandler: ((e: StorageEvent) => void) | null = null;
    private focusHandler: (() => void) | null = null;

    constructor(
        private http: HttpClient,
        private certificateRequestService: CertificateRequestService,
        private authService: AuthService,
        private router: Router
    ) {
        this.loadSeenIds();
        this.loadSoundPreference();
    }

    isAdminOrOfficer(): boolean {
        if (!this.authService.isLoggedIn()) return false;
        const role = (this.authService.getUserRole() || '').trim().toLowerCase();
        return role === 'admin' || role === 'user';
    }

    startPolling(): void {
        if (!this.isAdminOrOfficer()) {
            this.stopPolling();
            return;
        }

        if (this.pollSub) {
            return;
        }

        this.loadSeenIds();
        this.loadSoundPreference();
        this.refreshNow();

        // Poll every 10 seconds for near real-time admin alerts
        this.pollSub = interval(10000).subscribe(() => {
            if (this.isAdminOrOfficer() && !document.hidden) {
                this.refreshNow();
            }
        });

        // Instant cross-tab notification trigger
        if (typeof window !== 'undefined') {
            this.storageHandler = (e: StorageEvent) => {
                if (e.key === PING_STORAGE_KEY && this.isAdminOrOfficer()) {
                    this.refreshNow();
                } else if (e.key === SEEN_STORAGE_KEY) {
                    this.loadSeenIds();
                    this.syncReadFlags();
                } else if (e.key === SOUND_STORAGE_KEY) {
                    this.loadSoundPreference();
                }
            };
            window.addEventListener('storage', this.storageHandler);

            this.focusHandler = () => {
                if (this.isAdminOrOfficer()) {
                    this.refreshNow();
                }
            };
            window.addEventListener('focus', this.focusHandler);
        }
    }

    stopPolling(): void {
        if (this.pollSub) {
            this.pollSub.unsubscribe();
            this.pollSub = null;
        }
        if (typeof window !== 'undefined') {
            if (this.storageHandler) {
                window.removeEventListener('storage', this.storageHandler);
                this.storageHandler = null;
            }
            if (this.focusHandler) {
                window.removeEventListener('focus', this.focusHandler);
                this.focusHandler = null;
            }
        }
        this.hasInitialized = false;
        this.knownPendingIds.clear();
        this._allNotifications.set([]);
        this._hasNewPulse.set(false);
        this._lastCheckedAt.set(null);
    }

    /** Called by company submission forms to ping any open admin tabs immediately */
    static notifySubmissionCreated(): void {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem(PING_STORAGE_KEY, String(Date.now()));
            }
        } catch {}
    }

    toggleSound(): void {
        const next = !this._soundEnabled();
        this._soundEnabled.set(next);
        try {
            localStorage.setItem(SOUND_STORAGE_KEY, next ? '1' : '0');
        } catch {}
        if (next) {
            this.playNotificationChime();
        }
    }

    refreshNow(): void {
        if (!this.isAdminOrOfficer()) return;

        this._loading.set(true);

        const certReq$ = this.certificateRequestService.getRequests().pipe(catchError(() => of([] as CertificateRequestResponse[])));
        const repReq$ = this.http
            .get<any[]>(`${environment.apiBaseUrl}/api/replacement-requests`)
            .pipe(catchError(() => of([] as any[])));

        forkJoin({ certs: certReq$, reps: repReq$ }).subscribe({
            next: ({ certs, reps }) => {
                const items: AdminNotificationItem[] = [];

                // 1. All submitted Certificate Requests (Pending, Confirmed, Rejected)
                for (const r of certs || []) {
                    if (r.hasFormSubmitted !== true) continue;

                    const status = this.normalizeCertStatus(r.status);
                    const type: 'EU' | 'NONEU' = this.normalizeType(r.certificateType);
                    const country = r.countryName || (type === 'EU' ? 'European Union' : 'Non-EU');
                    const company = r.companyName || 'Company';
                    const ref = r.referenceNumber || `REQ-${r.id}`;
                    const id = `cert-${r.id}`;
                    const isRead = status !== 'Pending' ? true : this.seenIds.has(id);

                    const subtitle =
                        status === 'Pending'
                            ? `${company} submitted a ${country} (${type}) certificate request for verification.`
                            : status === 'Confirmed'
                              ? `${company} · ${country} (${type}) certificate request has been confirmed.`
                              : `${company} · ${country} (${type}) certificate request was rejected.`;

                    items.push({
                        id,
                        kind: 'certificate',
                        requestId: r.id,
                        refNumber: ref,
                        companyName: company,
                        country,
                        certificateType: type,
                        status,
                        createdAt: r.createdAt || new Date().toISOString(),
                        isRead,
                        isNew: status === 'Pending' && !isRead,
                        title:
                            status === 'Pending'
                                ? `New Certificate Submission: ${ref}`
                                : `Certificate Submission (${status}): ${ref}`,
                        subtitle,
                        cancelsAndReplacesRef: r.cancelsAndReplacesRef,
                        cancelsAndReplacesDate: r.cancelsAndReplacesDate
                    });
                }

                // 2. All Replacement Requests (Pending, Approved, Rejected)
                for (const rep of reps || []) {
                    const status = this.normalizeRepStatus(rep.status);
                    const id = `rep-${rep.id}`;
                    const company = rep.companyName || 'Company';
                    const country = rep.country || 'N/A';
                    const ref = rep.originalReferenceNumber || `REP-${rep.id}`;
                    const isRead = status !== 'Pending' ? true : this.seenIds.has(id);

                    const subtitle =
                        status === 'Pending'
                            ? `${company} requested a replacement for ${ref} (${country}).`
                            : status === 'Approved'
                              ? `Replacement for ${ref} (${company}) approved${rep.replacementReferenceNumber ? ` → ${rep.replacementReferenceNumber}` : ''}.`
                              : `Replacement request for ${ref} (${company}) was rejected.`;

                    items.push({
                        id,
                        kind: 'replacement',
                        requestId: rep.id,
                        refNumber: ref,
                        replacementRefNumber: rep.replacementReferenceNumber || null,
                        companyName: company,
                        country,
                        certificateType: String(rep.certificateType || '').toUpperCase() === 'EU' ? 'EU' : 'NONEU',
                        status,
                        createdAt: rep.createdAt || new Date().toISOString(),
                        isRead,
                        isNew: status === 'Pending' && !isRead,
                        title:
                            status === 'Pending'
                                ? `Replacement Request: ${ref}`
                                : `Replacement Request (${status}): ${ref}`,
                        subtitle,
                        reason: rep.reason || null
                    });
                }

                // Sort newest first
                items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

                const pendingItems = items.filter((i) => i.status === 'Pending');

                // Detect brand new pending arrivals since the previous poll
                const newlyArrived: AdminNotificationItem[] = [];
                if (this.hasInitialized) {
                    for (const item of pendingItems) {
                        if (!this.knownPendingIds.has(item.id)) {
                            newlyArrived.push(item);
                        }
                    }
                }

                this.knownPendingIds = new Set(pendingItems.map((i) => i.id));
                this.hasInitialized = true;
                this._allNotifications.set(items);
                this._lastCheckedAt.set(new Date());
                this._loading.set(false);

                if (newlyArrived.length > 0) {
                    this.triggerPulse();
                    this.playNotificationChime();
                    this._newSubmissions$.next(newlyArrived);
                }
            },
            error: () => {
                this._loading.set(false);
            }
        });
    }

    markAsRead(notificationId: string): void {
        if (!notificationId) return;
        this.seenIds.add(notificationId);
        this.saveSeenIds();
        this.syncReadFlags();
    }

    markAsUnread(notificationId: string): void {
        if (!notificationId) return;
        this.seenIds.delete(notificationId);
        this.saveSeenIds();
        this.syncReadFlags();
    }

    markCertificateRequestAsRead(requestId: number): void {
        this.markAsRead(`cert-${requestId}`);
    }

    markAllAsRead(): void {
        for (const item of this.notifications()) {
            this.seenIds.add(item.id);
        }
        this.saveSeenIds();
        this.syncReadFlags();
    }

    openNotification(item: AdminNotificationItem): void {
        this.markAsRead(item.id);

        if (item.kind === 'replacement') {
            this.router.navigate(['/uikit/admin/replacement-requests']);
            return;
        }

        const queryParams: Record<string, string | number> = {
            requestId: item.requestId,
            ref: item.refNumber,
            type: item.certificateType
        };
        if (item.country) queryParams['country'] = item.country;
        if (item.cancelsAndReplacesRef) queryParams['cancelsAndReplacesRef'] = item.cancelsAndReplacesRef;
        if (item.cancelsAndReplacesDate) {
            queryParams['cancelsAndReplacesDate'] =
                typeof item.cancelsAndReplacesDate === 'string'
                    ? item.cancelsAndReplacesDate
                    : item.cancelsAndReplacesDate.toISOString();
        }

        this.router.navigate(['/uikit/admin/certificate-requests/view'], { queryParams });
    }

    formatRelativeTime(dateInput: string | Date | null | undefined): string {
        if (!dateInput) return '';
        const date = new Date(dateInput);
        if (Number.isNaN(date.getTime())) return '';

        const diffMs = Date.now() - date.getTime();
        const diffSec = Math.floor(diffMs / 1000);
        if (diffSec < 60) return 'Just now';
        const diffMin = Math.floor(diffSec / 60);
        if (diffMin < 60) return `${diffMin}m ago`;
        const diffHr = Math.floor(diffMin / 60);
        if (diffHr < 24) return `${diffHr}h ago`;
        const diffDays = Math.floor(diffHr / 24);
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    formatExactDateTime(dateInput: string | Date | null | undefined): string {
        if (!dateInput) return '';
        const date = new Date(dateInput);
        if (Number.isNaN(date.getTime())) return '';
        return date.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }

    getDateGroup(dateInput: string | Date | null | undefined): 'Today' | 'Yesterday' | 'Earlier This Week' | 'Older' {
        if (!dateInput) return 'Older';
        const date = new Date(dateInput);
        if (Number.isNaN(date.getTime())) return 'Older';

        const now = new Date();
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const startOfYesterday = startOfToday - 24 * 60 * 60 * 1000;
        const startOfWeek = startOfToday - 6 * 24 * 60 * 60 * 1000;
        const ts = date.getTime();

        if (ts >= startOfToday) return 'Today';
        if (ts >= startOfYesterday) return 'Yesterday';
        if (ts >= startOfWeek) return 'Earlier This Week';
        return 'Older';
    }

    private triggerPulse(): void {
        this._hasNewPulse.set(true);
        if (this.pulseTimeout) {
            clearTimeout(this.pulseTimeout);
        }
        this.pulseTimeout = setTimeout(() => {
            this._hasNewPulse.set(false);
        }, 6000);
    }

    private playNotificationChime(): void {
        if (!this._soundEnabled()) return;
        try {
            if (typeof window === 'undefined') return;
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioCtx) return;

            const ctx = new AudioCtx();
            const now = ctx.currentTime;

            const osc1 = ctx.createOscillator();
            const gain1 = ctx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(880, now);
            osc1.frequency.exponentialRampToValueAtTime(1174.66, now + 0.14);

            gain1.gain.setValueAtTime(0.0001, now);
            gain1.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
            gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

            osc1.connect(gain1);
            gain1.connect(ctx.destination);
            osc1.start(now);
            osc1.stop(now + 0.36);

            setTimeout(() => {
                ctx.close().catch(() => {});
            }, 500);
        } catch {
            // Audio autoplay blocked or unsupported — silently ignore
        }
    }

    private syncReadFlags(): void {
        this._allNotifications.update((list) =>
            list.map((item) => {
                const isRead = item.status !== 'Pending' ? true : this.seenIds.has(item.id);
                return {
                    ...item,
                    isRead,
                    isNew: item.status === 'Pending' && !isRead
                };
            })
        );
    }

    private loadSeenIds(): void {
        try {
            const raw = localStorage.getItem(SEEN_STORAGE_KEY);
            if (!raw) return;
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                this.seenIds = new Set<string>(parsed.map((v) => String(v)));
            }
        } catch {}
    }

    private saveSeenIds(): void {
        try {
            const arr = Array.from(this.seenIds).slice(-500);
            localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(arr));
        } catch {}
    }

    private loadSoundPreference(): void {
        try {
            const raw = localStorage.getItem(SOUND_STORAGE_KEY);
            if (raw === '0') {
                this._soundEnabled.set(false);
            } else {
                this._soundEnabled.set(true);
            }
        } catch {}
    }

    private normalizeCertStatus(status: number | string | undefined): 'Pending' | 'Confirmed' | 'Rejected' {
        if (typeof status === 'number') {
            if (status === 1) return 'Confirmed';
            if (status === 2) return 'Rejected';
            return 'Pending';
        }
        const s = String(status || '').trim().toLowerCase();
        if (s === 'confirmed' || s === 'approved') return 'Confirmed';
        if (s === 'rejected') return 'Rejected';
        return 'Pending';
    }

    private normalizeRepStatus(status: number | string | undefined): 'Pending' | 'Approved' | 'Rejected' {
        if (typeof status === 'number') {
            if (status === 1) return 'Approved';
            if (status === 2) return 'Rejected';
            return 'Pending';
        }
        const s = String(status || '').trim().toLowerCase();
        if (s === 'approved' || s === 'confirmed') return 'Approved';
        if (s === 'rejected') return 'Rejected';
        return 'Pending';
    }

    private normalizeType(type: number | string | undefined): 'EU' | 'NONEU' {
        if (typeof type === 'number') {
            return type === 0 ? 'EU' : 'NONEU';
        }
        const t = String(type || '').trim().toUpperCase();
        return t === 'EU' ? 'EU' : 'NONEU';
    }

    ngOnDestroy(): void {
        this.stopPolling();
    }
}
