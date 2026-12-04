import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { AdminNotificationService } from '@/pages/service/admin-notification.service';
import {
    CertificateRequestResponse,
    CertificateRequestService,
    PaymentSlipPreview
} from '@/pages/service/certificate-request.service';

export interface PaymentSlipRecord {
    id: number;
    refNumber: string;
    company: string;
    country: string;
    type: 'EU' | 'NONEU';
    status: 'Pending' | 'Confirmed' | 'Rejected';
    amount: number;
    createdAt: Date;
    dateKey: string; // YYYY-MM-DD local
    dateLabel: string; // e.g. "04 Dec 2026"
    timeLabel: string; // e.g. "10:15 AM"
    minutesOfDay: number;
    hasSlip: boolean;
    mimeType: string;
    contentBase64: string;
    imageSrc: string | null;
    pdfSrc: SafeResourceUrl | null;
    isImage: boolean;
    isPdf: boolean;
    cancelsAndReplacesRef?: string | null;
    cancelsAndReplacesDate?: string | Date | null;
}

export interface DaySlipGroup {
    dateKey: string;
    heading: string;
    subHeading: string;
    totalAmount: number;
    pendingCount: number;
    items: PaymentSlipRecord[];
}

type DatePreset = 'all' | 'today' | 'yesterday' | 'week' | 'month' | 'custom';
type TimeSlot = 'all' | 'morning' | 'afternoon' | 'evening' | 'night';
type SortOption = 'newest' | 'oldest' | 'company_asc' | 'company_desc' | 'pending_first';

@Component({
    selector: 'app-payment-slips-inbox',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ButtonModule,
        DatePicker,
        DialogModule,
        InputTextModule,
        PaginatorModule,
        SelectModule,
        TagModule,
        ToastModule,
        TooltipModule
    ],
    providers: [MessageService],
    templateUrl: './payment-slips-inbox.component.html',
    styleUrls: ['./payment-slips-inbox.component.css']
})
export class PaymentSlipsInboxComponent implements OnInit, OnDestroy {
    private readonly certificateRequestService = inject(CertificateRequestService);
    private readonly adminNotificationService = inject(AdminNotificationService);
    private readonly sanitizer = inject(DomSanitizer);
    private readonly messageService = inject(MessageService);
    private readonly router = inject(Router);

    readonly fixedAmount = 500;

    readonly allRecords = signal<PaymentSlipRecord[]>([]);
    readonly loading = signal<boolean>(false);
    readonly lastUpdated = signal<Date | null>(null);

    // Filter state
    readonly datePreset = signal<DatePreset>('all');
    readonly selectedDay = signal<Date | null>(null);
    readonly selectedCompany = signal<string>('ALL');
    readonly selectedStatus = signal<'ALL' | 'Pending' | 'Confirmed' | 'Rejected'>('ALL');
    readonly selectedTimeSlot = signal<TimeSlot>('all');
    readonly timeFrom = signal<string>(''); // HH:mm
    readonly timeTo = signal<string>(''); // HH:mm
    readonly searchTerm = signal<string>('');
    readonly sortBy = signal<SortOption>('newest');
    readonly onlyWithSlip = signal<boolean>(true);
    readonly viewMode = signal<'grouped' | 'table'>('grouped');

    // Pagination
    readonly first = signal<number>(0);
    readonly rows = signal<number>(20);

    // Lightbox / Preview Dialog
    previewVisible = false;
    selectedSlip: PaymentSlipRecord | null = null;
    imageZoom = 1;
    imageRotation = 0;
    actionBusy = false;

    private notifSub: Subscription | null = null;

    readonly statusOptions = [
        { label: 'All Statuses', value: 'ALL' },
        { label: 'Pending', value: 'Pending' },
        { label: 'Confirmed', value: 'Confirmed' },
        { label: 'Rejected', value: 'Rejected' }
    ];

    readonly timeSlotOptions: Array<{ label: string; value: TimeSlot }> = [
        { label: 'All Times', value: 'all' },
        { label: 'Morning (06:00 – 12:00)', value: 'morning' },
        { label: 'Afternoon (12:00 – 17:00)', value: 'afternoon' },
        { label: 'Evening (17:00 – 21:00)', value: 'evening' },
        { label: 'Night (21:00 – 06:00)', value: 'night' }
    ];

    readonly sortOptions: Array<{ label: string; value: SortOption }> = [
        { label: 'Newest First (Date & Time)', value: 'newest' },
        { label: 'Oldest First (Date & Time)', value: 'oldest' },
        { label: 'Pending First', value: 'pending_first' },
        { label: 'Company (A → Z)', value: 'company_asc' },
        { label: 'Company (Z → A)', value: 'company_desc' }
    ];

    readonly companyOptions = computed(() => {
        const names = new Set<string>();
        for (const r of this.allRecords()) {
            if (r.company) names.add(r.company);
        }
        const sorted = Array.from(names).sort((a, b) => a.localeCompare(b));
        return [{ label: 'All Companies', value: 'ALL' }, ...sorted.map((name) => ({ label: name, value: name }))];
    });

    /** Base pool respecting onlyWithSlip toggle */
    private readonly basePool = computed(() => {
        const list = this.allRecords();
        return this.onlyWithSlip() ? list.filter((r) => r.hasSlip) : list;
    });

    // KPI counts
    readonly totalSlipsCount = computed(() => this.allRecords().filter((r) => r.hasSlip).length);
    readonly pendingSlipsCount = computed(() => this.allRecords().filter((r) => r.hasSlip && r.status === 'Pending').length);
    readonly confirmedSlipsCount = computed(() => this.allRecords().filter((r) => r.hasSlip && r.status === 'Confirmed').length);
    readonly todaySlipsCount = computed(() => {
        const todayKey = this.toDateKey(new Date());
        return this.allRecords().filter((r) => r.hasSlip && r.dateKey === todayKey).length;
    });
    readonly confirmedTotalAmount = computed(() => this.confirmedSlipsCount() * this.fixedAmount);

    readonly hasActiveFilters = computed(
        () =>
            this.datePreset() !== 'all' ||
            this.selectedDay() !== null ||
            this.selectedCompany() !== 'ALL' ||
            this.selectedStatus() !== 'ALL' ||
            this.selectedTimeSlot() !== 'all' ||
            !!this.timeFrom() ||
            !!this.timeTo() ||
            !!this.searchTerm().trim() ||
            !this.onlyWithSlip()
    );

    readonly filteredRecords = computed<PaymentSlipRecord[]>(() => {
        let list = [...this.basePool()];

        // 1. Date filter (preset or exact custom day)
        const preset = this.datePreset();
        const customDay = this.selectedDay();
        const now = new Date();
        const todayKey = this.toDateKey(now);

        if (customDay) {
            const targetKey = this.toDateKey(customDay);
            list = list.filter((r) => r.dateKey === targetKey);
        } else if (preset === 'today') {
            list = list.filter((r) => r.dateKey === todayKey);
        } else if (preset === 'yesterday') {
            const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
            const yKey = this.toDateKey(y);
            list = list.filter((r) => r.dateKey === yKey);
        } else if (preset === 'week') {
            const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6).getTime();
            list = list.filter((r) => r.createdAt.getTime() >= cutoff);
        } else if (preset === 'month') {
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
            list = list.filter((r) => r.createdAt.getTime() >= startOfMonth);
        }

        // 2. Company filter
        const comp = this.selectedCompany();
        if (comp && comp !== 'ALL') {
            list = list.filter((r) => r.company === comp);
        }

        // 3. Status filter
        const st = this.selectedStatus();
        if (st && st !== 'ALL') {
            list = list.filter((r) => r.status === st);
        }

        // 4. Time-of-day slot filter
        const slot = this.selectedTimeSlot();
        if (slot !== 'all') {
            list = list.filter((r) => {
                const m = r.minutesOfDay;
                if (slot === 'morning') return m >= 360 && m < 720; // 06:00 - 11:59
                if (slot === 'afternoon') return m >= 720 && m < 1020; // 12:00 - 16:59
                if (slot === 'evening') return m >= 1020 && m < 1260; // 17:00 - 20:59
                if (slot === 'night') return m >= 1260 || m < 360; // 21:00 - 05:59
                return true;
            });
        }

        // 5. Custom From/To Time Range filter (HH:mm)
        const fromMins = this.parseTimeToMinutes(this.timeFrom());
        const toMins = this.parseTimeToMinutes(this.timeTo());
        if (fromMins !== null) {
            list = list.filter((r) => r.minutesOfDay >= fromMins);
        }
        if (toMins !== null) {
            list = list.filter((r) => r.minutesOfDay <= toMins);
        }

        // 6. Text search
        const term = this.searchTerm().trim().toLowerCase();
        if (term) {
            list = list.filter(
                (r) =>
                    r.refNumber.toLowerCase().includes(term) ||
                    r.company.toLowerCase().includes(term) ||
                    r.country.toLowerCase().includes(term) ||
                    r.status.toLowerCase().includes(term) ||
                    r.dateLabel.toLowerCase().includes(term)
            );
        }

        // 7. Sort
        const sort = this.sortBy();
        list.sort((a, b) => {
            if (sort === 'oldest') return a.createdAt.getTime() - b.createdAt.getTime();
            if (sort === 'company_asc') return a.company.localeCompare(b.company) || b.createdAt.getTime() - a.createdAt.getTime();
            if (sort === 'company_desc') return b.company.localeCompare(a.company) || b.createdAt.getTime() - a.createdAt.getTime();
            if (sort === 'pending_first') {
                const rank = (s: string) => (s === 'Pending' ? 0 : s === 'Confirmed' ? 1 : 2);
                return rank(a.status) - rank(b.status) || b.createdAt.getTime() - a.createdAt.getTime();
            }
            return b.createdAt.getTime() - a.createdAt.getTime();
        });

        return list;
    });

    readonly filteredTotalAmount = computed(() => this.filteredRecords().length * this.fixedAmount);

    readonly pagedRecords = computed<PaymentSlipRecord[]>(() => {
        const list = this.filteredRecords();
        const start = Math.min(this.first(), Math.max(0, list.length - 1));
        return list.slice(start, start + this.rows());
    });

    readonly groupedByDay = computed<DaySlipGroup[]>(() => {
        const items = this.pagedRecords();
        const groups = new Map<string, DaySlipGroup>();

        for (const item of items) {
            let group = groups.get(item.dateKey);
            if (!group) {
                group = {
                    dateKey: item.dateKey,
                    heading: this.formatDayHeading(item.createdAt),
                    subHeading: item.createdAt.toLocaleDateString('en-GB', {
                        weekday: 'long',
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    }),
                    totalAmount: 0,
                    pendingCount: 0,
                    items: []
                };
                groups.set(item.dateKey, group);
            }
            group.items.push(item);
            group.totalAmount += item.amount;
            if (item.status === 'Pending') group.pendingCount++;
        }

        return Array.from(groups.values());
    });

    ngOnInit(): void {
        this.loadSlips();
        this.notifSub = this.adminNotificationService.newSubmissions$.subscribe((arrivals) => {
            if (arrivals.some((n) => n.kind === 'certificate')) {
                this.loadSlips();
            }
        });
    }

    ngOnDestroy(): void {
        this.notifSub?.unsubscribe();
        this.notifSub = null;
    }

    loadSlips(): void {
        this.loading.set(true);
        this.certificateRequestService.getRequests().subscribe({
            next: (response) => {
                const mapped = (response || []).map((item) => this.toSlipRecord(item));
                this.allRecords.set(mapped);
                this.lastUpdated.set(new Date());
                this.loading.set(false);

                // Keep open preview modal synchronized if active
                if (this.selectedSlip) {
                    const updated = mapped.find((m) => m.id === this.selectedSlip?.id);
                    if (updated) this.selectedSlip = updated;
                }
            },
            error: () => {
                this.loading.set(false);
                this.messageService.add({
                    severity: 'error',
                    summary: 'Load Failed',
                    detail: 'Unable to load uploaded payment slips.',
                    life: 4000
                });
            }
        });
    }

    setDatePreset(preset: DatePreset): void {
        this.datePreset.set(preset);
        if (preset !== 'custom') {
            this.selectedDay.set(null);
        }
        this.first.set(0);
    }

    onCustomDayChange(day: Date | null): void {
        this.selectedDay.set(day);
        this.datePreset.set(day ? 'custom' : 'all');
        this.first.set(0);
    }

    onCompanyChange(val: string): void {
        this.selectedCompany.set(val || 'ALL');
        this.first.set(0);
    }

    onStatusChange(val: 'ALL' | 'Pending' | 'Confirmed' | 'Rejected'): void {
        this.selectedStatus.set(val || 'ALL');
        this.first.set(0);
    }

    onTimeSlotChange(val: TimeSlot): void {
        this.selectedTimeSlot.set(val || 'all');
        if (val !== 'all') {
            this.timeFrom.set('');
            this.timeTo.set('');
        }
        this.first.set(0);
    }

    onTimeRangeChange(kind: 'from' | 'to', val: string): void {
        if (kind === 'from') this.timeFrom.set(val || '');
        else this.timeTo.set(val || '');
        if (val) {
            this.selectedTimeSlot.set('all');
        }
        this.first.set(0);
    }

    onSearchChange(val: string): void {
        this.searchTerm.set(val || '');
        this.first.set(0);
    }

    onSortChange(val: SortOption): void {
        this.sortBy.set(val || 'newest');
        this.first.set(0);
    }

    toggleOnlyWithSlip(): void {
        this.onlyWithSlip.update((v) => !v);
        this.first.set(0);
    }

    resetFilters(): void {
        this.datePreset.set('all');
        this.selectedDay.set(null);
        this.selectedCompany.set('ALL');
        this.selectedStatus.set('ALL');
        this.selectedTimeSlot.set('all');
        this.timeFrom.set('');
        this.timeTo.set('');
        this.searchTerm.set('');
        this.sortBy.set('newest');
        this.onlyWithSlip.set(true);
        this.first.set(0);
    }

    onPageChange(event: PaginatorState): void {
        this.first.set(event.first ?? 0);
        this.rows.set(event.rows ?? 20);
    }

    // Lightbox & Actions
    openPreview(record: PaymentSlipRecord): void {
        this.selectedSlip = record;
        this.imageZoom = 1;
        this.imageRotation = 0;
        this.previewVisible = true;
    }

    closePreview(): void {
        if (this.actionBusy) return;
        this.previewVisible = false;
        this.selectedSlip = null;
    }

    get selectedIndexInFiltered(): number {
        if (!this.selectedSlip) return -1;
        return this.filteredRecords().findIndex((r) => r.id === this.selectedSlip?.id);
    }

    navigatePreview(delta: -1 | 1): void {
        const list = this.filteredRecords();
        const idx = this.selectedIndexInFiltered;
        if (idx < 0) return;
        const nextIdx = idx + delta;
        if (nextIdx >= 0 && nextIdx < list.length) {
            this.selectedSlip = list[nextIdx];
            this.imageZoom = 1;
            this.imageRotation = 0;
        }
    }

    zoomIn(): void {
        this.imageZoom = Math.min(4, +(this.imageZoom + 0.35).toFixed(2));
    }

    zoomOut(): void {
        this.imageZoom = Math.max(0.75, +(this.imageZoom - 0.35).toFixed(2));
    }

    rotateImage(): void {
        this.imageRotation = (this.imageRotation + 90) % 360;
    }

    resetViewer(): void {
        this.imageZoom = 1;
        this.imageRotation = 0;
    }

    downloadSlip(record: PaymentSlipRecord, event?: Event): void {
        event?.stopPropagation();
        if (!record.hasSlip || !record.contentBase64) return;
        try {
            const binary = atob(record.contentBase64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            const blob = new Blob([bytes], { type: record.mimeType || 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            const ext = record.isPdf
                ? 'pdf'
                : record.mimeType.includes('jpeg') || record.mimeType.includes('jpg')
                  ? 'jpg'
                  : 'png';
            const a = document.createElement('a');
            a.href = url;
            a.download = `payment-slip-${record.refNumber.replace(/[^a-zA-Z0-9_-]/g, '_')}.${ext}`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch {
            this.messageService.add({
                severity: 'error',
                summary: 'Download Failed',
                detail: 'Could not download this payment slip.'
            });
        }
    }

    confirmSlipPayment(record: PaymentSlipRecord, event?: Event): void {
        event?.stopPropagation();
        if (this.actionBusy || record.status !== 'Pending') return;
        this.actionBusy = true;

        this.certificateRequestService.confirmRequest(record.id).subscribe({
            next: () => {
                this.actionBusy = false;
                this.allRecords.update((list) =>
                    list.map((r) => (r.id === record.id ? { ...r, status: 'Confirmed' } : r))
                );
                if (this.selectedSlip?.id === record.id) {
                    this.selectedSlip = { ...this.selectedSlip, status: 'Confirmed' };
                }
                this.adminNotificationService.markCertificateRequestAsRead(record.id);
                this.adminNotificationService.refreshNow();
                this.messageService.add({
                    severity: 'success',
                    summary: 'Payment Confirmed',
                    detail: `Payment of Rs. ${record.amount} confirmed for ${record.refNumber}.`,
                    life: 4000
                });
            },
            error: () => {
                this.actionBusy = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Confirm Failed',
                    detail: `Failed to confirm payment for ${record.refNumber}.`,
                    life: 4000
                });
            }
        });
    }

    rejectSlipPayment(record: PaymentSlipRecord, event?: Event): void {
        event?.stopPropagation();
        if (this.actionBusy || record.status !== 'Pending') return;
        if (!confirm(`Reject certificate request ${record.refNumber} (${record.company})?`)) return;

        this.actionBusy = true;
        this.certificateRequestService.rejectRequest(record.id).subscribe({
            next: () => {
                this.actionBusy = false;
                this.allRecords.update((list) =>
                    list.map((r) => (r.id === record.id ? { ...r, status: 'Rejected' } : r))
                );
                if (this.selectedSlip?.id === record.id) {
                    this.selectedSlip = { ...this.selectedSlip, status: 'Rejected' };
                }
                this.adminNotificationService.markCertificateRequestAsRead(record.id);
                this.adminNotificationService.refreshNow();
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Request Rejected',
                    detail: `Request ${record.refNumber} marked as rejected.`,
                    life: 4000
                });
            },
            error: () => {
                this.actionBusy = false;
                this.messageService.add({
                    severity: 'error',
                    summary: 'Reject Failed',
                    detail: `Failed to reject ${record.refNumber}.`,
                    life: 4000
                });
            }
        });
    }

    openCertificate(record: PaymentSlipRecord, event?: Event): void {
        event?.stopPropagation();
        this.previewVisible = false;
        const queryParams: Record<string, string | number> = {
            requestId: record.id,
            ref: record.refNumber,
            type: record.type
        };
        if (record.country) queryParams['country'] = record.country;
        if (record.cancelsAndReplacesRef) queryParams['cancelsAndReplacesRef'] = record.cancelsAndReplacesRef;
        if (record.cancelsAndReplacesDate) {
            queryParams['cancelsAndReplacesDate'] =
                typeof record.cancelsAndReplacesDate === 'string'
                    ? record.cancelsAndReplacesDate
                    : record.cancelsAndReplacesDate.toISOString();
        }
        this.router.navigate(['/uikit/admin/certificate-requests/view'], { queryParams });
    }

    exportFilteredCsv(): void {
        const list = this.filteredRecords();
        if (list.length === 0) return;

        const headers = ['Date', 'Time', 'Reference Number', 'Company', 'Type', 'Country', 'Amount (Rs.)', 'Status', 'Payment Slip'];
        const escape = (val: any) => `"${String(val ?? '').replace(/"/g, '""')}"`;
        const rows = list.map((r) =>
            [
                r.dateLabel,
                r.timeLabel,
                r.refNumber,
                r.company,
                r.type,
                r.country,
                r.amount,
                r.status,
                r.hasSlip ? (r.isPdf ? 'PDF Uploaded' : 'Image Uploaded') : 'Missing'
            ]
                .map(escape)
                .join(',')
        );
        const csv = [headers.map(escape).join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dfar-payment-slips-${this.toDateKey(new Date())}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    getStatusSeverity(status: PaymentSlipRecord['status']): 'warn' | 'success' | 'danger' {
        if (status === 'Confirmed') return 'success';
        if (status === 'Rejected') return 'danger';
        return 'warn';
    }

    trackById(_index: number, item: PaymentSlipRecord): number {
        return item.id;
    }

    trackByDateKey(_index: number, group: DaySlipGroup): string {
        return group.dateKey;
    }

    private toSlipRecord(item: CertificateRequestResponse): PaymentSlipRecord {
        const dt = item.createdAt ? new Date(item.createdAt) : new Date();
        const validDt = Number.isNaN(dt.getTime()) ? new Date() : dt;
        const type: 'EU' | 'NONEU' = this.normalizeType(item.certificateType);
        const slip = this.parseSlip(item.paymentSlip);

        return {
            id: item.id,
            refNumber: item.referenceNumber || `REQ-${item.id}`,
            company: item.companyName || 'Company',
            country: item.countryName || (type === 'EU' ? 'European Union' : 'Non-EU'),
            type,
            status: this.normalizeStatus(item.status),
            amount: this.fixedAmount,
            createdAt: validDt,
            dateKey: this.toDateKey(validDt),
            dateLabel: validDt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            timeLabel: validDt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
            minutesOfDay: validDt.getHours() * 60 + validDt.getMinutes(),
            hasSlip: slip.hasSlip,
            mimeType: slip.mimeType,
            contentBase64: slip.contentBase64,
            imageSrc: slip.imageSrc,
            pdfSrc: slip.pdfSrc,
            isImage: slip.isImage,
            isPdf: slip.isPdf,
            cancelsAndReplacesRef: item.cancelsAndReplacesRef,
            cancelsAndReplacesDate: item.cancelsAndReplacesDate
        };
    }

    private parseSlip(preview?: PaymentSlipPreview | null): {
        hasSlip: boolean;
        mimeType: string;
        contentBase64: string;
        imageSrc: string | null;
        pdfSrc: SafeResourceUrl | null;
        isImage: boolean;
        isPdf: boolean;
    } {
        if (!preview?.contentBase64) {
            return { hasSlip: false, mimeType: '', contentBase64: '', imageSrc: null, pdfSrc: null, isImage: false, isPdf: false };
        }
        const mimeType = preview.mimeType || 'image/png';
        const dataUrl = `data:${mimeType};base64,${preview.contentBase64}`;
        const isPdf = mimeType.toLowerCase() === 'application/pdf';
        const isImage = mimeType.toLowerCase().startsWith('image/');
        return {
            hasSlip: true,
            mimeType,
            contentBase64: preview.contentBase64,
            imageSrc: isImage ? dataUrl : null,
            pdfSrc: isPdf ? this.sanitizer.bypassSecurityTrustResourceUrl(dataUrl) : null,
            isImage,
            isPdf
        };
    }

    private toDateKey(dt: Date): string {
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    private formatDayHeading(dt: Date): string {
        const now = new Date();
        const key = this.toDateKey(dt);
        if (key === this.toDateKey(now)) return 'Today';
        const y = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        if (key === this.toDateKey(y)) return 'Yesterday';
        return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    private parseTimeToMinutes(hhmm: string): number | null {
        if (!hhmm || !/^\d{2}:\d{2}$/.test(hhmm)) return null;
        const [h, m] = hhmm.split(':').map(Number);
        if (Number.isNaN(h) || Number.isNaN(m)) return null;
        return h * 60 + m;
    }

    private normalizeStatus(status: number | string | undefined): 'Pending' | 'Confirmed' | 'Rejected' {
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

    private normalizeType(type: number | string | undefined): 'EU' | 'NONEU' {
        if (typeof type === 'number') return type === 0 ? 'EU' : 'NONEU';
        return String(type || '').trim().toUpperCase() === 'EU' ? 'EU' : 'NONEU';
    }
}
