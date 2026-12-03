import { Component, computed, ElementRef, HostListener, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { StyleClassModule } from 'primeng/styleclass';
import { LayoutService } from '@/layout/service/layout.service';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { RippleModule } from 'primeng/ripple';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { AvatarModule } from 'primeng/avatar';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AuthService } from '@/pages/service/auth.service';
import { AdminNotificationItem, AdminNotificationService } from '@/pages/service/admin-notification.service';

@Component({
    selector: '[app-topbar]',
    standalone: true,
    imports: [
        RouterModule,
        CommonModule,
        StyleClassModule,
        InputTextModule,
        ButtonModule,
        IconFieldModule,
        InputIconModule,
        RippleModule,
        BadgeModule,
        OverlayBadgeModule,
        AvatarModule,
        ToastModule
    ],
    providers: [MessageService],
    template: `<div class="layout-topbar">
            <div class="topbar-left flex items-center gap-3">
                <a tabindex="0" #menubutton type="button" class="menu-button" (click)="onMenuButtonClick()" title="Toggle Sidebar">
                    <i class="pi pi-bars"></i>
                </a>

                <button
                    *ngIf="isInsideForm()"
                    type="button"
                    class="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium transition-colors shadow-xs cursor-pointer"
                    (click)="goBack()"
                    title="Back to Forms Queue"
                >
                    <i class="pi pi-arrow-left text-sm"></i>
                    <span class="hidden sm:inline">Back to Portal</span>
                </button>

                <img class="horizontal-logo" src="/layout/images/DFAR-Logo.png" alt="diamond-layout" />

                <img class="mobile-logo" src="/layout/images/DFAR-Logo.png" alt="diamond-layout" />
            </div>

            <div class="topbar-right">
                <ul class="topbar-menu">
                    <!-- Admin Live Submission Notification Bell -->
                    <li *ngIf="isAdminOrOfficer()" class="relative" #notifContainer>
                        <button
                            type="button"
                            class="notif-bell-btn relative flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 text-slate-700 transition-colors cursor-pointer shadow-2xs"
                            [class.notif-bell-pulse]="notificationService.hasNewPulse()"
                            (click)="toggleNotificationPanel($event)"
                            title="Company Submission Notifications"
                        >
                            <i class="pi pi-bell text-lg" [class.text-blue-600]="notificationService.unreadCount() > 0"></i>
                            <span
                                *ngIf="notificationService.unreadCount() > 0"
                                class="notif-badge absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center shadow-sm border-2 border-white"
                            >
                                {{ notificationService.unreadCount() > 99 ? '99+' : notificationService.unreadCount() }}
                            </span>
                        </button>

                        <!-- Notification Dropdown Panel -->
                        <div
                            *ngIf="notificationPanelOpen()"
                            class="notif-panel absolute right-0 mt-2 w-[380px] max-w-[92vw] rounded-xl border border-slate-200 bg-white dark:bg-surface-900 shadow-lg z-[1100] overflow-hidden"
                        >
                            <!-- Panel Header -->
                            <div class="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                                <div class="flex items-center gap-2">
                                    <span class="font-semibold text-sm text-slate-900">Notifications</span>
                                    <span
                                        *ngIf="notificationService.unreadCount() > 0"
                                        class="text-xs font-medium text-slate-500"
                                    >
                                        ({{ notificationService.unreadCount() }} unread)
                                    </span>
                                </div>
                                <div class="flex items-center gap-1">
                                    <button
                                        type="button"
                                        class="p-1.5 rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                                        (click)="notificationService.toggleSound()"
                                        [title]="notificationService.soundEnabled() ? 'Mute notification sound' : 'Unmute notification sound'"
                                    >
                                        <i [class]="notificationService.soundEnabled() ? 'pi pi-volume-up text-xs' : 'pi pi-volume-off text-xs text-slate-400'"></i>
                                    </button>
                                    <button
                                        type="button"
                                        class="p-1.5 rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                                        (click)="notificationService.refreshNow()"
                                        title="Refresh notifications"
                                    >
                                        <i class="pi pi-refresh text-xs" [class.pi-spin]="notificationService.loading()"></i>
                                    </button>
                                    <button
                                        *ngIf="notificationService.unreadCount() > 0"
                                        type="button"
                                        class="px-2 py-1 rounded text-xs font-medium text-blue-600 hover:bg-slate-100 transition-colors cursor-pointer"
                                        (click)="notificationService.markAllAsRead()"
                                    >
                                        Mark all read
                                    </button>
                                </div>
                            </div>

                            <!-- Filter Tabs -->
                            <div class="flex items-center gap-4 px-4 border-b border-slate-200 bg-white text-xs">
                                <button
                                    type="button"
                                    class="py-2 border-b-2 transition-colors cursor-pointer"
                                    [ngClass]="activeNotifTab() === 'unread' ? 'border-blue-600 text-slate-900 font-semibold' : 'border-transparent text-slate-500 hover:text-slate-800'"
                                    (click)="activeNotifTab.set('unread')"
                                >
                                    Unread ({{ notificationService.unreadCount() }})
                                </button>
                                <button
                                    type="button"
                                    class="py-2 border-b-2 transition-colors cursor-pointer"
                                    [ngClass]="activeNotifTab() === 'pending' ? 'border-blue-600 text-slate-900 font-semibold' : 'border-transparent text-slate-500 hover:text-slate-800'"
                                    (click)="activeNotifTab.set('pending')"
                                >
                                    Pending ({{ notificationService.pendingCount() }})
                                </button>
                                <button
                                    type="button"
                                    class="py-2 border-b-2 transition-colors cursor-pointer"
                                    [ngClass]="activeNotifTab() === 'all' ? 'border-blue-600 text-slate-900 font-semibold' : 'border-transparent text-slate-500 hover:text-slate-800'"
                                    (click)="activeNotifTab.set('all')"
                                >
                                    All ({{ notificationService.allCount() }})
                                </button>
                            </div>

                            <!-- Notifications List -->
                            <div class="max-h-[360px] overflow-y-auto divide-y divide-slate-100">
                                <div *ngIf="filteredNotifications().length === 0" class="py-10 px-6 text-center text-slate-400">
                                    <i class="pi pi-inbox text-2xl text-slate-300 mb-2 block"></i>
                                    <p class="text-sm font-medium text-slate-600 m-0">No notifications</p>
                                    <p class="text-xs text-slate-400 mt-1 mb-0">New company submissions will appear here.</p>
                                </div>

                                <!-- Unread items -->
                                <div
                                    *ngFor="let item of dropdownNewItems()"
                                    class="flex items-start gap-2.5 px-4 py-3 cursor-pointer transition-colors bg-[#f8fbff] hover:bg-slate-50"
                                    (click)="onClickNotification(item)"
                                >
                                    <span class="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1.5"></span>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center justify-between gap-2">
                                            <span class="text-xs font-semibold text-slate-900 truncate">{{ item.companyName }}</span>
                                            <span class="text-[11px] text-slate-500 shrink-0">{{ notificationService.formatRelativeTime(item.createdAt) }}</span>
                                        </div>
                                        <div class="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-600">
                                            <span class="font-mono font-semibold text-slate-800">{{ item.refNumber }}</span>
                                            <span>·</span>
                                            <span class="truncate">{{ item.country }}</span>
                                        </div>
                                        <div class="text-[11px] text-slate-500 mt-0.5 truncate">
                                            {{ item.kind === 'replacement' ? 'Replacement request' : (item.certificateType === 'EU' ? 'EU certificate submission' : 'Non-EU certificate submission') }}
                                        </div>
                                    </div>
                                </div>

                                <!-- Earlier items -->
                                <div
                                    *ngFor="let item of dropdownEarlierItems()"
                                    class="flex items-start gap-2.5 px-4 py-3 cursor-pointer transition-colors hover:bg-slate-50"
                                    (click)="onClickNotification(item)"
                                >
                                    <span class="w-2 h-2 shrink-0 mt-1.5"></span>
                                    <div class="flex-1 min-w-0">
                                        <div class="flex items-center justify-between gap-2">
                                            <span class="text-xs font-medium text-slate-700 truncate">{{ item.companyName }}</span>
                                            <span class="text-[11px] text-slate-400 shrink-0">{{ notificationService.formatRelativeTime(item.createdAt) }}</span>
                                        </div>
                                        <div class="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-500">
                                            <span class="font-mono font-medium text-slate-700">{{ item.refNumber }}</span>
                                            <span>·</span>
                                            <span class="truncate">{{ item.country }}</span>
                                            <span>·</span>
                                            <span>{{ item.status }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Panel Footer -->
                            <div class="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
                                <a
                                    class="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer flex items-center gap-1"
                                    (click)="goToNotificationCenter()"
                                >
                                    <span>View all notifications</span>
                                    <i class="pi pi-arrow-right text-[10px]"></i>
                                </a>
                            </div>
                        </div>
                    </li>

                    <li>
                        <div class="flex items-center px-4 py-2 text-md text-surface-700 dark:text-surface-300 border-amber-600 border rounded-lg">
                            <span>{{ userName() }}</span>
                        </div>
                    </li>

                    <li class="profile-item static sm:relative">
                        <a class="right-sidebar-button relative z-50 cursor-pointer" pStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveActiveClass="animate-fadeout" leaveToClass="hidden" [hideOnOutsideClick]="true">
                            <p-avatar [label]="initials()" styleClass="w-10! h-10! font-bold shadow-sm border border-surface-200 dark:border-surface-700 bg-surface-100 text-primary-500" shape="circle"></p-avatar>
                        </a>
                        <div
                            class="list-none p-2 m-0 rounded-2xl border border-surface overflow-hidden absolute bg-surface-0 dark:bg-surface-900 hidden origin-top w-52 mt-2 right-0 z-999 top-auto shadow-[0px_56px_16px_0px_rgba(0,0,0,0.00),0px_36px_14px_0px_rgba(0,0,0,0.01),0px_20px_12px_0px_rgba(0,0,0,0.02),0px_9px_9px_0px_rgba(0,0,0,0.03),0px_2px_5px_0px_rgba(0,0,0,0.04)]"
                        >
                            <ul class="flex flex-col gap-1">
                                <li>
                                    <a routerLink="/my-profile" class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                        <i class="pi pi-user"></i>
                                        <span>Profile</span>
                                    </a>
                                </li>
                                <li (click)="onLogout()">
                                    <a class="label-small dark:text-surface-400 flex gap-2 py-2 px-2.5 rounded-lg items-center hover:bg-emphasis transition-colors duration-150 cursor-pointer">
                                        <i class="pi pi-power-off"></i>
                                        <span>Log out</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Real-Time Admin Submission Alert Toast -->
        <p-toast key="admin-alert" position="top-right" [baseZIndex]="12000">
            <ng-template let-message pTemplate="message">
                <div class="flex flex-col gap-2 w-full">
                    <div class="flex items-start gap-2.5">
                        <div class="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                            <i class="pi pi-bell text-sm"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                            <div class="font-bold text-sm text-slate-900">{{ message.summary }}</div>
                            <div class="text-xs text-slate-600 mt-0.5">{{ message.detail }}</div>
                        </div>
                    </div>
                    <div *ngIf="message.data" class="flex justify-end gap-2 pt-1">
                        <button
                            type="button"
                            class="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer transition-colors"
                            (click)="onToastReviewClick(message.data)"
                        >
                            Review Submission →
                        </button>
                    </div>
                </div>
            </ng-template>
        </p-toast>`,
    styles: [
        `
            @keyframes notifRingPulse {
                0% {
                    box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.55);
                }
                70% {
                    box-shadow: 0 0 0 10px rgba(37, 99, 235, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(37, 99, 235, 0);
                }
            }
            .notif-bell-pulse {
                animation: notifRingPulse 1.4s ease-out infinite;
                border-color: #3b82f6 !important;
                background-color: #eff6ff !important;
            }
            @media print {
                .notif-panel,
                .notif-bell-btn {
                    display: none !important;
                }
            }
        `
    ]
})
export class AppTopbar implements OnInit, OnDestroy {
    layoutService = inject(LayoutService);
    notificationService = inject(AdminNotificationService);

    private newSubSubscription: Subscription | null = null;

    constructor(
        private router: Router,
        private authService: AuthService,
        private messageService: MessageService
    ) {}

    isDarkTheme = computed(() => this.layoutService.isDarkTheme());
    userName = computed(() => this.authService.getUserName());
    initials = computed(() => {
        const name = (this.userName() || '').trim();
        if (!name) return 'U';
        const parts = name.split(/\s+/).filter(Boolean);
        if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
        return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
    });

    notificationPanelOpen = signal<boolean>(false);
    activeNotifTab = signal<'unread' | 'pending' | 'all'>('all');

    filteredNotifications = computed(() => {
        const tab = this.activeNotifTab();
        if (tab === 'unread') return this.notificationService.newNotifications().slice(0, 25);
        if (tab === 'pending') return this.notificationService.notifications().slice(0, 25);
        return this.notificationService.allNotifications().slice(0, 25);
    });

    dropdownNewItems = computed(() => this.filteredNotifications().filter((n) => n.isNew));
    dropdownEarlierItems = computed(() => this.filteredNotifications().filter((n) => !n.isNew));

    @ViewChild('menubutton') menuButton!: ElementRef;
    @ViewChild('notifContainer') notifContainer?: ElementRef<HTMLElement>;

    ngOnInit(): void {
        if (this.isAdminOrOfficer()) {
            this.notificationService.startPolling();
            this.newSubSubscription = this.notificationService.newSubmissions$.subscribe((newItems) => {
                for (const item of newItems.slice(0, 3)) {
                    this.messageService.add({
                        key: 'admin-alert',
                        severity: 'info',
                        summary: item.kind === 'replacement' ? 'New Replacement Request' : 'New Company Submission!',
                        detail: `${item.companyName} submitted ${item.refNumber} (${item.country})`,
                        life: 10000,
                        data: item
                    });
                }
                if (newItems.length > 3) {
                    this.messageService.add({
                        key: 'admin-alert',
                        severity: 'info',
                        summary: `${newItems.length} New Submissions Arrived`,
                        detail: 'Open the notification bell to review all newly submitted requests.',
                        life: 8000
                    });
                }
            });
        }
    }

    ngOnDestroy(): void {
        if (this.newSubSubscription) {
            this.newSubSubscription.unsubscribe();
            this.newSubSubscription = null;
        }
    }

    isAdminOrOfficer(): boolean {
        return this.notificationService.isAdminOrOfficer();
    }

    toggleNotificationPanel(event: MouseEvent): void {
        event.stopPropagation();
        const nextState = !this.notificationPanelOpen();
        this.notificationPanelOpen.set(nextState);
        if (nextState) {
            this.notificationService.refreshNow();
        }
    }

    onClickNotification(item: AdminNotificationItem): void {
        this.notificationPanelOpen.set(false);
        this.notificationService.openNotification(item);
    }

    onToastReviewClick(item: AdminNotificationItem): void {
        this.messageService.clear('admin-alert');
        this.notificationService.openNotification(item);
    }

    goToNotificationCenter(): void {
        this.notificationPanelOpen.set(false);
        this.router.navigate(['/uikit/admin/notifications']);
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (!this.notificationPanelOpen()) return;
        const target = event.target as Node | null;
        if (target && this.notifContainer?.nativeElement?.contains(target)) {
            return;
        }
        this.notificationPanelOpen.set(false);
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    showRightMenu() {
        this.layoutService.toggleRightMenu();
    }

    onConfigButtonClick() {
        this.layoutService.showConfigSidebar();
    }

    toggleSearchBar() {
        this.layoutService.layoutState.update((value) => ({ ...value, searchBarActive: !value.searchBarActive }));
    }

    isInsideForm(): boolean {
        const url = this.router.url;
        return (
            url.includes('/uikit/certificate') ||
            url.includes('/world-certificates') ||
            url.includes('certificate-requests/view') ||
            url.includes('certificate-request-history')
        );
    }

    goBack() {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        if (userRole === 'admin') {
            this.router.navigate(['/uikit/admin/certificate-requests']);
        } else {
            this.router.navigate(['/uikit/company-request']);
        }
    }

    onLogout() {
        this.notificationService.stopPolling();
        this.authService.deleteToken();
        this.router.navigateByUrl('/auth/vet-login');
    }
}
