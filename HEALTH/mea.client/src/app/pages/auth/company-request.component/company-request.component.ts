import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { Select } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { CertificateRequestResponse, CertificateRequestService, CountryDto } from '../../service/certificate-request.service';
import { AuthService } from '../../service/auth.service';

interface CertificateType {
    label: string;
    value: string;
}

interface Country {
    label: string;
    value: number;
}

interface EuCountryOption {
    label: string;
    value: string;
    name: string;
}

export interface ActiveFormRequest {
    id: number;
    referenceNumber: string;
    certificateType: string;
    countryId: number | null;
    countryName: string;
    euCountryCode?: string | null;
    status: string | number;
    createdAt: Date;
    expiresAt: Date;
    isExpired: boolean;
    hasFormSubmitted: boolean;
    remainingTimeText: string;
    isExpiringSoon: boolean;
    slotIndex?: number;
    totalInBatch?: number;
}

export interface FormBatch {
    batchId: string;
    createdAt: Date;
    certificateType: string;
    countryName: string;
    totalForms: number;
    completedForms: number;
    isExpired: boolean;
    expiresAt: Date;
    remainingTimeText: string;
    forms: ActiveFormRequest[];
}



@Component({
    selector: 'app-company-request',
    standalone: true,
    imports: [CommonModule, FormsModule, ButtonModule, Select, ToastModule],
    providers: [MessageService],
    templateUrl: './company-request.component.html',
    styleUrls: ['./company-request.component.css']
})
export class CompanyRequestComponent implements OnInit, OnDestroy {
    private router = inject(Router);
    private certificateRequestService = inject(CertificateRequestService);
    private messageService = inject(MessageService);
    private authService = inject(AuthService);

    showDropdown = false;
    selectedCertificateType: string | null = null;
    selectedCountry: number | null = null;
    selectedEuCountry: string | null = null;
    showPayment = false;
    errorMessage = '';
    isSubmitting = false;
    isLoadingForms = false;

    quantity: number = 1;
    readonly pricePerForm: number = 500;
    readonly currentYear: number = new Date().getFullYear();

    // External DFAR Payment Portal redirect + countdown gate
    readonly paymentPortalUrl: string = 'https://payment.fisheriesdept.gov.lk/payment/create';
    readonly paymentWaitSeconds: number = 120; // 2 minutes
    paymentStep: 'idle' | 'waiting' | 'ready' = 'idle';
    paymentCountdownSeconds: number = 0;
    private paymentTimerInterval: any = null;
    private paymentUnlockAtMs: number = 0;

    activeTab: 'active' | 'all' = 'active';
    allForms: ActiveFormRequest[] = [];
    activeBatches: FormBatch[] = [];

    private timerInterval: any = null;

    certificateTypes: CertificateType[] = [
        { label: 'EU', value: 'EU' },
        { label: 'NonEU', value: 'NonEU' }
    ];

    euCountries: EuCountryOption[] = [
        { name: 'Austria', value: 'AT', label: 'Austria (AT)' },
        { name: 'Belgium', value: 'BE', label: 'Belgium (BE)' },
        { name: 'Bulgaria', value: 'BG', label: 'Bulgaria (BG)' },
        { name: 'Croatia', value: 'HR', label: 'Croatia (HR)' },
        { name: 'Cyprus', value: 'CY', label: 'Cyprus (CY)' },
        { name: 'Czech Republic', value: 'CZ', label: 'Czech Republic (CZ)' },
        { name: 'Denmark', value: 'DK', label: 'Denmark (DK)' },
        { name: 'Estonia', value: 'EE', label: 'Estonia (EE)' },
        { name: 'Finland', value: 'FI', label: 'Finland (FI)' },
        { name: 'France', value: 'FR', label: 'France (FR)' },
        { name: 'Germany', value: 'DE', label: 'Germany (DE)' },
        { name: 'Greece', value: 'GR', label: 'Greece (GR)' },
        { name: 'Hungary', value: 'HU', label: 'Hungary (HU)' },
        { name: 'Ireland', value: 'IE', label: 'Ireland (IE)' },
        { name: 'Italy', value: 'IT', label: 'Italy (IT)' },
        { name: 'Latvia', value: 'LV', label: 'Latvia (LV)' },
        { name: 'Lithuania', value: 'LT', label: 'Lithuania (LT)' },
        { name: 'Luxembourg', value: 'LU', label: 'Luxembourg (LU)' },
        { name: 'Malta', value: 'MT', label: 'Malta (MT)' },
        { name: 'Netherlands', value: 'NL', label: 'Netherlands (NL)' },
        { name: 'Poland', value: 'PL', label: 'Poland (PL)' },
        { name: 'Portugal', value: 'PT', label: 'Portugal (PT)' },
        { name: 'Romania', value: 'RO', label: 'Romania (RO)' },
        { name: 'Slovakia', value: 'SK', label: 'Slovakia (SK)' },
        { name: 'Slovenia', value: 'SI', label: 'Slovenia (SI)' },
        { name: 'Spain', value: 'ES', label: 'Spain (ES)' },
        { name: 'Sweden', value: 'SE', label: 'Sweden (SE)' }
    ];

    countries: Country[] = [];

    get totalAmount(): number {
        return this.quantity * this.pricePerForm;
    }

    get paymentCountdownFormatted(): string {
        const mins = Math.floor(this.paymentCountdownSeconds / 60);
        const secs = this.paymentCountdownSeconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    get paymentProgressPercent(): number {
        if (this.paymentWaitSeconds <= 0) return 100;
        const elapsed = this.paymentWaitSeconds - this.paymentCountdownSeconds;
        return Math.max(0, Math.min(100, Math.round((elapsed / this.paymentWaitSeconds) * 100)));
    }

    get activeFormsCount(): number {
        return this.allForms.filter((f) => !f.hasFormSubmitted && !f.isExpired).length;
    }

    get totalFormsCount(): number {
        return this.allForms.length;
    }

    ngOnInit(): void {
        this.loadCountries();
        this.loadActiveRequests();
        this.startTimer();
    }

    ngOnDestroy(): void {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        this.clearPaymentTimer();
    }

    private loadCountries() {
        this.certificateRequestService.getCountries().subscribe({
            next: (items) => {
                this.countries = (items || [])
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map((item) => ({
                        label: item.name,
                        value: item.id
                    }));
            }
        });
    }

    loadActiveRequests() {
        this.isLoadingForms = true;

        forkJoin({
            countries: this.certificateRequestService.getCountries().pipe(catchError(() => of([] as CountryDto[]))),
            requests: this.certificateRequestService.getMyRequests().pipe(catchError(() => of([] as CertificateRequestResponse[])))
        }).subscribe({
            next: ({ countries, requests }) => {
                const countryMap = new Map<number, string>(countries.map((c) => [c.id, c.name]));

                const storageKey = this.authService.getSubmittedRequestsStorageKey();
                const locallySubmittedIds = new Set<number>(
                    storageKey ? JSON.parse(localStorage.getItem(storageKey) || '[]') : []
                );

                this.allForms = (requests || []).map((req) => {
                    const typeStr = req.certificateType === 0 || String(req.certificateType).toUpperCase() === 'EU' ? 'EU' : 'NonEU';
                    const euIso = typeStr === 'EU' ? this.extractEuIsoFromRef(req.referenceNumber) : null;
                    const resolvedEuName = typeStr === 'EU' ? this.resolveEuCountryFromRef(req.referenceNumber, req.countryName) : null;
                    const countryName = resolvedEuName || req.countryName || (req.countryId != null ? countryMap.get(req.countryId) ?? 'N/A' : 'N/A');
                    const createdAt = this.parseUtcDate(req.createdAt);
                    const expiresAt = this.getMidnightExpiry(createdAt);
                    const hasSubmitted = req.hasFormSubmitted === true || req.status === 1 || req.status === 'Confirmed' || locallySubmittedIds.has(req.id);

                    const formItem: ActiveFormRequest = {
                        id: req.id,
                        referenceNumber: req.referenceNumber,
                        certificateType: typeStr,
                        countryId: req.countryId,
                        countryName,
                        euCountryCode: euIso,
                        status: req.status,
                        createdAt,
                        expiresAt,
                        isExpired: false,
                        hasFormSubmitted: hasSubmitted,
                        remainingTimeText: '',
                        isExpiringSoon: false
                    };

                    this.calculateCountdown(formItem);
                    return formItem;
                });

                this.allForms.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
                this.groupFormsIntoBatches();
                this.isLoadingForms = false;
            },
            error: () => {
                this.allForms = [];
                this.activeBatches = [];
                this.isLoadingForms = false;
            }
        });
    }

    private parseUtcDate(dateVal: string | Date | undefined): Date {
        if (!dateVal) return new Date();
        if (dateVal instanceof Date) return dateVal;
        let s = String(dateVal).trim();
        if (!s.endsWith('Z') && !s.includes('+') && !s.match(/-\d{2}:\d{2}$/)) {
            s += 'Z';
        }
        return new Date(s);
    }

    private getMidnightExpiry(createdDate: Date): Date {
        const d = new Date(createdDate);
        return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
    }

    private groupFormsIntoBatches() {
        // Group forms created within 2 minutes of each other as a batch
        const batches: FormBatch[] = [];
        const processedIds = new Set<number>();

        for (let i = 0; i < this.allForms.length; i++) {
            const form = this.allForms[i];
            if (processedIds.has(form.id)) continue;

            const batchForms = this.allForms.filter((f) => {
                if (processedIds.has(f.id)) return false;
                const timeDiff = Math.abs(f.createdAt.getTime() - form.createdAt.getTime());
                return timeDiff < 120000 && f.certificateType === form.certificateType && f.countryName === form.countryName;
            });

            // Sort chronologically within the batch
            batchForms.sort((a, b) => a.id - b.id);

            batchForms.forEach((f, idx) => {
                f.slotIndex = idx + 1;
                f.totalInBatch = batchForms.length;
                processedIds.add(f.id);
            });

            const completedCount = batchForms.filter((f) => f.hasFormSubmitted).length;
            const latestExpiresAt = new Date(Math.max(...batchForms.map((f) => f.expiresAt.getTime())));
            const isAllExpired = batchForms.every((f) => f.isExpired);

            batches.push({
                batchId: `batch-${form.id}-${form.createdAt.getTime()}`,
                createdAt: form.createdAt,
                certificateType: form.certificateType,
                countryName: form.countryName,
                totalForms: batchForms.length,
                completedForms: completedCount,
                isExpired: isAllExpired,
                expiresAt: latestExpiresAt,
                remainingTimeText: batchForms[0]?.remainingTimeText || '',
                forms: batchForms
            });
        }

        this.activeBatches = batches;
    }

    private startTimer() {
        this.timerInterval = setInterval(() => {
            this.updateCountdowns();
        }, 1000);
    }

    private updateCountdowns() {
        if (!this.allForms.length) return;

        this.allForms.forEach((form) => {
            this.calculateCountdown(form);
        });

        this.activeBatches.forEach((batch) => {
            const firstActive = batch.forms.find((f) => !f.hasFormSubmitted && !f.isExpired);
            if (firstActive) {
                batch.remainingTimeText = firstActive.remainingTimeText;
            } else if (batch.completedForms === batch.totalForms) {
                batch.remainingTimeText = 'All Forms Completed';
            } else {
                batch.remainingTimeText = 'Expired';
            }
        });
    }

    private calculateCountdown(item: ActiveFormRequest) {
        if (item.hasFormSubmitted) {
            item.remainingTimeText = 'Submitted & Locked';
            item.isExpired = false;
            item.isExpiringSoon = false;
            return;
        }

        const now = Date.now();
        const expiryTime = item.expiresAt.getTime();
        const diffMs = expiryTime - now;

        if (diffMs <= 0) {
            item.remainingTimeText = 'Expired';
            item.isExpired = true;
            item.isExpiringSoon = false;
        } else {
            item.isExpired = false;
            const totalSecs = Math.floor(diffMs / 1000);
            const hours = Math.floor(totalSecs / 3600);
            const minutes = Math.floor((totalSecs % 3600) / 60);
            const seconds = totalSecs % 60;

            item.remainingTimeText = `${hours}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s remaining`;
            item.isExpiringSoon = hours < 2;
        }
    }

    setTab(tab: 'active' | 'all') {
        this.activeTab = tab;
    }

    get filteredBatches(): FormBatch[] {
        if (this.activeTab === 'active') {
            // Show batches that have at least one unsubmitted form that is not expired
            return this.activeBatches.filter((b) => b.forms.some((f) => !f.hasFormSubmitted && !f.isExpired));
        }
        return this.activeBatches;
    }

    private resolveEuCountryFromRef(refNumber?: string | null, fallbackName?: string | null): string {
        if (refNumber) {
            const clean = refNumber.trim().replace(/^\*/, '');
            const parts = clean.split('-');
            if (parts.length >= 5 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
                const iso = parts[3].toUpperCase();
                const found = this.euCountries.find((c) => c.value === iso);
                if (found) {
                    return `${found.name} (EU-${found.value})`;
                }
                return `European Union (${iso})`;
            }
        }
        return fallbackName || 'European Union';
    }

    private extractEuIsoFromRef(refNumber?: string | null): string | null {
        if (!refNumber) return null;
        const clean = refNumber.trim().replace(/^\*/, '');
        const parts = clean.split('-');
        if (parts.length >= 5 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
            return parts[3].toUpperCase();
        }
        return null;
    }

    private formatLocalEuRef(refNumber: string, euCountryCode: string): string {
        const iso = euCountryCode.trim().toUpperCase();
        const isReplacement = refNumber.trim().startsWith('*');
        const clean = refNumber.trim().replace(/^\*/, '');
        const parts = clean.split('-');
        if (parts.length === 4 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
            return `${isReplacement ? '*' : ''}HC-${parts[1]}-EU-${iso}-${parts[3]}`;
        }
        if (parts.length === 5 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
            return `${isReplacement ? '*' : ''}HC-${parts[1]}-EU-${iso}-${parts[4]}`;
        }
        return refNumber;
    }

    onSlotEuCountryChange(formItem: ActiveFormRequest, newIso: string | null) {
        if (!newIso) return;
        const iso = newIso.trim().toUpperCase();
        const euObj = this.euCountries.find((c) => c.value === iso);
        const optimisticRef = this.formatLocalEuRef(formItem.referenceNumber, iso);
        const optimisticCountryName = euObj ? `${euObj.name} (EU-${iso})` : `European Union (${iso})`;

        formItem.euCountryCode = iso;
        formItem.referenceNumber = optimisticRef;
        formItem.countryName = optimisticCountryName;

        this.certificateRequestService.updateEuCountryCode(formItem.id, iso).subscribe({
            next: (res) => {
                if (res?.referenceNumber) {
                    formItem.referenceNumber = res.referenceNumber;
                }
                if (res?.countryName) {
                    formItem.countryName = res.countryName;
                }
                this.messageService.add({
                    severity: 'success',
                    summary: 'EU Country Code Updated',
                    detail: `Reference updated to # ${formItem.referenceNumber}`
                });
            },
            error: () => {
                this.messageService.add({
                    severity: 'info',
                    summary: 'EU Country Selected',
                    detail: `Reference set to # ${formItem.referenceNumber}`
                });
            }
        });
    }

    toggleRequestDropdown() {
        this.showDropdown = !this.showDropdown;
        this.resetPaymentFlow();
        if (this.showDropdown) {
            this.selectedCertificateType = null;
            this.selectedCountry = null;
            this.selectedEuCountry = null;
            this.showPayment = false;
            this.errorMessage = '';
            this.quantity = 1;
        }
    }

    onRequestCertificate() {
        this.showDropdown = true;
        this.resetPaymentFlow();
        this.selectedCertificateType = null;
        this.selectedCountry = null;
        this.selectedEuCountry = null;
        this.showPayment = false;
        this.errorMessage = '';
        this.quantity = 1;
    }

    onCertificateTypeChange() {
        this.errorMessage = '';
        this.selectedCountry = null;
        this.selectedEuCountry = null;
        this.showPayment = false;
        this.resetPaymentFlow();
    }

    onEuCountryChange() {
        this.errorMessage = '';
        this.resetPaymentFlow();
        if (this.selectedEuCountry) {
            this.showPayment = true;
        }
    }

    onCountryChange() {
        this.errorMessage = '';
        this.resetPaymentFlow();
        if (this.selectedCountry) {
            this.showPayment = true;
        }
    }

    incrementQuantity() {
        if (this.quantity < 50 && this.paymentStep === 'idle') {
            this.quantity++;
        }
    }

    decrementQuantity() {
        if (this.quantity > 1 && this.paymentStep === 'idle') {
            this.quantity--;
        }
    }

    private clearPaymentTimer() {
        if (this.paymentTimerInterval) {
            clearInterval(this.paymentTimerInterval);
            this.paymentTimerInterval = null;
        }
    }

    resetPaymentFlow() {
        this.clearPaymentTimer();
        this.paymentStep = 'idle';
        this.paymentCountdownSeconds = 0;
        this.paymentUnlockAtMs = 0;
    }

    onProceedToPayment() {
        if (!this.selectedCertificateType) {
            this.errorMessage = 'Please select a certificate type.';
            return;
        }

        if (this.selectedCertificateType === 'EU' && !this.selectedEuCountry) {
            this.errorMessage = 'Please select an EU destination country.';
            return;
        }

        if (this.selectedCertificateType === 'NonEU' && !this.selectedCountry) {
            this.errorMessage = 'Please select a country for NonEU requests.';
            return;
        }

        if (this.quantity < 1) {
            this.errorMessage = 'Quantity must be at least 1.';
            return;
        }

        this.errorMessage = '';
        window.open(this.paymentPortalUrl, '_blank', 'noopener,noreferrer');

        this.clearPaymentTimer();
        this.paymentStep = 'waiting';
        this.paymentCountdownSeconds = this.paymentWaitSeconds;
        this.paymentUnlockAtMs = Date.now() + this.paymentWaitSeconds * 1000;

        this.messageService.add({
            severity: 'info',
            summary: 'Payment Portal Opened',
            detail: `Complete your payment of Rs. ${this.totalAmount.toLocaleString()} in the new tab. The Confirm & Generate button will appear after the payment window.`,
            life: 6000
        });

        // Wall-clock calculation stays accurate even when this tab is in the background
        this.paymentTimerInterval = setInterval(() => {
            const remaining = Math.max(0, Math.ceil((this.paymentUnlockAtMs - Date.now()) / 1000));
            this.paymentCountdownSeconds = remaining;

            if (remaining <= 0) {
                this.clearPaymentTimer();
                this.paymentStep = 'ready';
            }
        }, 500);
    }

    reopenPaymentPortal() {
        window.open(this.paymentPortalUrl, '_blank', 'noopener,noreferrer');
    }

    onPay() {
        if (this.paymentStep !== 'ready') {
            this.errorMessage = 'Please complete the payment step before generating forms.';
            return;
        }

        if (!this.selectedCertificateType) {
            this.errorMessage = 'Please select a certificate type.';
            return;
        }

        if (this.selectedCertificateType === 'EU' && !this.selectedEuCountry) {
            this.errorMessage = 'Please select an EU destination country.';
            return;
        }

        if (this.selectedCertificateType === 'NonEU' && !this.selectedCountry) {
            this.errorMessage = 'Please select a country for NonEU requests.';
            return;
        }

        if (this.quantity < 1) {
            this.errorMessage = 'Quantity must be at least 1.';
            return;
        }

        this.isSubmitting = true;
        this.errorMessage = '';

        const requestCount = this.quantity;

        this.certificateRequestService
            .createRequest({
                certificateType: this.selectedCertificateType as 'EU' | 'NonEU',
                countryId: this.selectedCertificateType === 'NonEU' ? this.selectedCountry : null,
                euCountryCode: this.selectedCertificateType === 'EU' ? this.selectedEuCountry : null,
                quantity: requestCount
            })
            .subscribe({
                next: (createdResponse) => {
                    this.isSubmitting = false;
                    const totalCost = requestCount * this.pricePerForm;

                    this.messageService.add({
                        severity: 'success',
                        summary: 'Forms Generated Successfully',
                        detail: `Purchased ${requestCount} form(s) (Rs. ${totalCost.toLocaleString()}). All ${requestCount} forms are ready below to fill one by one within 12 hours.`,
                        life: 7000
                    });

                    this.showDropdown = false;
                    this.selectedCertificateType = null;
                    this.selectedCountry = null;
                    this.selectedEuCountry = null;
                    this.showPayment = false;
                    this.quantity = 1;
                    this.resetPaymentFlow();

                    this.activeTab = 'active';
                    this.loadActiveRequests();
                },
                error: (err) => {
                    this.isSubmitting = false;
                    this.errorMessage = err?.error?.message || 'Failed to create certificate requests. Please try again.';
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Request Failed',
                        detail: this.errorMessage
                    });
                }
            });
    }


    onFillForm(formItem: ActiveFormRequest) {
        if (formItem.hasFormSubmitted) {
            this.messageService.add({
                severity: 'info',
                summary: 'Form Already Submitted',
                detail: `Form ${formItem.referenceNumber} has already been submitted and is locked. Opening in read-only view.`
            });
            this.onViewForm(formItem);
            return;
        }

        if (formItem.isExpired) {
            this.messageService.add({
                severity: 'error',
                summary: 'Form Expired',
                detail: `Form ${formItem.referenceNumber} has passed its midnight validity limit and can no longer be filled.`
            });
            return;
        }

        const euIso = formItem.euCountryCode || this.extractEuIsoFromRef(formItem.referenceNumber);
        if (formItem.certificateType === 'EU' && !euIso) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Select EU Country Code',
                detail: 'Please select an EU destination country code on this card so the reference number includes the EU country code (e.g. HC-2026-EU-FR-006).'
            });
            return;
        }
        const euCountryObj = euIso ? this.euCountries.find((c) => c.value === euIso) : null;
        const countryParam = euCountryObj ? euCountryObj.name : (formItem.countryName !== 'N/A' ? formItem.countryName : null);

        // All company certificate requests (EU and NonEU) use the standard application form
        this.router.navigate(['/uikit/certificate'], {
            queryParams: {
                requestId: formItem.id,
                ref: formItem.referenceNumber,
                type: formItem.certificateType,
                countryId: formItem.countryId,
                country: countryParam,
                euCountryCode: euIso
            }
        });
    }

    onViewForm(formItem: ActiveFormRequest) {
        this.router.navigate(['/uikit/admin/certificate-requests/view'], {
            queryParams: {
                requestId: formItem.id,
                ref: formItem.referenceNumber,
                type: formItem.certificateType,
                country: formItem.countryName !== 'N/A' ? formItem.countryName : null
            }
        });
    }
}
