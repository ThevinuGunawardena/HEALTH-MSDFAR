import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { AdminNotificationItem, AdminNotificationService } from '@/pages/service/admin-notification.service';

export type NotificationTab = 'new' | 'all' | 'pending' | 'certificate' | 'replacement' | 'processed';

@Component({
    selector: 'app-admin-notifications',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, ButtonModule, InputTextModule, PaginatorModule, TagModule, TooltipModule],
    templateUrl: './admin-notifications.component.html',
    styleUrls: ['./admin-notifications.component.css']
})
export class AdminNotificationsComponent implements OnInit {
    readonly notificationService = inject(AdminNotificationService);

    readonly activeTab = signal<NotificationTab>('all');
    readonly searchTerm = signal<string>('');
    readonly first = signal<number>(0);
    readonly rows = signal<number>(10);

    readonly filteredNotifications = computed<AdminNotificationItem[]>(() => {
        const tab = this.activeTab();
        const term = this.searchTerm().trim().toLowerCase();
        const all = this.notificationService.allNotifications();

        let list: AdminNotificationItem[];
        switch (tab) {
            case 'new':
                list = all.filter((item) => item.isNew);
                break;
            case 'pending':
                list = all.filter((item) => item.status === 'Pending');
                break;
            case 'certificate':
                list = all.filter((item) => item.kind === 'certificate');
                break;
            case 'replacement':
                list = all.filter((item) => item.kind === 'replacement');
                break;
            case 'processed':
                list = all.filter((item) => item.status !== 'Pending');
                break;
            case 'all':
            default:
                list = all;
                break;
        }

        if (!term) return list;

        return list.filter(
            (item) =>
                item.companyName.toLowerCase().includes(term) ||
                item.refNumber.toLowerCase().includes(term) ||
                (item.replacementRefNumber || '').toLowerCase().includes(term) ||
                item.country.toLowerCase().includes(term) ||
                item.certificateType.toLowerCase().includes(term) ||
                item.status.toLowerCase().includes(term) ||
                (item.reason || '').toLowerCase().includes(term)
        );
    });

    readonly pagedNotifications = computed<AdminNotificationItem[]>(() => {
        const list = this.filteredNotifications();
        const start = Math.min(this.first(), Math.max(0, list.length - 1));
        return list.slice(start, start + this.rows());
    });

    ngOnInit(): void {
        this.notificationService.startPolling();
        this.notificationService.refreshNow();
    }

    setTab(tab: NotificationTab): void {
        this.activeTab.set(tab);
        this.first.set(0);
    }

    onSearchChange(value: string): void {
        this.searchTerm.set(value || '');
        this.first.set(0);
    }

    clearSearch(): void {
        this.searchTerm.set('');
        this.first.set(0);
    }

    onPageChange(event: PaginatorState): void {
        this.first.set(event.first ?? 0);
        this.rows.set(event.rows ?? 10);
    }

    openItem(item: AdminNotificationItem): void {
        this.notificationService.openNotification(item);
    }

    toggleRead(item: AdminNotificationItem, event: MouseEvent): void {
        event.stopPropagation();
        if (item.status !== 'Pending') return;
        if (item.isRead) {
            this.notificationService.markAsUnread(item.id);
        } else {
            this.notificationService.markAsRead(item.id);
        }
    }

    getCompanyInitials(name: string): string {
        const parts = (name || '').trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return 'C';
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }

    getTagSeverity(status: AdminNotificationItem['status']): 'warn' | 'success' | 'danger' | 'secondary' {
        switch (status) {
            case 'Pending':
                return 'warn';
            case 'Confirmed':
            case 'Approved':
                return 'success';
            case 'Rejected':
                return 'danger';
            default:
                return 'secondary';
        }
    }

    trackById(_index: number, item: AdminNotificationItem): string {
        return item.id;
    }
}
