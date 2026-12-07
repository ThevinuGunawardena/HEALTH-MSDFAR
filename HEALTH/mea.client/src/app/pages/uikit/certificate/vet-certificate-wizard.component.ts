import { ReplacementBannerComponent } from '@/shared/components/replacement-banner/replacement-banner.component';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ButtonModule } from 'primeng/button';
import { FileUploadModule } from 'primeng/fileupload';
import { RadioButton } from 'primeng/radiobutton';
import { Checkbox } from 'primeng/checkbox';
import { DatePicker } from 'primeng/datepicker';
import { TextareaModule } from 'primeng/textarea';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';
import { AccordionModule } from 'primeng/accordion';
import { Select } from 'primeng/select';
import { MessageService } from 'primeng/api';
import { CertificateRequestService, PaymentSlipPreview, VetAttachmentFieldResponse, VetFormFieldResponse, VetProductFieldResponse } from '../../service/certificate-request.service';
import { AuthService } from '@/pages/service/auth.service';

interface ViewModePaymentSlip {
    mimeType: string;
    previewUrl: string;
    pdfSrc: SafeResourceUrl | null;
    isImage: boolean;
    isPdf: boolean;
}

interface AttachmentThumbnail {
    mimeType: string;
    previewUrl: string | null;
}

interface PreviousSubmissionOption {
    id: number;
    referenceNumber: string;
    countryName: string;
    certificateType: string;
    createdAt: Date;
    isSameDestination: boolean;
    label: string;
}

import { CertificateQrComponent } from '@/shared/components/certificate-qr/certificate-qr.component';
import { FishSpeciesPickerComponent } from '@/shared/components/fish-species-picker/fish-species-picker.component';
import { FishSpeciesItem } from '@/shared/fish-species-catalog';

@Component({
    selector: 'app-vet-certificate-wizard',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonModule, FileUploadModule, RadioButton, Checkbox, DatePicker, TextareaModule, InputTextModule, ToastModule, DialogModule, AccordionModule, Select, CertificateQrComponent, ReplacementBannerComponent, FishSpeciesPickerComponent],
    providers: [MessageService],
    templateUrl: './vet-certificate-form.component.html',
    styleUrls: ['./vet-certificate-form.component.css', '../world-certificates/certificate-print.css']
})
export class VetCertificateWizardComponent implements OnInit, OnDestroy {
    cancelsAndReplacesRef: string | null = null;
    cancelsAndReplacesDate: string | Date | null = null;
    step = 1;
    form: FormGroup;
    uploadedCertificateFiles: File[] = [];
    certificateSecondaryNames: Record<string, string> = {};
    private certificatePreviewUrls = new Map<string, string>();
    paymentSlipFile: File | null = null;
    paymentSlipSecondaryName = '';
    private paymentSlipPreviewUrl: string | null = null;
    viewModePaymentSlip: ViewModePaymentSlip | null = null;
    viewModeAttachments: VetAttachmentFieldResponse[] = [];
    private attachmentThumbnailCache = new Map<number, AttachmentThumbnail>();
    attachmentPreviewDialogVisible = false;
    attachmentPreviewTitle = '';
    attachmentPreviewUrl: string | null = null;
    attachmentPreviewPdfSrc: SafeResourceUrl | null = null;
    attachmentPreviewMimeType: string | null = null;
    certificateTitle = 'APPLICATION FOR THE ISSUE OF VETERINARY CERTIFICATE TO EU/NON EU';
    certificateType: 'EU' | 'NonEU' = 'EU';
    countryId: number | null = null;

    processingModes = [
        { label: 'WHOLE', value: 'WHOLE' },
        { label: 'SKIN ON', value: 'SKIN ON' },
        { label: 'SKIN OFF', value: 'SKIN OFF' },
        { label: 'HO', value: 'HO' },
        { label: 'HOSO', value: 'HOSO' }
    ];

    euCountries = [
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
    selectedEuCountryIso: string | null = null;

    weightUnits = [
        { label: 'Kilograms (kg)', value: 'kg' },
        { label: 'Grams (g)', value: 'g' },
        { label: 'Metric Tonnes (MT / t)', value: 'MT' },
        { label: 'Pounds (lbs)', value: 'lbs' },
        { label: 'Ounces (oz)', value: 'oz' },
        { label: 'Milligrams (mg)', value: 'mg' },
        { label: 'Hundredweight (cwt)', value: 'cwt' },
        { label: 'Short Tons (US Ton)', value: 'ST' },
        { label: 'Long Tons (UK Ton)', value: 'LT' }
    ];
    referenceNumber: string | null = null;
    viewOnly = false;
    isEmbedded = false;
    isLoading = false;

    get products(): FormArray {
        return this.form.get('products') as FormArray;
    }

    constructor(
        private fb: FormBuilder,
        private messageService: MessageService,
        private route: ActivatedRoute,
        private router: Router,
        private certificateRequestService: CertificateRequestService,
        private sanitizer: DomSanitizer,
        private location: Location,
        private authService: AuthService
    ) {
        this.form = this.fb.group({
            certificateRequestId: [null],
            // Header License & Ref
            operationLicenseValidity: [''],
            exporterLicenseValidity: [''],
            hcReferenceDate: [new Date()],
            // Step1
            oldHC: [''],
            newHC: [''],
            landingSite: [''],
            boatRegistration: [''],
            boatNumber: [''],
            supplierNameAddress: [''],
            arrivalAtFactory: [''],
            processingDate: [''],
            // Step1 Wild Caught Column II
            landingSite2: [''],
            boatRegistration2: [''],
            boatNumber2: [''],
            supplierNameAddress2: [''],
            arrivalAtFactory2: [''],
            processingDate2: [''],
            // Step1 aquaculture
            farmLocation: [''],
            farmOwnerName: [''],
            farmOwnerAddress: [''],
            harvestDate: [''],
            arrivalTimeProduct: [''],
            processingDates: [''],
            aquaSupplier: [''],
            // Step1 imported
            countryOrigin: [''],
            arrivalConsignment: [''],
            healthCertNo: [''],
            productTypeAquaculture: [false],
            productTypeWildCaught: [false],
            uploadedCertificateFile: [[]],
            // Step2
            consignorName: [''],
            consignorAddress: [''],
            consignorPostal: [''],
            consignorTel: [''],
            consigneeName: [''],
            consigneeAddress: [''],
            consigneePostal: [''],
            consigneeTel: [''],
            // 2.3.1 Operator responsible for the consignment
            operatorName: [''],
            operatorAddress: [''],
            operatorPostal: [''],
            operatorTel: [''],
            // 2.3.2 Place of Destination
            placeOfDestinationName: [''],
            placeOfDestinationAddress: [''],
            placeOfDestinationPostal: [''],
            placeOfDestinationTel: [''],
            // 2.4 - 2.6 Origin & Destination
            countryOriginName: ['SRI LANKA'],
            countryOriginISO: ['LK'],
            regionOriginName: ['INDIAN OCEAN'],
            regionOriginISO: ['57'],
            countryDestinationName: [''],
            countryDestinationISO: [''],
            processingEstName: [''],
            processingEstAddress: [''],
            approvalNo: [''],
            placeOfLoading: ['COLOMBO/SRI LANKA'],
            dateOfDeparture: [''],
            // Step3
            transportAeroPlane: [false],
            transportShip: [false],
            transportRailwayWagon: [false],
            transportRoadVehicle: [false],
            transportOther: [false],
            transportId: [''],
            sealNumber: [''],
            awbNo: [''],
            billOfLadingNo: [''],
            invoiceNo: [''],
            catchCertificateNo: [''],
            iccatNo: [''],
            docReferences: [''],
            entryBIP: [''],
            goodsCertifiedAs: ['Human consumption'],
            finalConsumer: [''],
            descCommon: [''],
            descScientific: [''],
            processingType: [''],
            hsCode: [''],
            temperatureAmbient: [false],
            temperatureChilled: [false],
            temperatureFrozen: [false],
            quantity: [''],
            numPackages: [''],
            packagingType: [''],
            containerId: [''],
            products: this.fb.array([this.createProductGroup()]),
            forHumanConsumption: [true],
            forImportEU: ['EU'],
            natureAquaculture: [false],
            natureWildOrigin: [false],
            treatmentChilled: [false],
            treatmentFrozen: [false],
            treatmentLive: [false],
            netWeight: [''],
            // Step4
            signatureDate: [new Date()],
            signatureTime: [''],
            signature: [''],
            signatoryName: [''],
            designation: [''],
            // Attestations
            attestation61_1: [true],
            attestation61_2: [true],
            attestation61_3: [true],
            attestation61_4: [true],
            attestation61_5: [true],
            attestation61_6: [true],
            attestation62_1: [true],
            attestation62_2: [true],
            attestation62_3: [true],
            attestation62_4: [true],
            // Payment Slip
            paymentSlip: [''],
            paymentSlipFile: [null]
        });
    }

    isExpired = false;

    // Smart Autofill from Company's Previous Submissions
    previousSubmissions: PreviousSubmissionOption[] = [];
    recommendedPreviousSubmission: PreviousSubmissionOption | null = null;
    selectedPreviousRequestId: number | null = null;
    isLoadingPreviousList = false;
    isApplyingPrevious = false;
    autofilledFromRef: string | null = null;
    autofilledFromCountry: string | null = null;
    includeConsigneeAndTransport = true;
    private initialFormSnapshot: Record<string, any> | null = null;

    ngOnInit() {
        this.route.queryParams.subscribe((params) => {
            if (params['cancelsAndReplacesRef']) this.cancelsAndReplacesRef = params['cancelsAndReplacesRef'];
            if (params['cancelsAndReplacesDate']) this.cancelsAndReplacesDate = params['cancelsAndReplacesDate'];
            this.isEmbedded = params['embedded'] === 'true' || (typeof window !== 'undefined' && window.self !== window.top);
            if (params['ref']) {
                this.referenceNumber = params['ref'];
                this.form.patchValue({ newHC: params['ref'] });
            }
            this.viewOnly = params['viewOnly'] === true || params['viewOnly'] === 'true';
            if (params['type']) {
                this.certificateType = params['type'];
                this.form.patchValue({ forImportEU: params['type'] });
                this.products.at(0)?.patchValue({ forImportEU: params['type'] }, { emitEvent: false });
                this.certificateTitle = 'APPLICATION FOR THE ISSUE OF VETERINARY CERTIFICATE TO EU/NON EU';
            }
            if (params['countryId']) {
                this.countryId = Number(params['countryId']);
            }
            const euMemberMap: Record<string, string> = {
                AT: 'Austria',
                BE: 'Belgium',
                BG: 'Bulgaria',
                HR: 'Croatia',
                CY: 'Cyprus',
                CZ: 'Czech Republic',
                DK: 'Denmark',
                EE: 'Estonia',
                FI: 'Finland',
                FR: 'France',
                DE: 'Germany',
                GR: 'Greece',
                HU: 'Hungary',
                IE: 'Ireland',
                IT: 'Italy',
                LV: 'Latvia',
                LT: 'Lithuania',
                LU: 'Luxembourg',
                MT: 'Malta',
                NL: 'Netherlands',
                PL: 'Poland',
                PT: 'Portugal',
                RO: 'Romania',
                SK: 'Slovakia',
                SI: 'Slovenia',
                ES: 'Spain',
                SE: 'Sweden'
            };

            let detectedEuIso = params['euCountryCode'] ? String(params['euCountryCode']).trim().toUpperCase() : '';
            if (!detectedEuIso && params['ref']) {
                const refClean = String(params['ref']).trim().replace(/^\*/, '');
                const refParts = refClean.split('-');
                if (refParts.length >= 5 && refParts[0].toUpperCase() === 'HC' && refParts[2].toUpperCase() === 'EU') {
                    detectedEuIso = refParts[3].toUpperCase();
                }
            }

            if (detectedEuIso) {
                this.selectedEuCountryIso = detectedEuIso;
                const euName = euMemberMap[detectedEuIso] || params['country'] || 'European Union';
                this.form.patchValue({
                    countryDestinationName: euName,
                    countryDestinationISO: detectedEuIso,
                    forImportEU: `EU (${euName} - ${detectedEuIso})`
                });
            } else if (params['country']) {
                const countryStr = String(params['country']).trim();
                const isoMap: Record<string, string> = {
                    'european union': 'EU',
                    'eu': 'EU',
                    'armenia': 'AM',
                    'australia': 'AU',
                    'brazil': 'BR',
                    'canada': 'CA',
                    'china': 'CN',
                    'hong kong': 'HK',
                    'india': 'IN',
                    'indonesia': 'ID',
                    'israel': 'IL',
                    'japan': 'JP',
                    'kazakhstan': 'KZ',
                    'kuwait': 'KW',
                    'malaysia': 'MY',
                    'maldives': 'MV',
                    'new zealand': 'NZ',
                    'russia': 'RU',
                    'saudi arabia': 'SA',
                    'south africa': 'ZA',
                    'taiwan': 'TW',
                    'ukraine': 'UA',
                    'united kingdom': 'GB',
                    'uk': 'GB',
                    'united states of america': 'US',
                    'united states': 'US',
                    'usa': 'US'
                };
                const mappedIso = isoMap[countryStr.toLowerCase()] || (countryStr.length <= 10 ? countryStr : countryStr.substring(0, 2).toUpperCase());
                this.form.patchValue({
                    countryDestinationName: countryStr,
                    forImportEU: countryStr
                });
                if (!this.form.get('countryDestinationISO')?.value) {
                    this.form.patchValue({ countryDestinationISO: mappedIso });
                }
            }
            const userRole = (this.authService.getUserRole() || '').toLowerCase();
            if (params['adminEdit'] === 'true' && userRole === 'admin') {
                this.viewOnly = false;
            }
            if (params['requestId']) {
                const requestId = Number(params['requestId']);
                if (!Number.isNaN(requestId)) {
                    this.form.patchValue({ certificateRequestId: requestId });
                    this.loadSavedForm(requestId);
                    this.loadViewModePaymentSlip(requestId);
                    if (!this.viewOnly) {
                        this.checkFormStatus(requestId);
                        this.loadCompanyPreviousSubmissions(requestId);
                    }
                }
            } else if (this.viewOnly) {
                this.form.disable({ emitEvent: false });
            } else {
                this.loadCompanyPreviousSubmissions();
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

    private checkFormStatus(requestId: number) {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        if (userRole === 'admin') {
            this.viewOnly = false;
            this.form.enable();
            return;
        }

        try {
            const storageKey = this.authService.getSubmittedRequestsStorageKey();
            const locallySubmittedIds = new Set<number>(
                storageKey ? JSON.parse(localStorage.getItem(storageKey) || '[]') : []
            );
            if (locallySubmittedIds.has(requestId)) {
                this.viewOnly = true;
                this.form.disable({ emitEvent: false });
                this.messageService.add({
                    severity: 'info',
                    summary: 'Submitted & Locked',
                    detail: 'This form has already been submitted and is locked. Opening in read-only view.',
                    sticky: true
                });
                return;
            }
        } catch {}

        this.certificateRequestService.getMyRequests().subscribe({
            next: (requests) => {
                const req = requests.find((r) => r.id === requestId);
                if (!req) return;
                if (!this.referenceNumber && req.referenceNumber) {
                    this.referenceNumber = req.referenceNumber;
                }

                if (req.hasFormSubmitted || req.status === 1 || req.status === 'Confirmed') {
                    this.viewOnly = true;
                    this.form.disable({ emitEvent: false });
                    this.messageService.add({
                        severity: 'info',
                        summary: 'Submitted & Locked',
                        detail: 'This form has already been submitted and is locked. Opening in read-only view.',
                        sticky: true
                    });
                    return;
                }

                const createdAt = this.parseUtcDate(req.createdAt);
                const expiresAt = new Date(createdAt.getFullYear(), createdAt.getMonth(), createdAt.getDate() + 1, 0, 0, 0, 0);
                const now = Date.now();
                if (now > expiresAt.getTime()) {
                    this.isExpired = true;
                    this.form.disable({ emitEvent: false });
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Form Expired',
                        detail: 'This certificate request has expired (midnight validity limit reached). You can no longer fill or submit this form.',
                        sticky: true
                    });
                }
            }
        });
    }

    private loadCompanyPreviousSubmissions(currentRequestId?: number) {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        const currentUserId = this.authService.getUserId().trim();

        // Always reset autofill state first so nothing carries over across sessions/routes
        this.previousSubmissions = [];
        this.recommendedPreviousSubmission = null;
        this.selectedPreviousRequestId = null;
        this.autofilledFromRef = null;
        this.autofilledFromCountry = null;
        this.initialFormSnapshot = null;

        if (userRole !== 'company' || !currentUserId || this.viewOnly || this.isEmbedded) {
            return;
        }

        this.isLoadingPreviousList = true;
        // Strictly queries /api/certificaterequest/certificate-requests/my (server-scoped to this company's JWT UserId)
        this.certificateRequestService.getMyRequests().subscribe({
            next: (requests) => {
                const currentDest = String(this.form.get('countryDestinationName')?.value || '').trim().toLowerCase();
                const currentIso = String(this.form.get('countryDestinationISO')?.value || '').trim().toLowerCase();

                const submitted = (requests || [])
                    .filter((r) => {
                        if (currentRequestId != null && r.id === currentRequestId) return false;
                        // Only offer this company's own server-verified submitted Vet Certificate forms
                        if (r.hasVetForm === true) return true;
                        if (r.hasVetForm === false) return false;
                        return r.hasFormSubmitted === true;
                    })
                    .map((r): PreviousSubmissionOption => {
                        const createdAt = this.parseUtcDate(r.createdAt);
                        const typeStr = r.certificateType === 0 || String(r.certificateType).toUpperCase() === 'EU' ? 'EU' : 'Non-EU';
                        const countryName = (r.countryName || (typeStr === 'EU' ? 'European Union' : 'N/A')).trim();
                        const destLower = countryName.toLowerCase();
                        const refLower = String(r.referenceNumber || '').toLowerCase();
                        const isSameDestination =
                            (!!currentDest && destLower === currentDest) ||
                            (!!currentIso && refLower.includes(`-${currentIso}-`)) ||
                            (this.certificateType === 'EU' && typeStr === 'EU' && !currentIso);

                        const dateLabel = createdAt.toLocaleString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit'
                        });
                        const matchTag = isSameDestination ? ' ★ Same Country' : '';
                        return {
                            id: r.id,
                            referenceNumber: r.referenceNumber || `REQ-${r.id}`,
                            countryName,
                            certificateType: typeStr,
                            createdAt,
                            isSameDestination,
                            label: `${r.referenceNumber || `REQ-${r.id}`} · ${countryName} · ${dateLabel}${matchTag}`
                        };
                    })
                    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

                // Prioritize matching destination submissions first, then latest overall (cap at 15)
                const sameDest = submitted.filter((s) => s.isSameDestination);
                const otherDest = submitted.filter((s) => !s.isSameDestination);
                this.previousSubmissions = [...sameDest, ...otherDest].slice(0, 15);
                this.recommendedPreviousSubmission = this.previousSubmissions[0] || null;
                this.selectedPreviousRequestId = this.recommendedPreviousSubmission?.id ?? null;
                this.includeConsigneeAndTransport = this.recommendedPreviousSubmission?.isSameDestination ?? true;
                this.isLoadingPreviousList = false;
            },
            error: () => {
                this.previousSubmissions = [];
                this.recommendedPreviousSubmission = null;
                this.isLoadingPreviousList = false;
            }
        });
    }

    onPreviousSubmissionChange(requestId: number | null) {
        this.selectedPreviousRequestId = requestId;
        const opt = this.previousSubmissions.find((s) => s.id === requestId);
        if (opt) {
            this.includeConsigneeAndTransport = opt.isSameDestination;
        }
    }

    applyPreviousSubmission(requestId?: number | null) {
        const targetId = requestId ?? this.selectedPreviousRequestId ?? this.recommendedPreviousSubmission?.id;
        if (!targetId || this.viewOnly || this.isExpired || this.isApplyingPrevious) {
            return;
        }

        const sourceMeta = this.previousSubmissions.find((s) => s.id === targetId);
        // Confidentiality guard: only allow loading from this company's own verified previousSubmissions list
        if (!sourceMeta) {
            this.messageService.add({
                severity: 'warn',
                summary: 'Access Restricted',
                detail: 'You can only autofill from your own company\'s previous submissions.'
            });
            return;
        }

        this.isApplyingPrevious = true;

        this.certificateRequestService.getVetFormByRequestId(targetId).subscribe({
            next: (savedForm) => {
                this.isApplyingPrevious = false;
                if (!savedForm) {
                    this.messageService.add({
                        severity: 'warn',
                        summary: 'No Saved Form Found',
                        detail: 'That previous request does not have saved form details to copy.'
                    });
                    return;
                }

                // Capture clean initial state once so user can reset back to a blank form anytime
                if (!this.initialFormSnapshot) {
                    this.initialFormSnapshot = this.form.getRawValue();
                }

                // Preserve current request identity, destination, dates, and attachments
                const preserved = {
                    certificateRequestId: this.form.get('certificateRequestId')?.value,
                    newHC: this.referenceNumber || this.form.get('newHC')?.value || '',
                    oldHC: '',
                    countryDestinationName: this.form.get('countryDestinationName')?.value,
                    countryDestinationISO: this.form.get('countryDestinationISO')?.value,
                    forImportEU: this.form.get('forImportEU')?.value,
                    hcReferenceDate: new Date(),
                    signatureDate: new Date(),
                    signatureTime: '',
                    paymentSlip: '',
                    paymentSlipFile: null,
                    uploadedCertificateFile: []
                };

                const mapped = this.mapSavedFormToViewModel(savedForm);

                // Strictly strip per-shipment protected fields
                const alwaysStrip = [
                    'id',
                    'certificateRequestId',
                    'referenceNumber',
                    'newHC',
                    'oldHC',
                    'countryDestinationName',
                    'countryDestinationISO',
                    'forImportEU',
                    'hcReferenceDate',
                    'signatureDate',
                    'signatureTime',
                    'paymentSlip',
                    'paymentSlipFile',
                    'uploadedCertificateFile',
                    'uploadedCertificateFiles'
                ];
                alwaysStrip.forEach((k) => delete mapped[k]);

                // Optionally strip Consignee & Transport details if user unchecked it
                if (!this.includeConsigneeAndTransport) {
                    const consigneeAndTransportFields = [
                        'consigneeName',
                        'consigneeAddress',
                        'consigneePostal',
                        'consigneeTel',
                        'operatorName',
                        'operatorAddress',
                        'operatorPostal',
                        'operatorTel',
                        'placeOfDestinationName',
                        'placeOfDestinationAddress',
                        'placeOfDestinationPostal',
                        'placeOfDestinationTel',
                        'entryBIP',
                        'dateOfDeparture',
                        'transportAeroPlane',
                        'transportShip',
                        'transportRailwayWagon',
                        'transportRoadVehicle',
                        'transportOther',
                        'transportId',
                        'sealNumber',
                        'awbNo',
                        'billOfLadingNo',
                        'invoiceNo',
                        'catchCertificateNo',
                        'iccatNo',
                        'docReferences',
                        'containerId'
                    ];
                    consigneeAndTransportFields.forEach((k) => delete mapped[k]);
                }

                this.form.patchValue({ ...mapped, ...preserved }, { emitEvent: false });
                this.initializeProductsFromSavedForm(savedForm);

                // Keep every product row's destination tag aligned with the current request
                const currentForImport = preserved.forImportEU;
                if (currentForImport) {
                    this.products.controls.forEach((ctrl) => {
                        ctrl.patchValue({ forImportEU: currentForImport }, { emitEvent: false });
                    });
                }

                this.autofilledFromRef = sourceMeta?.referenceNumber || savedForm.referenceNumber || `REQ-${targetId}`;
                this.autofilledFromCountry = sourceMeta?.countryName || '';

                this.messageService.add({
                    severity: 'success',
                    summary: 'Previous Submission Loaded',
                    detail: `Loaded details from ${this.autofilledFromRef}. Reference No., Destination, Dates, and Payment Slip were kept fresh — please verify quantities and attach your new Payment Slip.`,
                    life: 6500
                });
            },
            error: (err) => {
                this.isApplyingPrevious = false;
                const isForbidden = err?.status === 403 || err?.status === 401;
                this.messageService.add({
                    severity: isForbidden ? 'error' : 'warn',
                    summary: isForbidden ? 'Confidentiality Protected' : 'Could Not Load Form',
                    detail: isForbidden
                        ? 'Access denied. You can only load your own company\'s previous submissions.'
                        : 'No saved form data was found for that submission. Please choose another previous request.'
                });
            }
        });
    }

    clearAutofilledForm() {
        if (!this.initialFormSnapshot) return;
        const { products: _ignoredProducts, ...rest } = this.initialFormSnapshot;
        this.form.reset(rest, { emitEvent: false });
        this.products.clear();
        this.products.push(this.createProductGroup({ forImportEU: rest['forImportEU'] || this.certificateType }));
        this.autofilledFromRef = null;
        this.autofilledFromCountry = null;

        this.messageService.add({
            severity: 'info',
            summary: 'Form Reset',
            detail: 'Cleared autofilled values back to a fresh blank form.',
            life: 3500
        });
    }

    goBackToPortal() {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        const targetUrl = userRole === 'admin' ? '/uikit/admin/certificate-requests' : '/uikit/company-request';
        if (typeof window !== 'undefined' && window.self !== window.top && window.top) {
            window.top.location.href = targetUrl;
        } else {
            this.router.navigate([targetUrl]);
        }
    }

    ngOnDestroy(): void {
        this.revokeAllCertificatePreviewUrls();
        this.revokeAllAttachmentThumbnailUrls();
        this.revokePaymentSlipPreviewUrl();
        this.revokeAttachmentPreviewUrl();
    }

    private loadSavedForm(requestId: number) {
        this.certificateRequestService.getRequestById(requestId).subscribe({
            next: (r) => {
                if (r) {
                    if (r.cancelsAndReplacesRef) this.cancelsAndReplacesRef = r.cancelsAndReplacesRef;
                    if (r.cancelsAndReplacesDate) this.cancelsAndReplacesDate = r.cancelsAndReplacesDate;
                    if (!this.referenceNumber && r.referenceNumber) {
                        this.referenceNumber = r.referenceNumber;
                        this.form.patchValue({ newHC: r.referenceNumber });
                    }
                }
            }
        });

        this.certificateRequestService.getVetFormByRequestId(requestId).subscribe({
            next: (savedForm) => {
                if (!savedForm) return;
                if (!this.referenceNumber && savedForm.referenceNumber) {
                    this.referenceNumber = savedForm.referenceNumber;
                }
                const mapped = this.mapSavedFormToViewModel(savedForm);
                const ref = this.referenceNumber || savedForm.referenceNumber || savedForm.newHC;
                if (ref) {
                    this.referenceNumber = ref;
                    mapped['newHC'] = ref;
                }
                this.form.patchValue(mapped, { emitEvent: false });
                this.initializeProductsFromSavedForm(savedForm);
                this.viewModeAttachments = Array.isArray(savedForm.uploadedCertificateFiles) ? savedForm.uploadedCertificateFiles : [];
                this.preloadAttachmentThumbnails();

                if (savedForm.paymentSlip) {
                    this.viewModePaymentSlip = this.toViewModePaymentSlip(savedForm.paymentSlip);
                }

                if (this.viewOnly) {
                    this.form.disable({ emitEvent: false });
                }
            },
            error: () => {
                if (this.viewOnly) {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Load failed',
                        detail: 'Unable to load the saved EU certificate form.'
                    });

                    if (!this.isEmbedded) {
                        this.router.navigate(['/uikit/admin/certificate-requests']);
                    }
                    this.form.disable({ emitEvent: false });
                }
                // When filling a new unsubmitted form, 404 is expected because no form was saved yet.
            }
        });
    }

    private loadViewModePaymentSlip(requestId: number) {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        // Company users receive their own payment slip directly from loadSavedForm(requestId)
        if (userRole === 'company') {
            return;
        }
        this.certificateRequestService.getRequests().subscribe({
            next: (requests) => {
                const request = requests.find((item) => item.id === requestId);
                this.viewModePaymentSlip = this.toViewModePaymentSlip(request?.paymentSlip);
            },
            error: () => {
                this.viewModePaymentSlip = null;
            }
        });
    }

    private toViewModePaymentSlip(paymentSlip?: PaymentSlipPreview | null): ViewModePaymentSlip | null {
        if (!paymentSlip?.contentBase64 || !paymentSlip.mimeType) {
            return null;
        }

        const previewUrl = `data:${paymentSlip.mimeType};base64,${paymentSlip.contentBase64}`;
        const isImage = paymentSlip.mimeType.startsWith('image/');
        const isPdf = paymentSlip.mimeType === 'application/pdf';

        return {
            mimeType: paymentSlip.mimeType,
            previewUrl,
            pdfSrc: isPdf ? this.sanitizer.bypassSecurityTrustResourceUrl(previewUrl) : null,
            isImage,
            isPdf
        };
    }

    private mapSavedFormToViewModel(savedForm: VetFormFieldResponse) {
        const dateFields = new Set([
            'operationLicenseValidity',
            'exporterLicenseValidity',
            'hcReferenceDate',
            'arrivalAtFactory',
            'processingDate',
            'arrivalAtFactory2',
            'processingDate2',
            'harvestDate',
            'arrivalTimeProduct',
            'arrivalConsignment',
            'dateOfDeparture',
            'signatureDate',
            'signatureTime'
        ]);

        const patch: Record<string, unknown> = {};

        Object.entries(savedForm).forEach(([key, value]) => {
            if (value === null || value === undefined || key === 'id' || key === 'certificateRequestId' || key === 'temperature' || key === 'nature' || key === 'treatment' || key === 'products') {
                return;
            }

            if (key === 'processingDates' && typeof value === 'string' && value.includes(' - ')) {
                patch[key] = value
                    .split(' - ')
                    .map((item) => new Date(item))
                    .filter((item) => !Number.isNaN(item.getTime()));
                return;
            }

            if (dateFields.has(key) && typeof value === 'string') {
                const parsed = new Date(value);
                patch[key] = Number.isNaN(parsed.getTime()) ? value : parsed;
                return;
            }

            patch[key] = value;
        });

        return patch;
    }

    next() {
        if (!this.validateStep(this.step)) {
            return;
        }
        if (this.step < 4) this.step++;
    }

    prev() {
        if (this.step > 1) this.step--;
    }

    onEuCountrySelectionChange(isoVal: string | null) {
        if (!isoVal || this.viewOnly) return;
        const iso = isoVal.trim().toUpperCase();
        const euObj = this.euCountries.find((c) => c.value === iso);
        if (!euObj) return;

        this.selectedEuCountryIso = iso;
        this.form.patchValue({
            countryDestinationName: euObj.name,
            countryDestinationISO: iso,
            forImportEU: `EU (${euObj.name} - ${iso})`
        });

        if (this.referenceNumber) {
            const isRep = this.referenceNumber.trim().startsWith('*');
            const clean = this.referenceNumber.trim().replace(/^\*/, '');
            const parts = clean.split('-');
            if (parts.length === 4 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
                this.referenceNumber = `${isRep ? '*' : ''}HC-${parts[1]}-EU-${iso}-${parts[3]}`;
                this.form.patchValue({ newHC: this.referenceNumber });
            } else if (parts.length === 5 && parts[0].toUpperCase() === 'HC' && parts[2].toUpperCase() === 'EU') {
                this.referenceNumber = `${isRep ? '*' : ''}HC-${parts[1]}-EU-${iso}-${parts[4]}`;
                this.form.patchValue({ newHC: this.referenceNumber });
            }
        }

        const reqId = Number(this.form.get('certificateRequestId')?.value);
        if (Number.isInteger(reqId) && reqId > 0) {
            this.certificateRequestService.updateEuCountryCode(reqId, iso).subscribe({
                next: (res) => {
                    if (res?.referenceNumber) {
                        this.referenceNumber = res.referenceNumber;
                        this.form.patchValue({ newHC: res.referenceNumber });
                    }
                }
            });
        }
    }

    validateStep(stepNumber: number): boolean {
        if (this.viewOnly) return true;
        const val = this.form.value;

        if (stepNumber === 1) {
            const rawProducts = this.products.getRawValue();
            const hasProductDesc = rawProducts.some(
                (p: any) => (p.descCommon && p.descCommon.trim()) || (p.descScientific && p.descScientific.trim()) || (p.hsCode && p.hsCode.trim())
            );
            if (!hasProductDesc) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please describe at least one fish/seafood commodity in Step 1.'
                });
                return false;
            }
            return true;
        }

        if (stepNumber === 2) {
            if (!val.consignorName || !val.consignorName.trim()) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please enter Consignor Name in Step 2.'
                });
                return false;
            }
            if (!val.consigneeName || !val.consigneeName.trim()) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please enter Consignee Name in Step 2.'
                });
                return false;
            }
            return true;
        }

        if (stepNumber === 3) {
            return true;
        }

        if (stepNumber === 4) {
            if (!val.signature || !val.signature.trim()) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please enter Signature in Step 4.'
                });
                return false;
            }
            if (!val.signatoryName || !val.signatoryName.trim()) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please enter Signatory Name in Step 4.'
                });
                return false;
            }
            if (!val.designation || !val.designation.trim()) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please enter Designation in Step 4.'
                });
                return false;
            }
            if (!this.paymentSlipFile && !val.paymentSlip && !this.viewModePaymentSlip) {
                this.messageService.add({
                    severity: 'warn',
                    summary: 'Required Field',
                    detail: 'Please upload the Payment Slip in Step 4.'
                });
                return false;
            }
            return true;
        }

        return true;
    }

    private validateFormFields(): boolean {
        if (!this.validateStep(1)) {
            this.step = 1;
            return false;
        }
        if (!this.validateStep(2)) {
            this.step = 2;
            return false;
        }
        if (!this.validateStep(3)) {
            this.step = 3;
            return false;
        }
        if (!this.validateStep(4)) {
            this.step = 4;
            return false;
        }
        return true;
    }

    submit() {
        if (this.viewOnly || this.isLoading || this.isExpired) {
            if (this.isExpired) {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Cannot Submit Expired Form',
                    detail: 'This certificate request has expired (midnight limit reached). You can no longer submit this form.'
                });
            }
            return;
        }

        if (!this.validateFormFields()) {
            return;
        }

        this.isLoading = true;
        if (this.referenceNumber) {
            this.form.patchValue({ newHC: this.referenceNumber });
        }
        this.syncLegacyProductFields();

        const existingRequestId = Number(this.form.get('certificateRequestId')?.value);
        if (Number.isInteger(existingRequestId) && existingRequestId > 0) {
            this.submitVetForm(existingRequestId, this.referenceNumber ?? undefined);
            return;
        }

        this.certificateRequestService
            .createRequest({
                certificateType: this.certificateType,
                countryId: this.countryId,
                referenceNumber: this.referenceNumber ?? undefined
            })
            .subscribe({
                next: (certResponse) => {
                    this.form.patchValue({ certificateRequestId: certResponse.id }, { emitEvent: false });
                    this.submitVetForm(certResponse.id, certResponse.referenceNumber);
                },
                error: () => {
                    this.isLoading = false;
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Failed to create certificate request.'
                    });
                }
            });
    }

    private submitVetForm(certificateRequestId: number, referenceNumber?: string) {
        const formData = new FormData();
        const formValue = this.form.value;

        formData.append('certificateRequestId', String(certificateRequestId));

        Object.keys(formValue).forEach((key) => {
            if (key === 'certificateRequestId' || key === 'products') {
                return;
            }

            const value = formValue[key];
            if (value === null || value === undefined || value === '') {
                return;
            }

            if (key === 'uploadedCertificateFile' || key === 'paymentSlipFile') {
                if (Array.isArray(value) && key === 'uploadedCertificateFile') {
                    value.filter((file): file is File => file instanceof File).forEach((file) => {
                        formData.append(key, file, file.name);
                    });
                } else if (value instanceof File) {
                    formData.append(key, value, value.name);
                }
                return;
            }

            if (value instanceof Date) {
                formData.append(key, value.toISOString());
                return;
            }

            if (Array.isArray(value)) {
                if (key === 'processingDates') {
                    const serializedRange = value
                        .filter((x) => x)
                        .map((x) => (x instanceof Date ? x.toISOString() : String(x)))
                        .join(' - ');

                    if (serializedRange) {
                        formData.append(key, serializedRange);
                    }
                }

                return;
            }

            if (typeof value === 'boolean') {
                formData.append(key, value ? 'true' : 'false');
                return;
            }

            formData.append(key, String(value));
        });

        formData.append('productsJson', JSON.stringify(this.products.getRawValue()));

        const uploadedCertificateFileSecondaryNames = this.uploadedCertificateFiles
            .map((file) => ({
                originalFileName: file.name,
                secondaryFileName: this.getCertificateSecondaryName(file)
            }))
            .filter((item) => item.secondaryFileName.length > 0);

        if (uploadedCertificateFileSecondaryNames.length > 0) {
            formData.append('uploadedCertificateFileSecondaryNamesJson', JSON.stringify(uploadedCertificateFileSecondaryNames));
        }

        this.certificateRequestService.submitVetCertificateForm(formData).subscribe({
            next: () => {
                this.isLoading = false;

                try {
                    const storageKey = this.authService.getSubmittedRequestsStorageKey();
                    if (storageKey) {
                        const localList: number[] = JSON.parse(localStorage.getItem(storageKey) || '[]');
                        if (!localList.includes(certificateRequestId)) {
                            localList.push(certificateRequestId);
                            localStorage.setItem(storageKey, JSON.stringify(localList));
                        }
                    }
                } catch {}

                const successMessage = referenceNumber
                    ? `Certificate request ${referenceNumber} submitted successfully!`
                    : 'Certificate submitted successfully!';

                this.messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: successMessage
                });

                this.form.reset();
                this.revokeAllCertificatePreviewUrls();
                this.uploadedCertificateFiles = [];
                this.certificateSecondaryNames = {};
                this.removePaymentSlipFile(false);
                this.step = 1;
                const userRole = (this.authService.getUserRole() || '').toLowerCase();
                if (userRole === 'admin') {
                    this.router.navigate(['/uikit/admin/certificate-requests']);
                } else {
                    this.router.navigate(['/uikit/company-request']);
                }
            },
            error: (err) => {
                this.isLoading = false;
                const detailMsg = err?.error?.message || err?.error?.title || (typeof err?.error === 'string' ? err.error : null) || 'Failed to submit form.';
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: detailMsg
                });
            }
        });
    }

    onPaymentSlipSelect(event: any) {
        const files = this.normalizeCertificateFiles(event);
        const file = files[0];
        if (file) {
            this.revokePaymentSlipPreviewUrl();
            this.paymentSlipFile = file;
            this.form.patchValue({
                paymentSlip: file.name,
                paymentSlipFile: file
            });
            this.messageService.add({
                severity: 'info',
                summary: 'File Selected',
                detail: `Payment slip "${file.name}" ready for upload.`
            });
        }
    }

    getPaymentSlipPreviewUrl(): string | null {
        if (!this.paymentSlipFile || !this.isImageFile(this.paymentSlipFile)) {
            return null;
        }

        if (this.paymentSlipPreviewUrl) {
            return this.paymentSlipPreviewUrl;
        }

        this.paymentSlipPreviewUrl = URL.createObjectURL(this.paymentSlipFile);
        return this.paymentSlipPreviewUrl;
    }

    removePaymentSlipFile(showMessage = true) {
        if (!this.paymentSlipFile && !this.form.get('paymentSlip')?.value) {
            return;
        }

        this.revokePaymentSlipPreviewUrl();
        this.paymentSlipFile = null;
        this.paymentSlipSecondaryName = '';
        this.form.patchValue({
            paymentSlip: '',
            paymentSlipFile: null
        });

        if (showMessage) {
            this.messageService.add({
                severity: 'info',
                summary: 'Removed',
                detail: 'Payment slip removed.'
            });
        }
    }

    private revokePaymentSlipPreviewUrl() {
        if (!this.paymentSlipPreviewUrl) {
            return;
        }

        URL.revokeObjectURL(this.paymentSlipPreviewUrl);
        this.paymentSlipPreviewUrl = null;
    }

    onCertificateSelect(event: any) {
        const selectedFiles = this.normalizeCertificateFiles(event);
        if (!selectedFiles.length) {
            return;
        }

        const existing = new Set(this.uploadedCertificateFiles.map((file) => `${file.name}-${file.size}-${file.lastModified}`));
        const newUniqueFiles = selectedFiles.filter((file: File) => !existing.has(`${file.name}-${file.size}-${file.lastModified}`));

        if (!newUniqueFiles.length) {
            return;
        }

        this.uploadedCertificateFiles = [...this.uploadedCertificateFiles, ...newUniqueFiles];
        this.form.patchValue({
            uploadedCertificateFile: this.uploadedCertificateFiles
        });

        this.messageService.add({
            severity: 'info',
            summary: 'Files Selected',
            detail: `${newUniqueFiles.length} certificate file(s) ready for upload.`
        });
    }

    private normalizeCertificateFiles(event: any): File[] {
        const rawFiles = event?.files ?? event?.currentFiles ?? [];
        const filesArray = Array.isArray(rawFiles) ? rawFiles : Array.from(rawFiles as FileList);
        return filesArray.filter((file): file is File => file instanceof File);
    }

    getCertificatePreviewUrl(file: File): string | null {
        if (!this.isImageFile(file)) {
            return null;
        }

        const key = this.getCertificateFileKey(file);
        const existingUrl = this.certificatePreviewUrls.get(key);
        if (existingUrl) {
            return existingUrl;
        }

        const previewUrl = URL.createObjectURL(file);
        this.certificatePreviewUrls.set(key, previewUrl);
        return previewUrl;
    }

    isImageFile(file: File): boolean {
        return file.type.startsWith('image/');
    }

    isPdfFile(file: File): boolean {
        return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    }

    getCertificateSecondaryName(file: File): string {
        return this.certificateSecondaryNames[this.getCertificateFileKey(file)] ?? '';
    }

    setCertificateSecondaryName(file: File, value: string) {
        const key = this.getCertificateFileKey(file);
        const normalizedValue = value.trim();
        if (!normalizedValue) {
            delete this.certificateSecondaryNames[key];
            return;
        }

        this.certificateSecondaryNames[key] = normalizedValue;
    }

    removeCertificateFile(index: number) {
        if (index < 0 || index >= this.uploadedCertificateFiles.length) {
            return;
        }

        const fileToRemove = this.uploadedCertificateFiles[index];
        this.revokeCertificatePreviewUrl(fileToRemove);
        delete this.certificateSecondaryNames[this.getCertificateFileKey(fileToRemove)];
        this.uploadedCertificateFiles.splice(index, 1);
        this.uploadedCertificateFiles = [...this.uploadedCertificateFiles];
        this.form.patchValue({
            uploadedCertificateFile: this.uploadedCertificateFiles
        });
    }

    private revokeCertificatePreviewUrl(file: File) {
        const key = this.getCertificateFileKey(file);
        const previewUrl = this.certificatePreviewUrls.get(key);
        if (!previewUrl) {
            return;
        }

        URL.revokeObjectURL(previewUrl);
        this.certificatePreviewUrls.delete(key);
    }

    private revokeAllCertificatePreviewUrls() {
        this.certificatePreviewUrls.forEach((previewUrl) => {
            URL.revokeObjectURL(previewUrl);
        });
        this.certificatePreviewUrls.clear();
    }

    getAttachmentDisplayName(attachment: VetAttachmentFieldResponse, index: number): string {
        const secondaryName = (attachment.secondaryFileName ?? '').trim();
        if (secondaryName.length > 0) {
            return secondaryName;
        }

        const originalName = (attachment.originalFileName ?? '').trim();
        if (originalName.length > 0) {
            return originalName;
        }

        return `Attachment ${index + 1}`;
    }

    getAttachmentSmallPreviewUrl(attachment: VetAttachmentFieldResponse): string | null {
        if (!attachment.id) {
            return null;
        }

        return this.attachmentThumbnailCache.get(attachment.id)?.previewUrl ?? null;
    }

    isAttachmentImageItem(attachment: VetAttachmentFieldResponse): boolean {
        const mimeType = this.getAttachmentResolvedMimeType(attachment);
        return mimeType.startsWith('image/');
    }

    isAttachmentPdfItem(attachment: VetAttachmentFieldResponse): boolean {
        const mimeType = this.getAttachmentResolvedMimeType(attachment);
        if (mimeType === 'application/pdf') {
            return true;
        }

        const originalName = (attachment.originalFileName ?? '').toLowerCase();
        return originalName.endsWith('.pdf');
    }

    private getAttachmentResolvedMimeType(attachment: VetAttachmentFieldResponse): string {
        if (attachment.id && this.attachmentThumbnailCache.has(attachment.id)) {
            return this.attachmentThumbnailCache.get(attachment.id)?.mimeType?.toLowerCase() ?? '';
        }

        return (attachment.contentType ?? '').toLowerCase();
    }

    private preloadAttachmentThumbnails() {
        if (this.viewModeAttachments.length === 0) {
            return;
        }

        this.viewModeAttachments.forEach((attachment) => {
            this.loadAttachmentThumbnail(attachment);
        });
    }

    private loadAttachmentThumbnail(attachment: VetAttachmentFieldResponse) {
        if (!attachment.id || this.attachmentThumbnailCache.has(attachment.id)) {
            return;
        }

        this.certificateRequestService.getVetCertificateAttachmentContent(attachment.id).subscribe({
            next: (response) => {
                const mimeType = (response.body?.type || attachment.contentType || 'application/octet-stream').toLowerCase();
                const previewUrl = mimeType.startsWith('image/') ? URL.createObjectURL(response.body as Blob) : null;

                this.attachmentThumbnailCache.set(attachment.id as number, {
                    mimeType,
                    previewUrl
                });
            },
            error: () => {
                // Keep list rendering resilient if thumbnail fetch fails.
            }
        });
    }

    private revokeAllAttachmentThumbnailUrls() {
        this.attachmentThumbnailCache.forEach((thumbnail) => {
            if (thumbnail.previewUrl) {
                URL.revokeObjectURL(thumbnail.previewUrl);
            }
        });
        this.attachmentThumbnailCache.clear();
    }

    openAttachmentPreview(attachment: VetAttachmentFieldResponse, index: number) {
        if (!attachment.id) {
            return;
        }

        this.certificateRequestService.getVetCertificateAttachmentContent(attachment.id).subscribe({
            next: (response) => {
                this.revokeAttachmentPreviewUrl();

                this.attachmentPreviewMimeType = response.body?.type || attachment.contentType || 'application/octet-stream';
                this.attachmentPreviewUrl = URL.createObjectURL(response.body as Blob);
                this.attachmentPreviewPdfSrc = this.isAttachmentPreviewPdf() && this.attachmentPreviewUrl ? this.sanitizer.bypassSecurityTrustResourceUrl(this.attachmentPreviewUrl) : null;
                this.attachmentPreviewTitle = this.getAttachmentDisplayName(attachment, index);
                this.attachmentPreviewDialogVisible = true;
            },
            error: () => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Preview failed',
                    detail: 'Unable to open attachment preview.'
                });
            }
        });
    }

    closeAttachmentPreview() {
        this.attachmentPreviewDialogVisible = false;
        this.revokeAttachmentPreviewUrl();
    }

    openPaymentSlipPreview() {
        if (this.viewModePaymentSlip) {
            this.revokeAttachmentPreviewUrl();
            this.attachmentPreviewMimeType = this.viewModePaymentSlip.mimeType;
            this.attachmentPreviewUrl = this.viewModePaymentSlip.previewUrl;
            this.attachmentPreviewPdfSrc = this.viewModePaymentSlip.isPdf ? this.viewModePaymentSlip.pdfSrc : null;
            this.attachmentPreviewTitle = 'Payment Slip Preview';
            this.attachmentPreviewDialogVisible = true;
            return;
        }

        if (this.paymentSlipFile) {
            this.revokeAttachmentPreviewUrl();
            const isPdf = this.isPdfFile(this.paymentSlipFile);
            const blobUrl = URL.createObjectURL(this.paymentSlipFile);
            this.attachmentPreviewMimeType = this.paymentSlipFile.type || (isPdf ? 'application/pdf' : 'image/png');
            this.attachmentPreviewUrl = blobUrl;
            this.attachmentPreviewPdfSrc = isPdf ? this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl) : null;
            this.attachmentPreviewTitle = `Payment Slip (${this.paymentSlipFile.name})`;
            this.attachmentPreviewDialogVisible = true;
        }
    }

    isAttachmentPreviewImage(): boolean {
        return (this.attachmentPreviewMimeType ?? '').startsWith('image/');
    }

    isAttachmentPreviewPdf(): boolean {
        return (this.attachmentPreviewMimeType ?? '').toLowerCase() === 'application/pdf';
    }

    private revokeAttachmentPreviewUrl() {
        if (!this.attachmentPreviewUrl) {
            return;
        }

        if (this.attachmentPreviewUrl.startsWith('blob:')) {
            URL.revokeObjectURL(this.attachmentPreviewUrl);
        }
        this.attachmentPreviewUrl = null;
        this.attachmentPreviewPdfSrc = null;
        this.attachmentPreviewMimeType = null;
    }

    private getCertificateFileKey(file: File): string {
        return `${file.name}-${file.size}-${file.lastModified}`;
    }

    setExclusiveRadio(selectedControl: string, groupControls: string[]) {
        const patch: Record<string, boolean> = {};
        for (const control of groupControls) {
            patch[control] = control === selectedControl;
        }

        this.form.patchValue(patch, { emitEvent: false });
    }

    addProduct() {
        this.products.push(this.createProductGroup());
    }

    onFishSpeciesSelected(index: number, species: FishSpeciesItem) {
        const productGroup = this.products.at(index);
        if (!productGroup) return;
        productGroup.patchValue({
            descCommon: species.commonName || '',
            descScientific: species.scientificName || '',
            hsCode: species.hsCode || ''
        });
        this.syncLegacyProductFields();
    }

    quickAddFishProduct(species: FishSpeciesItem) {
        const firstGroup = this.products.length === 1 ? this.products.at(0) : null;
        const firstIsEmpty =
            firstGroup &&
            !String(firstGroup.get('descCommon')?.value || '').trim() &&
            !String(firstGroup.get('descScientific')?.value || '').trim();

        if (firstIsEmpty && firstGroup) {
            firstGroup.patchValue({
                descCommon: species.commonName || '',
                descScientific: species.scientificName || '',
                hsCode: species.hsCode || ''
            });
        } else {
            this.products.push(
                this.createProductGroup({
                    descCommon: species.commonName || '',
                    descScientific: species.scientificName || '',
                    hsCode: species.hsCode || ''
                })
            );
        }
        this.syncLegacyProductFields();
    }

    removeProduct(index: number) {
        if (this.products.length <= 1) {
            return;
        }

        this.products.removeAt(index);
        this.syncLegacyProductFields();
    }

    setExclusiveProductRadio(index: number, selectedControl: string, groupControls: string[]) {
        const productGroup = this.products.at(index);
        if (!productGroup) {
            return;
        }

        const patch: Record<string, boolean> = {};
        for (const control of groupControls) {
            patch[control] = control === selectedControl;
        }

        productGroup.patchValue(patch, { emitEvent: false });
    }

    private toDateOrEmpty(val: unknown): Date | string | null {
        if (!val) return null;
        if (val instanceof Date) return val;
        if (typeof val === 'string') {
            const parsed = new Date(val);
            if (!Number.isNaN(parsed.getTime())) {
                return parsed;
            }
        }
        return null;
    }

    private createProductGroup(initialValue?: Partial<Record<string, unknown>>) {
        return this.fb.group({
            descCommon: [String(initialValue?.['descCommon'] ?? '')],
            descScientific: [String(initialValue?.['descScientific'] ?? '')],
            processingType: [String(initialValue?.['processingType'] ?? '')],
            hsCode: [String(initialValue?.['hsCode'] ?? '')],
            cnCodeTitles: [String(initialValue?.['cnCodeTitles'] ?? '')],
            productProcessingDate: [this.toDateOrEmpty(initialValue?.['productProcessingDate'])],
            containerizationDate: [this.toDateOrEmpty(initialValue?.['containerizationDate'])],
            processingMode: [String(initialValue?.['processingMode'] ?? '')],
            temperatureAmbient: [Boolean(initialValue?.['temperatureAmbient'])],
            temperatureChilled: [Boolean(initialValue?.['temperatureChilled'])],
            temperatureFrozen: [Boolean(initialValue?.['temperatureFrozen'])],
            quantity: [String(initialValue?.['quantity'] ?? '')],
            numPackages: [String(initialValue?.['numPackages'] ?? '')],
            packagingType: [String(initialValue?.['packagingType'] ?? '')],
            containerId: [String(initialValue?.['containerId'] ?? '')],
            forHumanConsumption: [Boolean(initialValue?.['forHumanConsumption'] ?? true)],
            forImportEU: [String(initialValue?.['forImportEU'] ?? this.form?.get('forImportEU')?.value ?? 'EU')],
            natureAquaculture: [Boolean(initialValue?.['natureAquaculture'])],
            natureWildOrigin: [Boolean(initialValue?.['natureWildOrigin'])],
            treatmentChilled: [Boolean(initialValue?.['treatmentChilled'])],
            treatmentFrozen: [Boolean(initialValue?.['treatmentFrozen'])],
            treatmentLive: [Boolean(initialValue?.['treatmentLive'])],
            treatmentFresh: [Boolean(initialValue?.['treatmentFresh'])],
            treatmentDry: [Boolean(initialValue?.['treatmentDry'])],
            netWeight: [String(initialValue?.['netWeight'] ?? '')],
            netWeightUnit: [String(initialValue?.['netWeightUnit'] ?? 'kg')],
            grossWeight: [String(initialValue?.['grossWeight'] ?? '')],
            grossWeightUnit: [String(initialValue?.['grossWeightUnit'] ?? 'kg')],
            lotNumber: [String(initialValue?.['lotNumber'] ?? '')],
            bestBeforeDate: [this.toDateOrEmpty(initialValue?.['bestBeforeDate'])]
        });
    }

    private initializeProductsFromSavedForm(savedForm: VetFormFieldResponse) {
        const savedProducts = savedForm.products as VetProductFieldResponse[] | undefined;
        if (Array.isArray(savedProducts) && savedProducts.length > 0) {
            this.products.clear();
            savedProducts.forEach((product) => {
                this.products.push(this.createProductGroup(product as Partial<Record<string, unknown>>));
            });
            return;
        }

        this.initializeProductsFromLegacyFields();
    }

    private initializeProductsFromLegacyFields() {
        const legacyProduct = {
            descCommon: this.form.get('descCommon')?.value,
            descScientific: this.form.get('descScientific')?.value,
            processingType: this.form.get('processingType')?.value,
            hsCode: this.form.get('hsCode')?.value,
            temperatureAmbient: this.form.get('temperatureAmbient')?.value,
            temperatureChilled: this.form.get('temperatureChilled')?.value,
            temperatureFrozen: this.form.get('temperatureFrozen')?.value,
            quantity: this.form.get('quantity')?.value,
            numPackages: this.form.get('numPackages')?.value,
            packagingType: this.form.get('packagingType')?.value,
            containerId: this.form.get('containerId')?.value,
            forHumanConsumption: this.form.get('forHumanConsumption')?.value,
            forImportEU: this.form.get('forImportEU')?.value,
            natureAquaculture: this.form.get('natureAquaculture')?.value,
            natureWildOrigin: this.form.get('natureWildOrigin')?.value,
            treatmentChilled: this.form.get('treatmentChilled')?.value,
            treatmentFrozen: this.form.get('treatmentFrozen')?.value,
            treatmentLive: this.form.get('treatmentLive')?.value,
            netWeight: this.form.get('netWeight')?.value,
            netWeightUnit: this.form.get('netWeightUnit')?.value ?? 'kg'
        };

        if (this.hasAnyProductValue(legacyProduct)) {
            this.products.clear();
            this.products.push(this.createProductGroup(legacyProduct));
            return;
        }

        if (this.products.length === 0) {
            this.products.push(this.createProductGroup());
        }
    }

    private hasAnyProductValue(product: Record<string, unknown>): boolean {
        return Object.values(product).some((value) => {
            if (typeof value === 'boolean') {
                return value;
            }

            return String(value ?? '').trim().length > 0;
        });
    }

    private syncLegacyProductFields() {
        const firstProduct = this.products.at(0)?.value ?? {};
        const derivedProcessingType =
            firstProduct.processingType ||
            (firstProduct.treatmentLive ? 'Live' : '') ||
            (firstProduct.treatmentFresh ? 'Fresh' : '') ||
            (firstProduct.treatmentChilled ? 'Chilled' : '') ||
            (firstProduct.treatmentFrozen ? 'Frozen' : '') ||
            (firstProduct.treatmentDry ? 'Dry' : '');

        const formVal = this.form.getRawValue();
        const docParts = [
            formVal.awbNo ? `AWB: ${formVal.awbNo}` : '',
            formVal.billOfLadingNo ? `B/L: ${formVal.billOfLadingNo}` : '',
            formVal.invoiceNo ? `INV: ${formVal.invoiceNo}` : '',
            formVal.catchCertificateNo ? `CC: ${formVal.catchCertificateNo}` : '',
            formVal.iccatNo ? `ICCAT: ${formVal.iccatNo}` : ''
        ].filter(Boolean);
        const combinedDocRefs = docParts.length > 0 ? docParts.join(' | ') : (formVal.docReferences ?? '');

        this.form.patchValue(
            {
                descCommon: firstProduct.descCommon ?? '',
                descScientific: firstProduct.descScientific ?? '',
                processingType: derivedProcessingType,
                hsCode: firstProduct.hsCode ?? '',
                temperatureAmbient: Boolean(firstProduct.temperatureAmbient),
                temperatureChilled: Boolean(firstProduct.temperatureChilled),
                temperatureFrozen: Boolean(firstProduct.temperatureFrozen),
                quantity: firstProduct.quantity || firstProduct.grossWeight || firstProduct.netWeight || '',
                numPackages: firstProduct.numPackages ?? '',
                packagingType: firstProduct.packagingType ?? '',
                containerId: formVal.containerId || firstProduct.containerId || '',
                forHumanConsumption: Boolean(formVal.forHumanConsumption ?? firstProduct.forHumanConsumption ?? true),
                forImportEU: formVal.forImportEU || firstProduct.forImportEU || 'EU',
                natureAquaculture: Boolean(firstProduct.natureAquaculture),
                natureWildOrigin: Boolean(firstProduct.natureWildOrigin),
                treatmentChilled: Boolean(firstProduct.treatmentChilled),
                treatmentFrozen: Boolean(firstProduct.treatmentFrozen),
                treatmentLive: Boolean(firstProduct.treatmentLive),
                netWeight: firstProduct.netWeight ?? '',
                netWeightUnit: firstProduct.netWeightUnit ?? 'kg',
                docReferences: combinedDocRefs
            },
            { emitEvent: false }
        );
    }

    goBack(): void {
        this.location.back();
    }
}
