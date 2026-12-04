import { ReplacementBannerComponent } from '@/shared/components/replacement-banner/replacement-banner.component';
import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DatePicker } from 'primeng/datepicker';
import { RadioButton } from 'primeng/radiobutton';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ActivatedRoute, Router } from '@angular/router';
import { Select } from 'primeng/select';
import { ConfirmPasswordDialogComponent } from '@/shared/components/confirm-password-dialog/confirm-password-dialog.component';
import { UserService, User } from '@/pages/service/user.service';
import {
    ChCertificateView,
    CertificateRequestService,
    CreateChCertificatePayload,
    VetFormFieldResponse,
    VetProductFieldResponse
} from 'src/app/pages/service/certificate-request.service';
import { TooltipModule } from 'primeng/tooltip';
import { AuthService } from '@/pages/service/auth.service';
import { CertificateQrComponent } from '@/shared/components/certificate-qr/certificate-qr.component';
import { toLocalISOString } from '@/shared/utils/date-utils';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FishSpeciesPickerComponent } from '@/shared/components/fish-species-picker/fish-species-picker.component';
import { FishProductInputComponent } from '@/shared/components/fish-product-input/fish-product-input.component';
import { FishSpeciesItem, formatFishAttachmentName } from '@/shared/fish-species-catalog';

export const DEFAULT_CH_PRODUCTS = [
    { product: 'CHILLED GROUPER FISH (Epinephelus malabaricus)', netWeight: null, numberOfBoxes: null },
    { product: 'CHILLED LADY FISH (Sillago sihama)', netWeight: null, numberOfBoxes: null },
    { product: 'CHILLED CROCKER FISH (Otolithes ruber)', netWeight: null, numberOfBoxes: null },
    { product: 'CHILLED CHINESE POMFRET FISH (Pampus chinensis)', netWeight: null, numberOfBoxes: null },
    { product: 'CHILLED SILVER POMFRET FISH (Pampus argenteus)', netWeight: null, numberOfBoxes: null },
    { product: 'CHILLED FOURFINGER THREADFIN FISH (Eleutheronema tetradactylum)', netWeight: null, numberOfBoxes: null }
];

@Component({
    selector: 'app-ch-certificate',
    standalone: true,
    imports: [CommonModule,
        FormsModule,
        ReactiveFormsModule,
        ButtonModule,
        InputTextModule,
        DatePicker,
        RadioButton,
        TextareaModule,
        ToastModule,
        Select,
        TooltipModule,
        ConfirmPasswordDialogComponent,
        CertificateQrComponent, ReplacementBannerComponent, FishSpeciesPickerComponent, FishProductInputComponent],
    providers: [MessageService],
    templateUrl: './ch-certificate.component.html',
    styleUrls: ['./ch-certificate.component.css', '../certificate-print.css']
})
export class ChCertificateComponent implements OnInit {
    cancelsAndReplacesRef: string | null = null;
    cancelsAndReplacesDate: string | Date | null = null;
    form: FormGroup;
    refNumber: string = '';
    certificateRequestId: number | null = null;
    viewOnly = false;
    isEmbedded = false;
    isSaving = false;
    isCompany = false;

    get isAdmin(): boolean {
        return (this.authService.getUserRole() || '').toLowerCase() === 'admin';
    }
    isApproved = false;
    isSubmitted = false;

    // View mode: 'attachment' (4 pages), 'single' (3 pages), 'live' (2 pages)
    viewMode: 'attachment' | 'single' | 'live' = 'attachment';

    userOptions: { label: string; value: string }[] = [];
    users: User[] = [];
    selectedUserQualification: string | null = null;
    showPasswordDialog = false;
    pendingSignatoryUserId: string | null = null;
    pendingSignatoryUserEmail: string = '';
    previousSignatoryUserId: string | null = null;
    isDraggingStamp = false;
    safeStampPdfUrl: SafeResourceUrl | null = null;

    onlyDigits(event: KeyboardEvent): boolean {
        const charCode = event.which ? event.which : event.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    onlyDecimals(event: KeyboardEvent): boolean {
        const charCode = event.which ? event.which : event.keyCode;
        const input = (event.target as HTMLInputElement).value || '';
        if (charCode === 46) {
            if (input.indexOf('.') !== -1) {
                event.preventDefault();
                return false;
            }
            return true;
        }
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    constructor(
        private fb: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private certificateRequestService: CertificateRequestService,
        private messageService: MessageService,
        private userService: UserService,
        private location: Location,
        private authService: AuthService,
        private sanitizer: DomSanitizer
    ) {
        this.form = this.fb.group({
            viewMode: ['attachment'],
            refNumber: [''],

            // Section I
            countryOfExport: [''],
            countryOfProduction: [''],
            competentAuthority: ['DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES'],
            departmentOfIssuance: ['DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES'],

            // Section II
            commodityName: [''],
            scientificName: [''],
            latinName: [''],
            number: [''],
            numberOfPackages: [''],
            netWeight: [''],
            productionDate: [new Date()],
            lotNumber: [''],

            // Section III
            originRawMaterialsCountry: [''],
            processingType: [''],
            productionMode: [''],
            aquacultured: [null as boolean | null],
            wildCaughtBool: [true as boolean | null],
            productiveWaterArea: [''],
            aquacultureArea: [''],
            catchArea: [''],
            artificialCulture: [null as 'yes' | 'no' | null],
            wildCaught: ['yes' as 'yes' | 'no' | null],

            // Section IV (Establishments)
            aquacultureFarmApprovedReg: [''],
            fishingVessel: [''],
            fishingAndFactoryVessel: [''],
            transportFishingVessel: [''],
            processingPlantNameAddress: [''],
            processingPlantRegNo: [''],
            coldStorageRawMaterials: [''],
            coldStorageProducts: [''],

            // Packaging enterprise (Live animals template)
            packagingEnterpriseName: [''],
            packagingEnterpriseAddress: [''],
            packagingEnterpriseRegNumber: [''],

            // Section V (Transport)
            consignorName: [''],
            consignorAddress: [''],
            consigneeName: [''],
            consigneeAddress: [''],
            placeOfDispatch: [''],
            placeOfDestination: [''],
            meansOfTransport: [''],
            nameOfVessel: [''],
            flightNumber: [''],
            otherTransportMeans: [''],
            containerNumber: [''],
            sealNumber: [''],
            dateOfDeparture: [new Date()],
            portOfDeparture: [''],
            transportAeroPlane: [false],
            transportShip: [false],
            transportRailwayWagon: [false],
            transportRoadVehicle: [false],
            transportOther: [false],
            identificationDocumentReferences: [''],

            // Exporter & Importer (Live template)
            exporterName: [''],
            exporterAddress: [''],
            importerName: [''],
            importerAddress: [''],

            // Signatory & Issue
            placeOfIssue: [''],
            dateOfIssue: [new Date()],
            officialStamp: [''],
            signatoryUserId: [null],
            signatoryName: [''],
            qualification: [''],

            // Attachment Page
            dateOfAttachment: [new Date()],
            identificationMarksAttachment: ['DFAR/FPE/98/62'],
            attachments: this.fb.array([])
        });

        this.loadDefaultProducts();

        this.form.get('viewMode')?.valueChanges.subscribe((mode: 'attachment' | 'single' | 'live') => {
            this.viewMode = mode;
            this.adjustFieldsForMode(mode);
        });

        this.setupRadioListeners();
        this.setupAttachmentListeners();
    }

    private setupAttachmentListeners(): void {
        this.attachments.valueChanges.subscribe(() => {
            this.syncTotalsFromAttachments();
        });
    }

    private syncTotalsFromAttachments(): void {
        const totalBoxes = this.calculateTotalBoxes();
        const totalWeight = this.calculateTotalWeight();
        const curPkg = (this.form.get('numberOfPackages')?.value || '').trim();
        const curWt = (this.form.get('netWeight')?.value || '').trim();

        if (totalBoxes > 0 && (!curPkg || curPkg.toUpperCase().includes('ATTACHMENT') || /\d+\s*(Boxes|Cartons|Pallets|Packages|CTNS)/i.test(curPkg))) {
            const match = curPkg.match(/[a-zA-Z]+/g);
            const unit = match ? match.join(' ') : 'Boxes';
            this.form.patchValue({ numberOfPackages: `${totalBoxes} ${unit}` }, { emitEvent: false });
        }
        if (totalWeight > 0 && (!curWt || curWt.toUpperCase().includes('ATTACHMENT') || /\d+(\.\d+)?\s*kg/i.test(curWt))) {
            this.form.patchValue({ netWeight: `${totalWeight.toFixed(2)} kg` }, { emitEvent: false });
        }
    }

    onAquaculturedChange(val: boolean): void {
        this.form.patchValue(
            {
                aquacultured: val,
                wildCaughtBool: null,
                artificialCulture: val ? 'yes' : 'no',
                wildCaught: null
            },
            { emitEvent: false }
        );
        this.syncAttachmentLabelWithOrigin();
    }

    onWildCaughtBoolChange(val: boolean): void {
        this.form.patchValue(
            {
                wildCaughtBool: val,
                aquacultured: null,
                wildCaught: val ? 'yes' : 'no',
                artificialCulture: null
            },
            { emitEvent: false }
        );
        this.syncAttachmentLabelWithOrigin();
    }

    onArtificialCultureChange(val: 'yes' | 'no'): void {
        const isYes = val === 'yes';
        this.form.patchValue(
            {
                artificialCulture: val,
                wildCaught: null,
                aquacultured: isYes,
                wildCaughtBool: null
            },
            { emitEvent: false }
        );
        this.syncAttachmentLabelWithOrigin();
    }

    onWildCaughtChange(val: 'yes' | 'no'): void {
        const isYes = val === 'yes';
        this.form.patchValue(
            {
                wildCaught: val,
                artificialCulture: null,
                wildCaughtBool: isYes,
                aquacultured: null
            },
            { emitEvent: false }
        );
        this.syncAttachmentLabelWithOrigin();
    }

    private syncAttachmentLabelWithOrigin(): void {
        const curName = String(this.form.get('commodityName')?.value || '').trim();
        if (/SEE THE ATTACHMENT/i.test(curName)) {
            this.form.patchValue({ commodityName: this.getAttachmentCommodityLabel() }, { emitEvent: false });
        }
    }

    private setupRadioListeners(): void {
        this.form.get('aquacultured')?.valueChanges.subscribe((val) => {
            if (val === null || val === undefined) return;
            this.form.patchValue(
                {
                    wildCaughtBool: null,
                    artificialCulture: val ? 'yes' : 'no',
                    wildCaught: null
                },
                { emitEvent: false }
            );
        });

        this.form.get('wildCaughtBool')?.valueChanges.subscribe((val) => {
            if (val === null || val === undefined) return;
            this.form.patchValue(
                {
                    aquacultured: null,
                    wildCaught: val ? 'yes' : 'no',
                    artificialCulture: null
                },
                { emitEvent: false }
            );
        });

        this.form.get('artificialCulture')?.valueChanges.subscribe((val) => {
            if (!val) return;
            const isYes = val === 'yes';
            this.form.patchValue(
                {
                    wildCaught: null,
                    aquacultured: isYes,
                    wildCaughtBool: null
                },
                { emitEvent: false }
            );
        });

        this.form.get('wildCaught')?.valueChanges.subscribe((val) => {
            if (!val) return;
            const isYes = val === 'yes';
            this.form.patchValue(
                {
                    artificialCulture: null,
                    wildCaughtBool: isYes,
                    aquacultured: null
                },
                { emitEvent: false }
            );
        });
    }

    get attachments(): FormArray {
        return this.form.get('attachments') as FormArray;
    }

    createAttachmentRow(product: string = '', netWeight: number | null = null, numberOfBoxes: number | null = null): FormGroup {
        return this.fb.group({
            product: [product],
            netWeight: [netWeight],
            numberOfBoxes: [numberOfBoxes]
        });
    }

    addAttachment(product: string = '', netWeight: number | null = null, numberOfBoxes: number | null = null) {
        this.attachments.push(this.createAttachmentRow(product, netWeight, numberOfBoxes));
    }

    addFishFromCatalog(species: FishSpeciesItem) {
        const formatted = formatFishAttachmentName(species);
        const first = this.attachments.length === 1 ? this.attachments.at(0) : null;
        if (first && !String(first.get('product')?.value || '').trim()) {
            first.patchValue({ product: formatted });
        } else {
            this.addAttachment(formatted);
        }
    }

    removeAttachment(index: number) {
        if (this.attachments.length > 1) {
            this.attachments.removeAt(index);
        }
    }

    loadDefaultProducts(): void {
        this.attachments.clear();
        DEFAULT_CH_PRODUCTS.forEach((p) => {
            this.addAttachment(p.product, p.netWeight, p.numberOfBoxes);
        });
    }

    clearProducts(): void {
        this.attachments.clear();
        this.addAttachment('');
    }

    formatProductName(product: string): string {
        if (!product) return '';
        return product.replace(/\(([^)]+)\)/g, '<em>($1)</em>');
    }

    calculateTotalWeight(): number {
        return this.attachments.controls.reduce((sum, ctrl) => {
            const val = parseFloat(ctrl.get('netWeight')?.value) || 0;
            return sum + val;
        }, 0);
    }

    calculateTotalBoxes(): number {
        return this.attachments.controls.reduce((sum, ctrl) => {
            const val = parseInt(ctrl.get('numberOfBoxes')?.value, 10) || 0;
            return sum + val;
        }, 0);
    }

    ngOnInit() {
        this.isCompany = (this.authService.getUserRole() || '').toLowerCase() === 'company';
        if (this.isCompany) {
            this.form.get('signatoryUserId')?.clearValidators();
            this.form.get('signatoryUserId')?.updateValueAndValidity();
        }

        this.userService.getAllUsers().subscribe((users) => {
            this.users = users;
            this.userOptions = users
                .filter((u) => u.roleName && (u.roleName.toLowerCase() === 'user' || u.roleName.toLowerCase() === 'admin'))
                .map((u) => ({ label: u.name, value: u.id }));
        });

        this.route.queryParams.subscribe((params) => {
            if (params['cancelsAndReplacesRef']) this.cancelsAndReplacesRef = params['cancelsAndReplacesRef'];
            if (params['cancelsAndReplacesDate']) this.cancelsAndReplacesDate = params['cancelsAndReplacesDate'];
            this.isEmbedded = params['embedded'] === 'true' || (typeof window !== 'undefined' && window.self !== window.top);
            if (params['adminEdit'] === 'true') {
                this.viewOnly = false;
            } else {
                this.viewOnly = params['viewOnly'] === 'true' || params['viewOnly'] === true;
            }
            if (params['ref']) {
                this.refNumber = params['ref'];
                this.form.patchValue({ refNumber: params['ref'] });
            }
            if (params['requestId']) {
                this.certificateRequestId = Number(params['requestId']);
                this.checkRequestApproval(this.certificateRequestId);
                this.loadSavedCertificateData(this.certificateRequestId);
            }
            if (this.viewOnly) {
                this.form.disable();
            } else {
                this.form.enable();
                if (this.isCompany) {
                    this.form.get('signatoryUserId')?.clearValidators();
                    this.form.get('signatoryUserId')?.updateValueAndValidity();
                }
            }
        });
    }

    private getAttachmentCommodityLabel(): string {
        const isAqua = this.form.get('aquacultured')?.value === true || this.form.get('artificialCulture')?.value === 'yes';
        const isWild = this.form.get('wildCaughtBool')?.value === true || this.form.get('wildCaught')?.value === 'yes';
        if (isAqua && !isWild) return 'AQUACULTURED - SEE THE ATTACHMENT';
        if (isWild && !isAqua) return 'WILD CATCH - SEE THE ATTACHMENT';
        return 'SEE THE ATTACHMENT';
    }

    private adjustFieldsForMode(mode: 'attachment' | 'single' | 'live') {
        if (mode === 'attachment') {
            const curName = String(this.form.get('commodityName')?.value || '').trim();
            const nonEmptyRows = this.attachments.controls.filter((c) => String(c.get('product')?.value || '').trim().length > 0).length;
            if (!curName || nonEmptyRows > 1 || /SEE THE ATTACHMENT/i.test(curName)) {
                this.form.patchValue({
                    commodityName: this.getAttachmentCommodityLabel(),
                    scientificName: 'SEE THE ATTACHMENT'
                });
            }
        }
    }

    private loadSavedCertificateData(requestId: number) {
        this.certificateRequestService.getChCertificateByRequestId(requestId).subscribe({
            next: (data: ChCertificateView) => {
                if (!data) {
                    this.loadVetFormData(requestId);
                    return;
                }

                const mode = (data.certificateType as 'attachment' | 'single' | 'live') || 'attachment';
                this.viewMode = mode;
                if (data.id || data.refNumber || data.consignorName || data.exporterName) {
                    this.isSubmitted = true;
                }

                const certNo = (this.refNumber && this.refNumber !== 'N/A' ? this.refNumber : '') ||
                               (this.route.snapshot.queryParams['ref'] && this.route.snapshot.queryParams['ref'] !== 'N/A' ? this.route.snapshot.queryParams['ref'] : '') ||
                               (data.referenceNumber && data.referenceNumber !== 'N/A' ? data.referenceNumber : '') ||
                               (data.refNumber?.startsWith('HC-') || data.refNumber?.startsWith('*') ? data.refNumber : '') ||
                               (data.refNumber && !['ffff', 'FFFF', 'Draft'].includes(data.refNumber.trim()) ? data.refNumber : '') ||
                               this.refNumber || '';

                const isAquaYes = data.aquacultured === true || data.artificialCulture === 'yes' || (data as any).productTypeAquaculture === true;
                const isWildYes = data.wildCaughtBool === true || data.wildCaught === 'yes' || (data as any).productTypeWildCaught === true;
                const isAquaOnlyNo = data.aquacultured === false && data.wildCaughtBool == null && data.wildCaught == null;
                const isWildOnlyNo = data.wildCaughtBool === false && data.aquacultured == null && data.artificialCulture == null;

                let loadedAqua: boolean | null = null;
                let loadedWild: boolean | null = null;
                if (isAquaYes && !isWildYes) {
                    loadedAqua = true;
                } else if (isWildYes) {
                    loadedWild = true;
                } else if (isAquaOnlyNo) {
                    loadedAqua = false;
                } else if (isWildOnlyNo) {
                    loadedWild = false;
                } else {
                    loadedWild = true;
                }

                this.form.patchValue({
                    viewMode: mode,
                    refNumber: certNo,
                    countryOfExport: data.countryOfExport || 'SRI LANKA',
                    countryOfProduction: data.countryOfProduction || 'SRI LANKA',
                    competentAuthority: data.competentAuthority || 'DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES',
                    departmentOfIssuance: data.departmentOfIssuance || 'DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES',

                    commodityName: data.commodityName || '',
                    scientificName: data.scientificName || '',
                    latinName: data.latinName || '',
                    number: data.number || '',
                    numberOfPackages: data.numberOfPackages || '',
                    netWeight: data.netWeight || '',
                    productionDate: data.productionDate ? new Date(data.productionDate) : new Date(),
                    lotNumber: data.lotNumber || '',

                    originRawMaterialsCountry: data.originRawMaterialsCountry || 'SRI LANKA',
                    processingType: data.processingType || 'CHILLED',
                    productionMode: data.productionMode || 'WHOLE FISH',
                    aquacultured: loadedAqua,
                    wildCaughtBool: loadedWild,
                    productiveWaterArea: data.productiveWaterArea || 'sea_water',
                    aquacultureArea: data.aquacultureArea || '***',
                    catchArea: data.catchArea || 'FAO 57',
                    artificialCulture: loadedAqua === null ? null : loadedAqua ? 'yes' : 'no',
                    wildCaught: loadedWild === null ? null : loadedWild ? 'yes' : 'no',

                    aquacultureFarmApprovedReg: data.aquacultureFarmApprovedReg || '***',
                    fishingVessel: data.fishingVessel || '***',
                    fishingAndFactoryVessel: data.fishingAndFactoryVessel || '***',
                    transportFishingVessel: data.transportFishingVessel || '***',
                    processingPlantNameAddress: data.processingPlantNameAddress || '',
                    processingPlantRegNo: data.processingPlantRegNo || '',
                    coldStorageRawMaterials: data.coldStorageRawMaterials || '***',
                    coldStorageProducts: data.coldStorageProducts || '***',

                    packagingEnterpriseName: data.packagingEnterpriseName || '',
                    packagingEnterpriseAddress: data.packagingEnterpriseAddress || '',
                    packagingEnterpriseRegNumber: data.packagingEnterpriseRegNumber || '',

                    consignorName: data.consignorName || data.exporterName || '',
                    consignorAddress: data.consignorAddress || data.exporterAddress || '',
                    consigneeName: data.consigneeName || data.importerName || '',
                    consigneeAddress: data.consigneeAddress || data.importerAddress || '',
                    placeOfDispatch: data.placeOfDispatch || 'COLOMBO – SRI LANKA',
                    placeOfDestination: data.placeOfDestination || 'SHENZHEN- CHINA',
                    meansOfTransport: data.meansOfTransport || 'AIR FREIGHT',
                    nameOfVessel: data.nameOfVessel || '***',
                    flightNumber: data.flightNumber || '***',
                    otherTransportMeans: data.otherTransportMeans || '***',
                    containerNumber: data.containerNumber || '***',
                    sealNumber: data.sealNumber || '***',
                    dateOfDeparture: data.dateOfDeparture ? new Date(data.dateOfDeparture) : new Date(),
                    portOfDeparture: data.portOfDeparture || 'COLOMBO – SRI LANKA',

                    transportAeroPlane: data.transportAeroPlane ?? true,
                    transportShip: data.transportShip ?? false,
                    transportRailwayWagon: data.transportRailwayWagon ?? false,
                    transportRoadVehicle: data.transportRoadVehicle ?? false,
                    transportOther: data.transportOther ?? false,
                    identificationDocumentReferences: data.identificationDocumentReferences || '***',

                    exporterName: data.exporterName || data.consignorName || '',
                    exporterAddress: data.exporterAddress || data.consignorAddress || '',
                    importerName: data.importerName || data.consigneeName || '',
                    importerAddress: data.importerAddress || data.consigneeAddress || '',

                    placeOfIssue: data.placeOfIssue || 'COLOMBO – SRI LANKA',
                    dateOfIssue: data.dateOfIssue ? new Date(data.dateOfIssue) : new Date(),
                    officialStamp: data.officialStamp || '',
                    signatoryUserId: data.signatoryUserId || null,
                    signatoryName: data.signatoryName || '',
                    qualification: data.qualification || 'QUALITY CONTROL OFFICER (GRADE II)',

                    dateOfAttachment: data.dateOfAttachment ? new Date(data.dateOfAttachment) : new Date(),
                    identificationMarksAttachment: data.identificationMarksAttachment || 'DFAR/FPE/98/62'
                });

                this.updateSafeStampUrl();

                this.attachments.clear();
                if (data.attachments && data.attachments.length > 0) {
                    data.attachments.forEach((att) => {
                        this.addAttachment(att.product || '', att.netWeight, att.numberOfBoxes);
                    });
                } else {
                    this.loadDefaultProducts();
                }

                // If saved numberOfPackages or netWeight was empty or placeholder "SEE THE ATTACHMENT":
                const curPkg = (this.form.get('numberOfPackages')?.value || '').trim();
                const curWt = (this.form.get('netWeight')?.value || '').trim();
                const totalBoxes = this.calculateTotalBoxes();
                const totalWeight = this.calculateTotalWeight();

                if (totalBoxes > 0 && (!curPkg || curPkg.toUpperCase().includes('ATTACHMENT'))) {
                    this.form.patchValue({ numberOfPackages: `${totalBoxes} Boxes` });
                }
                if (totalWeight > 0 && (!curWt || curWt.toUpperCase().includes('ATTACHMENT'))) {
                    this.form.patchValue({ netWeight: `${totalWeight.toFixed(2)} kg` });
                }

                if (this.viewOnly) {
                    this.form.disable();
                }
            },
            error: () => {
                this.loadVetFormData(requestId);
            }
        });
    }

    private loadVetFormData(requestId: number) {
        this.certificateRequestService.getVetFormByRequestId(requestId).subscribe({
            next: (data: VetFormFieldResponse) => {
                if (!data) return;

                const defaultRegNo = data.approvalNo || 'DFAR/FPE/98/62';
                const processingAddress = `${data.processingEstName || ''}\n${data.processingEstAddress || ''}\n${defaultRegNo}`.trim();
                const packagingAddress = `${data.processingEstAddress || data.consignorAddress || ''}\n${data.consignorPostal || ''}\nSRI LANKA`.trim();

                const isShip = data.transportShip ?? false;
                const meansTransport = isShip ? 'SEA FREIGHT' : 'AIR FREIGHT';

                const certNo = (this.refNumber && this.refNumber !== 'N/A' ? this.refNumber : '') ||
                               (this.route.snapshot.queryParams['ref'] && this.route.snapshot.queryParams['ref'] !== 'N/A' ? this.route.snapshot.queryParams['ref'] : '') ||
                               (data.referenceNumber && data.referenceNumber !== 'N/A' ? data.referenceNumber : '') ||
                               (data.healthCertNo?.startsWith('HC-') || data.healthCertNo?.startsWith('*') ? data.healthCertNo : '') ||
                               (data.newHC?.startsWith('HC-') || data.newHC?.startsWith('*') ? data.newHC : '') ||
                               (data.healthCertNo && !['ffff', 'FFFF'].includes(data.healthCertNo.trim()) ? data.healthCertNo : '') ||
                               this.refNumber || '';

                const vetProducts: VetProductFieldResponse[] =
                    Array.isArray(data.products) && data.products.length > 0
                        ? data.products
                        : data.descCommon || data.descScientific
                          ? [
                                {
                                    descCommon: data.descCommon,
                                    descScientific: data.descScientific,
                                    processingType: data.processingType,
                                    processingMode: (data as any).processingMode,
                                    numPackages: data.numPackages,
                                    netWeight: data.netWeight,
                                    packagingType: data.packagingType,
                                    natureAquaculture: data.natureAquaculture ?? data.productTypeAquaculture,
                                    natureWildOrigin: data.natureWildOrigin ?? data.productTypeWildCaught,
                                    treatmentFrozen: data.treatmentFrozen,
                                    treatmentChilled: data.treatmentChilled,
                                    treatmentLive: data.treatmentLive,
                                    treatmentFresh: (data as any).treatmentFresh,
                                    treatmentDry: (data as any).treatmentDry
                                }
                            ]
                          : [];

                const hasAquaProduct = vetProducts.some((p) => !!p.natureAquaculture) || data.productTypeAquaculture === true || data.natureAquaculture === true;
                const hasWildProduct = vetProducts.some((p) => !!p.natureWildOrigin) || data.productTypeWildCaught === true || data.natureWildOrigin === true;
                const isAquaReq = hasAquaProduct && !hasWildProduct;
                const isMixedOrigin = hasAquaProduct && hasWildProduct;

                const resolveTreatment = (p?: VetProductFieldResponse): string => {
                    if (p?.treatmentFrozen) return 'FROZEN';
                    if (p?.treatmentChilled) return 'CHILLED';
                    if (p?.treatmentFresh) return 'FRESH';
                    if (p?.treatmentLive) return 'LIVE';
                    if (p?.treatmentDry) return 'DRY';
                    const pt = String(p?.processingType || data.processingType || '').trim().toUpperCase();
                    if (pt) return pt;
                    if (data.temperatureFrozen) return 'FROZEN';
                    if (data.temperatureChilled) return 'CHILLED';
                    return 'CHILLED';
                };

                const firstProd = vetProducts[0];
                const hasMultipleProducts = vetProducts.length > 1;
                const firstTreatment = resolveTreatment(firstProd);
                const firstMode = String(firstProd?.processingMode || '').trim().toUpperCase();

                let resolvedCommodityName = '';
                let resolvedScientificName = '';

                if (hasMultipleProducts) {
                    resolvedCommodityName = isMixedOrigin
                        ? 'SEE THE ATTACHMENT'
                        : isAquaReq
                          ? 'AQUACULTURED - SEE THE ATTACHMENT'
                          : 'WILD CATCH - SEE THE ATTACHMENT';
                    resolvedScientificName = 'SEE THE ATTACHMENT';
                } else if (firstProd && (firstProd.descCommon || firstProd.descScientific)) {
                    const common = (firstProd.descCommon || '').trim().toUpperCase();
                    const hasTreatInCommon = firstTreatment ? new RegExp(`\\b${firstTreatment}\\b`, 'i').test(common) : false;
                    const base = [firstTreatment && !hasTreatInCommon ? firstTreatment : '', common].filter(Boolean).join(' ').trim();
                    resolvedCommodityName = firstMode && !base.toUpperCase().includes(firstMode) ? `${base} - ${firstMode}` : base;
                    resolvedScientificName = (firstProd.descScientific || '').trim();
                } else {
                    resolvedCommodityName = isAquaReq ? 'AQUACULTURED - SEE THE ATTACHMENT' : 'WILD CATCH - SEE THE ATTACHMENT';
                    resolvedScientificName = 'SEE THE ATTACHMENT';
                }

                this.form.patchValue({
                    refNumber: certNo,
                    countryOfExport: data.countryOrigin || 'SRI LANKA',
                    countryOfProduction: data.countryOrigin || 'SRI LANKA',
                    originRawMaterialsCountry: data.countryOrigin || 'SRI LANKA',
                    competentAuthority: 'DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES',
                    departmentOfIssuance: 'DEPARTMENT OF FISHERIES AND AQUATIC RESOURCES',

                    processingType: firstTreatment,
                    productionMode: firstMode || 'WHOLE FISH',
                    aquacultured: isAquaReq ? true : null,
                    wildCaughtBool: isAquaReq ? null : true,
                    productiveWaterArea: 'sea_water',
                    aquacultureArea: '***',
                    catchArea: data.regionOriginISO || 'FAO 57',
                    artificialCulture: isAquaReq ? 'yes' : null,
                    wildCaught: isAquaReq ? null : 'yes',

                    aquacultureFarmApprovedReg: '***',
                    fishingVessel: '***',
                    fishingAndFactoryVessel: '***',
                    transportFishingVessel: '***',
                    processingPlantNameAddress: processingAddress,
                    processingPlantRegNo: defaultRegNo,
                    coldStorageRawMaterials: '***',
                    coldStorageProducts: '***',

                    packagingEnterpriseName: data.processingEstName || data.consignorName || '',
                    packagingEnterpriseAddress: packagingAddress,
                    packagingEnterpriseRegNumber: defaultRegNo,

                    consignorName: data.consignorName || '',
                    consignorAddress: `${data.consignorAddress || ''}\n${data.consignorPostal || ''}\nSRI LANKA`.trim(),
                    consigneeName: data.consigneeName || '',
                    consigneeAddress: `${data.consigneeAddress || ''}\n${data.consigneePostal || ''}`.trim(),
                    placeOfDispatch: 'COLOMBO – SRI LANKA',
                    placeOfDestination: data.countryDestinationISO ? `${data.countryDestinationISO} - CHINA` : 'SHENZHEN- CHINA',
                    meansOfTransport: meansTransport,
                    nameOfVessel: isShip ? (data.transportId || '***') : '***',
                    flightNumber: !isShip ? (data.transportId || '***') : '***',
                    otherTransportMeans: '***',
                    containerNumber: data.containerId || '***',
                    sealNumber: '***',
                    dateOfDeparture: data.dateOfDeparture ? new Date(data.dateOfDeparture) : new Date(),
                    portOfDeparture: 'COLOMBO – SRI LANKA',

                    transportAeroPlane: data.transportAeroPlane ?? !isShip,
                    transportShip: data.transportShip ?? isShip,
                    transportRailwayWagon: data.transportRailwayWagon ?? false,
                    transportRoadVehicle: data.transportRoadVehicle ?? false,
                    transportOther: data.transportOther ?? false,
                    identificationDocumentReferences: data.transportId || '***',

                    exporterName: data.consignorName || '',
                    exporterAddress: `${data.consignorAddress || ''}\n${data.consignorPostal || ''}\nSRI LANKA`.trim(),
                    importerName: data.consigneeName || '',
                    importerAddress: `${data.consigneeAddress || ''}\n${data.consigneePostal || ''}`.trim(),

                    placeOfIssue: 'COLOMBO – SRI LANKA',
                    dateOfIssue: new Date(),
                    dateOfAttachment: new Date(),
                    identificationMarksAttachment: defaultRegNo,

                    commodityName: resolvedCommodityName,
                    scientificName: resolvedScientificName,
                    latinName: firstProd?.descScientific || 'Scylla serrata',
                    numberOfPackages: firstProd?.numPackages ? `${firstProd.numPackages} Cartons` : (data.numPackages ? `${data.numPackages} Cartons` : ''),
                    netWeight: firstProd?.netWeight ? `${firstProd.netWeight} kg` : (data.netWeight ? `${data.netWeight} kg` : ''),
                    number: `${data.numPackages || ''} Boxes / ${data.netWeight || ''} kg`,
                    lotNumber: data.processingDate || ''
                });

                // Attachments population from company request products
                this.attachments.clear();
                let sumPackages = 0;
                let sumNetWeight = 0;
                let pkgUnit = '';

                if (vetProducts.length > 0) {
                    vetProducts.forEach((p: VetProductFieldResponse) => {
                        const treat = resolveTreatment(p);
                        const common = (p.descCommon || '').trim().toUpperCase();
                        const hasTreat = treat ? new RegExp(`\\b${treat}\\b`, 'i').test(common) : false;
                        const name = [treat && !hasTreat ? treat : '', common].filter(Boolean).join(' ').trim();
                        const sci = p.descScientific ? ` (${p.descScientific.trim()})` : '';
                        const mode = p.processingMode ? ` - ${p.processingMode.trim().toUpperCase()}` : '';
                        const productFormatted = `${name}${sci}${mode}`.trim();
                        const nw = p.netWeight ? parseFloat(p.netWeight) || null : null;
                        const bx = p.numPackages ? parseInt(p.numPackages, 10) || null : null;
                        if (bx) sumPackages += bx;
                        if (nw) sumNetWeight += nw;
                        if (!pkgUnit && p.packagingType) pkgUnit = p.packagingType.trim();
                        this.addAttachment(productFormatted, nw, bx);
                    });
                } else {
                    this.loadDefaultProducts();
                }

                if (!pkgUnit && data.packagingType) pkgUnit = data.packagingType.trim();
                if (!pkgUnit) pkgUnit = 'Boxes';

                const totalPkgs = sumPackages > 0 ? sumPackages : (parseInt(data.numPackages || '0', 10) || 0);
                const totalWt = sumNetWeight > 0 ? sumNetWeight : (parseFloat(data.netWeight || '0') || 0);

                if (totalPkgs > 0) {
                    this.form.patchValue({ numberOfPackages: `${totalPkgs} ${pkgUnit}` });
                }
                if (totalWt > 0) {
                    this.form.patchValue({ netWeight: `${totalWt.toFixed(2)} kg` });
                }
                if (totalPkgs > 0 && totalWt > 0) {
                    this.form.patchValue({ number: `${totalPkgs} ${pkgUnit} / ${totalWt.toFixed(2)} kg` });
                }
            },
            error: () => {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to load initial data' });
            }
        });
    }

    onSignatoryUserChange(event: any) {
        const userId = event.value;
        if (!userId) {
            this.form.patchValue({ signatoryName: '', qualification: '' });
            return;
        }

        const selected = this.users.find((u) => u.id === userId);
        if (selected) {
            this.pendingSignatoryUserId = selected.id;
            this.pendingSignatoryUserEmail = selected.email;
            this.selectedUserQualification = selected.qualification || 'QUALITY CONTROL OFFICER (GRADE II)';
            this.showPasswordDialog = true;
        }
    }

    onSignatoryConfirmed(officerName: string) {
        if (this.pendingSignatoryUserId) {
            this.form.patchValue({
                signatoryUserId: this.pendingSignatoryUserId,
                signatoryName: officerName,
                qualification: this.selectedUserQualification || 'QUALITY CONTROL OFFICER (GRADE II)'
            });
            this.previousSignatoryUserId = this.pendingSignatoryUserId;
        }
        this.showPasswordDialog = false;
        this.pendingSignatoryUserId = null;
        this.messageService.add({ severity: 'success', summary: 'Verified', detail: 'Officer PIN confirmed successfully.' });
    }

    onSignatoryCanceled() {
        this.form.patchValue({ signatoryUserId: this.previousSignatoryUserId });
        this.showPasswordDialog = false;
        this.pendingSignatoryUserId = null;
    }

    onSubmit() {
        if (this.form.invalid) {
            this.messageService.add({ severity: 'error', summary: 'Validation Error', detail: 'Please fill in all required fields.' });
            return;
        }

        this.isSaving = true;
        const v = this.form.getRawValue();

        const payload: CreateChCertificatePayload = {
            certificateRequestId: this.certificateRequestId,
            certificateType: this.viewMode,
            refNumber: v.refNumber || this.refNumber || '',

            countryOfExport: v.countryOfExport,
            countryOfProduction: v.countryOfProduction,
            competentAuthority: v.competentAuthority,
            departmentOfIssuance: v.departmentOfIssuance,

            commodityName: v.commodityName,
            scientificName: v.scientificName,
            latinName: v.latinName,
            number: v.number,
            numberOfPackages: v.numberOfPackages,
            netWeight: v.netWeight,
            productionDate: v.productionDate ? toLocalISOString(v.productionDate) : null,
            lotNumber: v.lotNumber,

            originRawMaterialsCountry: v.originRawMaterialsCountry,
            processingType: v.processingType,
            productionMode: v.productionMode,
            aquacultured: v.aquacultured,
            wildCaughtBool: v.wildCaughtBool,
            productiveWaterArea: v.productiveWaterArea,
            aquacultureArea: v.aquacultureArea,
            catchArea: v.catchArea,
            artificialCulture: v.artificialCulture,
            wildCaught: v.wildCaught,

            aquacultureFarmApprovedReg: v.aquacultureFarmApprovedReg,
            fishingVessel: v.fishingVessel,
            fishingAndFactoryVessel: v.fishingAndFactoryVessel,
            transportFishingVessel: v.transportFishingVessel,
            processingPlantNameAddress: v.processingPlantNameAddress,
            processingPlantRegNo: v.processingPlantRegNo,
            coldStorageRawMaterials: v.coldStorageRawMaterials,
            coldStorageProducts: v.coldStorageProducts,

            packagingEnterpriseName: v.packagingEnterpriseName,
            packagingEnterpriseAddress: v.packagingEnterpriseAddress,
            packagingEnterpriseRegNumber: v.packagingEnterpriseRegNumber,

            consignorName: v.consignorName,
            consignorAddress: v.consignorAddress,
            consigneeName: v.consigneeName,
            consigneeAddress: v.consigneeAddress,
            placeOfDispatch: v.placeOfDispatch,
            placeOfDestination: v.placeOfDestination,
            meansOfTransport: v.meansOfTransport,
            nameOfVessel: v.nameOfVessel,
            flightNumber: v.flightNumber,
            otherTransportMeans: v.otherTransportMeans,
            containerNumber: v.containerNumber,
            sealNumber: v.sealNumber,
            dateOfDeparture: v.dateOfDeparture ? toLocalISOString(v.dateOfDeparture) : null,
            portOfDeparture: v.portOfDeparture,

            transportAeroPlane: v.transportAeroPlane,
            transportShip: v.transportShip,
            transportRailwayWagon: v.transportRailwayWagon,
            transportRoadVehicle: v.transportRoadVehicle,
            transportOther: v.transportOther,
            identificationDocumentReferences: v.identificationDocumentReferences,

            exporterName: v.exporterName,
            exporterAddress: v.exporterAddress,
            importerName: v.importerName,
            importerAddress: v.importerAddress,

            placeOfIssue: v.placeOfIssue,
            dateOfIssue: v.dateOfIssue ? toLocalISOString(v.dateOfIssue) : null,
            officialStamp: v.officialStamp,
            signatoryUserId: v.signatoryUserId,
            signatoryName: v.signatoryName,
            qualification: v.qualification,

            dateOfAttachment: v.dateOfAttachment ? toLocalISOString(v.dateOfAttachment) : null,
            identificationMarksAttachment: v.identificationMarksAttachment,
            attachments: (v.attachments || []).map((a: any) => ({
                product: a.product,
                netWeight: a.netWeight ? parseFloat(a.netWeight) : null,
                numberOfBoxes: a.numberOfBoxes ? parseInt(a.numberOfBoxes, 10) : null
            }))
        };

        this.certificateRequestService.submitChCertificate(payload).subscribe({
            next: () => {
                this.isSaving = false;
                this.isSubmitted = true;
                this.messageService.add({ severity: 'success', summary: 'Saved', detail: 'China Health Certificate saved successfully.' });
            },
            error: () => {
                this.isSaving = false;
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to save certificate.' });
            }
        });
    }

    private checkRequestApproval(requestId: number): void {
        this.certificateRequestService.getRequestById(requestId).subscribe({
            next: (req) => {
                if (req) {
                    if (req.cancelsAndReplacesRef) this.cancelsAndReplacesRef = req.cancelsAndReplacesRef;
                    if (req.cancelsAndReplacesDate) this.cancelsAndReplacesDate = req.cancelsAndReplacesDate;
                }
                if (req) {
                    const st = typeof req.status === 'string' ? req.status.toLowerCase() : (req.status === 1 ? 'confirmed' : 'pending');
                    this.isApproved = (st === 'confirmed' || st === 'approved' || req.status === 1);
                    if (req.referenceNumber) {
                        this.refNumber = req.referenceNumber;
                        this.form.patchValue({ refNumber: req.referenceNumber });
                    }
                }
            },
            error: () => {}
        });
    }

    printCertificate() {
        if (!this.isAdmin) {
            this.messageService.add({
                severity: 'error',
                summary: 'Access Denied',
                detail: 'Only administrators have access to print health certificates.'
            });
            return;
        }

        const ref = this.form.get('refNumber')?.value || this.refNumber || 'Draft';
        let pdfName = '';
        if (this.viewMode === 'attachment') {
            pdfName = `${ref}_China_Fish_And_Fishery_Products_Attachment_Health_Certificate.pdf`;
        } else if (this.viewMode === 'single') {
            pdfName = `${ref}_China_Fish_And_Fishery_Products_Health_Certificate.pdf`;
        } else {
            pdfName = `${ref}_China_Live_Aquatic_Animals_Health_Certificate.pdf`;
        }

        const originalTitle = document.title;
        document.title = pdfName;
        window.print();
        setTimeout(() => {
            document.title = originalTitle;
        }, 1000);
    }

    goBack() {
        this.location.back();
    }

    isPdf(value: string | null | undefined): boolean {
        if (!value) return false;
        return value.startsWith('data:application/pdf') || value.endsWith('.pdf');
    }

    updateSafeStampUrl() {
        const stamp = this.form.get('officialStamp')?.value;
        if (stamp && this.isPdf(stamp)) {
            this.safeStampPdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(stamp);
        } else {
            this.safeStampPdfUrl = null;
        }
    }

    onStampFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            this.processStampFile(input.files[0]);
            input.value = '';
        }
    }

    onStampDrop(event: DragEvent) {
        event.preventDefault();
        this.isDraggingStamp = false;
        if (this.viewOnly) return;
        if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
            this.processStampFile(event.dataTransfer.files[0]);
        }
    }

    onStampDragOver(event: DragEvent) {
        event.preventDefault();
        if (!this.viewOnly) this.isDraggingStamp = true;
    }

    onStampDragLeave(event: DragEvent) {
        event.preventDefault();
        this.isDraggingStamp = false;
    }

    onStampPaste(event: ClipboardEvent) {
        if (this.viewOnly) return;
        const items = event.clipboardData?.items;
        if (items) {
            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1 || items[i].type.indexOf('pdf') !== -1) {
                    const file = items[i].getAsFile();
                    if (file) {
                        this.processStampFile(file);
                        event.preventDefault();
                        break;
                    }
                }
            }
        }
    }

    processStampFile(file: File) {
        const isValid = file.type.startsWith('image/') || file.type === 'application/pdf';
        if (!isValid) {
            this.messageService.add({
                severity: 'error',
                summary: 'Invalid File',
                detail: 'Please upload an image (PNG, JPG, Screenshot) or PDF file.'
            });
            return;
        }

        if (file.size > 15 * 1024 * 1024) {
            this.messageService.add({
                severity: 'error',
                summary: 'File Too Large',
                detail: 'File size should not exceed 15MB.'
            });
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            this.form.patchValue({ officialStamp: result });
            this.updateSafeStampUrl();
            this.messageService.add({
                severity: 'success',
                summary: 'Uploaded Successfully',
                detail: 'Official Stamp uploaded.'
            });
        };
        reader.onerror = () => {
            this.messageService.add({
                severity: 'error',
                summary: 'Read Error',
                detail: 'Failed to read the file.'
            });
        };
        reader.readAsDataURL(file);
    }

    removeStamp(event?: Event) {
        if (event) event.stopPropagation();
        this.form.patchValue({ officialStamp: '' });
        this.safeStampPdfUrl = null;
    }
}
