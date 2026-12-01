import { ReplacementBannerComponent } from '@/shared/components/replacement-banner/replacement-banner.component';
import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { DatePicker } from 'primeng/datepicker';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CheckboxModule } from 'primeng/checkbox';
import { RadioButton } from 'primeng/radiobutton';
import { Select } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '@/pages/service/auth.service';
import { CertificateRequestService, UsaCertificateView } from 'src/app/pages/service/certificate-request.service';
import { UserService, User } from '@/pages/service/user.service';
import { ConfirmPasswordDialogComponent } from '@/shared/components/confirm-password-dialog/confirm-password-dialog.component';
import { toLocalISOString } from '@/shared/utils/date-utils';
import { CertificateQrComponent } from '@/shared/components/certificate-qr/certificate-qr.component';
import { FishSpeciesPickerComponent } from '@/shared/components/fish-species-picker/fish-species-picker.component';
import { FishProductInputComponent } from '@/shared/components/fish-product-input/fish-product-input.component';
import { FishSpeciesItem, formatFishAttachmentName } from '@/shared/fish-species-catalog';

@Component({
    selector: 'app-usa-certificate',
    standalone: true,
    imports: [CommonModule,
        ReactiveFormsModule,
        InputTextModule,
        TextareaModule,
        ButtonModule,
        DatePicker,
        ToastModule,
        CheckboxModule,
        RadioButton,
        Select,
        TooltipModule,
        ConfirmPasswordDialogComponent,
        CertificateQrComponent, ReplacementBannerComponent, FishSpeciesPickerComponent, FishProductInputComponent],
    providers: [MessageService],
    templateUrl: './usa-certificate.component.html',
    styleUrls: ['./usa-certificate.component.css', '../certificate-print.css']
})
export class UsaCertificateComponent implements OnInit {
    cancelsAndReplacesRef: string | null = null;
    cancelsAndReplacesDate: string | Date | null = null;
    form: FormGroup;
    certificateRequestId: number | null = null;
    isApproved = false;
    viewOnly = false;
    isEmbedded = false;
    refNumber: string = '';
    viewMode: 'letter' | 'live' | 'generic' | 'attachment' = 'letter';

    isCompany = false;

    get isAdmin(): boolean {
        return (this.authService.getUserRole() || '').toLowerCase() === 'admin';
    }
    userOptions: { label: string; value: string }[] = [];
    users: User[] = [];
    selectedUserQualification: string | null = null;
    showPasswordDialog = false;
    pendingSignatoryUserId: string | null = null;
    pendingSignatoryUserEmail = '';
    previousSignatoryUserId: string | null = null;
    qrCodeUrl: string | null = null;
    isSubmitted = false;

    isDraggingSignature = false;
    isDraggingStamp = false;
    safeSignaturePdfUrl: SafeResourceUrl | null = null;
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
        private messageService: MessageService,
        private certificateService: CertificateRequestService,
        private userService: UserService,
        private location: Location,
        private authService: AuthService,
        private sanitizer: DomSanitizer
    ) {
        this.form = this.fb.group({
            viewMode: ['letter'],
            myRef: [''],
            yourRef: [''],
            date: [new Date(), Validators.required],
            certificateNumber: [''],
            competentAuthority: ['DEPARTMENT OF FISHERIES & AQUATIC RESOURCES'],
            certifyingBody: ['DEPARTMENT OF FISHERIES & AQUATIC RESOURCES'],
            consignorName: ['', Validators.required],
            consignorAddress: ['', Validators.required],
            consigneeName: ['', Validators.required],
            consigneeAddress: ['', Validators.required],
            countryOfOrigin: ['SRI LANKA'],
            countryOfOriginISO: ['LK'],
            countryOfDestination: ['UNITED STATES OF AMERICA'],
            countryOfDestinationISO: ['US'],
            placeOfLoading: ['SRI LANKA'],
            transportAeroPlane: [false],
            transportShip: [false],
            transportRailway: [false],
            transportRoad: [false],
            transportOther: [false],
            despatchFrom: ['COLOMBO – SRI LANKA'],
            despatchTo: ['UNITED STATES OF AMERICA'],
            despatchByShip: ['BY AIR FREIGHT'],
            itemName: ['SEE THE ATTACHMENT - WILD CAUGHT'],
            subTitle: ['Fish and Fishery Products'],
            liveSampleType: ['live Crabs'],
            hasProcessingPlant: [true],
            showDateOfProcessing: [false],
            dateOfProcessing: [''],
            countryOfOriginText: ['COUNTRY OF ORIGIN SRI LANKA'],
            numberOfPackages: [''],
            netWeight: [''],
            processingPlantName: [''],
            processingPlantAddress: [''],
            competentAuthorityRegNo: [''],
            pointsOfEntry: [''],
            conditionsOfStorage: [''],
            totalQuantity: [''],
            sealNumber: [''],
            totalNumberOfPackages: [''],
            approvalNumberOfEstablishments: [''],
            descriptionOfCommodity: [''],
            signatoryName: [''],
            designation: ['QUALITY CONTROL OFFICER (GRADE II)', Validators.required],
            qualification: [''],
            companyRegistrationNo: [''],
            officialStamp: [''],
            officialSignature: [''],
            certificateType: ['letter'],
            signatoryUserId: [null, Validators.required],
            productsAttachment: this.fb.array([])
        });
    }

    setLivePreset(type: 'crabs' | 'lobsters' | 'oysters' | 'fish') {
        if (type === 'crabs') {
            this.form.patchValue({
                liveSampleType: 'live Crabs',
                subTitle: 'Fish and Fishery Products',
                itemName: 'WILD CAUGHT- LIVE MUD CRAB (Scylla serrata)',
                dateOfProcessing: '20th May 2026',
                hasProcessingPlant: true,
                showDateOfProcessing: true,
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT'
            });
        } else if (type === 'lobsters') {
            this.form.patchValue({
                liveSampleType: 'live lobsters',
                subTitle: 'Fishery Product',
                itemName: 'WILD CAUGHT- LIVE LOBSTER (Panulirus homarus)',
                dateOfProcessing: '',
                hasProcessingPlant: true,
                showDateOfProcessing: false,
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT'
            });
        } else if (type === 'oysters') {
            this.form.patchValue({
                liveSampleType: 'live Oysters',
                subTitle: 'Fish and Fishery Products',
                itemName: 'WILD CAUGHT SEA FOOD – OYSTER (Ostreidae)\nCOUNTRY OF ORIGIN SRI LANKA',
                dateOfProcessing: '',
                hasProcessingPlant: false,
                showDateOfProcessing: false,
                processingPlantName: '',
                processingPlantAddress: '',
                competentAuthorityRegNo: '',
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT'
            });
        } else if (type === 'fish') {
            this.form.patchValue({
                liveSampleType: 'live fish',
                subTitle: 'Fish and Fishery Products',
                itemName: 'WILD CAUGHT- LIVE FISH',
                dateOfProcessing: '',
                hasProcessingPlant: true,
                showDateOfProcessing: false,
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT'
            });
        }
    }

    setLetterPreset(type: 'attachment' | 'processed') {
        if (type === 'attachment') {
            this.form.patchValue({
                subTitle: 'Fish and Fishery Products',
                itemName: 'SEE THE ATTACHMENT - WILD CAUGHT',
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT',
                hasProcessingPlant: true
            });
        } else {
            this.form.patchValue({
                subTitle: 'Fish and Fishery Products',
                itemName: 'CHILLED YELLOWFIN TUNA G&G',
                despatchFrom: 'COLOMBO – SRI LANKA',
                despatchTo: 'UNITED STATES OF AMERICA',
                despatchByShip: 'BY AIR FREIGHT',
                hasProcessingPlant: true
            });
        }
    }

    get productsAttachment(): FormArray {
        return this.form.get('productsAttachment') as FormArray;
    }

    createProductAttachmentGroup(): FormGroup {
        return this.fb.group({
            product: [''],
            lotIdentifier: [''],
            typeOfPackaging: [''],
            numberOfKgs: [''],
            numberOfBoxes: [null]
        });
    }

    addProductAttachment() {
        this.productsAttachment.push(this.createProductAttachmentGroup());
    }

    addFishFromCatalog(species: FishSpeciesItem) {
        const formatted = formatFishAttachmentName(species);
        const first = this.productsAttachment.length === 1 ? this.productsAttachment.at(0) : null;
        if (first && !String(first.get('product')?.value || '').trim()) {
            first.patchValue({ product: formatted });
        } else {
            const grp = this.createProductAttachmentGroup();
            grp.patchValue({ product: formatted });
            this.productsAttachment.push(grp);
        }
    }

    removeProductAttachment(index: number) {
        this.productsAttachment.removeAt(index);
    }

    getTotalAttachmentKgs(): number {
        return this.productsAttachment.controls.reduce((sum, ctrl) => {
            const val = parseFloat(ctrl.get('numberOfKgs')?.value) || 0;
            return sum + val;
        }, 0);
    }

    getTotalAttachmentBoxes(): number {
        return this.productsAttachment.controls.reduce((sum, ctrl) => {
            const val = parseInt(ctrl.get('numberOfBoxes')?.value, 10) || 0;
            return sum + val;
        }, 0);
    }

    onViewModeChange(mode: 'letter' | 'live' | 'generic' | 'attachment') {
        this.viewMode = mode;
        this.form.get('viewMode')?.setValue(mode);
        this.form.get('certificateType')?.setValue(mode);
        if (mode === 'attachment' && this.productsAttachment.length === 0) {
            this.addProductAttachment();
        }
    }

    ngOnInit() {
        this.isCompany = (this.authService.getUserRole() || '').toLowerCase() === 'company';
        if (this.isCompany) {
            this.form.get('signatoryUserId')?.clearValidators();
            this.form.get('signatoryUserId')?.updateValueAndValidity();
        }

        this.form.get('viewMode')?.valueChanges.subscribe((mode: any) => {
            if (mode) {
                this.viewMode = mode;
                this.form.get('certificateType')?.setValue(mode, { emitEvent: false });
                if (mode === 'attachment' && this.productsAttachment.length === 0) {
                    this.addProductAttachment();
                }
            }
        });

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
                this.form.patchValue({
                    myRef: params['ref'],
                    certificateNumber: params['ref']
                });
            }
            if (params['requestId']) {
                this.certificateRequestId = +params['requestId'];
                this.checkRequestApproval(this.certificateRequestId);
                this.loadSavedCertificateData(this.certificateRequestId);
            }
            if (this.viewOnly) {
                this.form.disable();
                this.isSubmitted = true;
            } else {
                this.form.enable();
                if (this.isCompany) {
                    this.form.get('signatoryUserId')?.clearValidators();
                    this.form.get('signatoryUserId')?.updateValueAndValidity();
                }
            }
        });
    }

    private checkRequestApproval(requestId: number): void {
        this.certificateService.getRequestById(requestId).subscribe({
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
                        this.form.patchValue({
                            myRef: req.referenceNumber,
                            certificateNumber: req.referenceNumber
                        });
                    }
                }
            },
            error: () => {}
        });
    }

    setSelectedUserQualification(userId: string) {
        const user = this.users.find((u) => u.id === userId);
        if (user) {
            this.selectedUserQualification = user.qualification || null;
            this.form.patchValue({
                signatoryName: user.name,
                qualification: user.qualification || ''
            });
        }
    }

    onSignatoryChange(userId: string) {
        if (!userId) {
            this.selectedUserQualification = null;
            this.form.patchValue({ signatoryName: '', qualification: '' });
            return;
        }

        const selectedUser = this.users.find((u) => u.id === userId);
        this.pendingSignatoryUserId = userId;
        this.pendingSignatoryUserEmail = selectedUser?.email || '';
        this.showPasswordDialog = true;
    }

    onSignatoryConfirmed(userId: string) {
        this.showPasswordDialog = false;
        const targetUserId = userId || this.pendingSignatoryUserId;
        if (targetUserId) {
            this.form.patchValue({ signatoryUserId: targetUserId });
            this.setSelectedUserQualification(targetUserId);
            this.previousSignatoryUserId = targetUserId;
            this.messageService.add({
                severity: 'success',
                summary: 'Signatory Verified',
                detail: 'Signatory PIN successfully verified.'
            });
        }
        this.pendingSignatoryUserId = null;
        this.pendingSignatoryUserEmail = '';
    }

    onSignatoryCanceled() {
        this.showPasswordDialog = false;
        this.form.patchValue({ signatoryUserId: this.previousSignatoryUserId });
        if (this.previousSignatoryUserId) {
            this.setSelectedUserQualification(this.previousSignatoryUserId);
        } else {
            this.selectedUserQualification = null;
            this.form.patchValue({ signatoryName: '', qualification: '' });
        }
        this.messageService.add({
            severity: 'warn',
            summary: 'Verification Cancelled',
            detail: 'Signatory PIN was not entered.'
        });
        this.pendingSignatoryUserId = null;
        this.pendingSignatoryUserEmail = '';
    }

    loadSavedCertificateData(requestId: number) {
        this.certificateService.getUsaCertificateByRequestId(requestId).subscribe((cert: any) => {
            if (cert) {
                this.isSubmitted = true;
                if (cert.certificateType === 'generic' || cert.certificateType === 'attachment' || cert.certificateType === 'letter' || cert.certificateType === 'live') {
                    this.viewMode = cert.certificateType as any;
                } else if (cert.conditionsOfStorage || cert.totalQuantity || cert.sealNumber || cert.totalNumberOfPackages || cert.approvalNumberOfEstablishments || cert.descriptionOfCommodity) {
                    this.viewMode = 'generic';
                } else if (cert.myRef || cert.yourRef) {
                    this.viewMode = 'live';
                } else {
                    this.viewMode = 'letter';
                }

                const dummyValues = ['Draft', 'ffff', 'FFFF', 'TC 4471', 'TC 4791', 'SX 2008', 'BR 8812', 'ID 8813', 'TB 9530', 'TC 4359', 'TC 4035', 'SX 1691', 'TC 4361', 'TA 6894', 'TA 9637', 'SY 7511', 'TB 5820'];
                const cleanMyRef = (cert.myRef && !dummyValues.includes(cert.myRef.trim())) ? cert.myRef : '';
                const cleanCertNo = (cert.certificateNumber && !dummyValues.includes(cert.certificateNumber.trim())) ? cert.certificateNumber : '';
                const finalCertNo = this.refNumber || cert.referenceNumber || cleanMyRef || cleanCertNo || '';
                if (finalCertNo && !this.refNumber) {
                    this.refNumber = finalCertNo;
                }

                this.form.patchValue({
                    viewMode: this.viewMode,
                    certificateType: this.viewMode,
                    myRef: finalCertNo,
                    yourRef: cert.yourRef || '',
                    date: cert.date ? new Date(cert.date) : new Date(),
                    certificateNumber: finalCertNo,
                    competentAuthority: cert.competentAuthority || 'DEPARTMENT OF FISHERIES & AQUATIC RESOURCES',
                    certifyingBody: cert.certifyingBody || 'DEPARTMENT OF FISHERIES & AQUATIC RESOURCES',
                    consignorName: cert.consignorName || '',
                    consignorAddress: cert.consignorAddress || '',
                    consigneeName: cert.consigneeName || '',
                    consigneeAddress: cert.consigneeAddress || '',
                    countryOfOrigin: cert.countryOfOrigin || 'SRI LANKA',
                    countryOfOriginISO: cert.countryOfOriginISO || 'LK',
                    countryOfDestination: cert.countryOfDestination || 'UNITED STATES OF AMERICA',
                    countryOfDestinationISO: cert.countryOfDestinationISO || 'US',
                    placeOfLoading: cert.placeOfLoading || 'SRI LANKA',
                    transportAeroPlane: cert.transportAeroPlane || false,
                    transportShip: cert.transportShip || false,
                    transportRailway: cert.transportRailway || false,
                    transportRoad: cert.transportRoad || false,
                    transportOther: cert.transportOther || false,
                    despatchFrom: cert.despatchFrom || 'COLOMBO, SRI LANKA',
                    despatchTo: cert.despatchTo || 'NEW YORK, USA',
                    despatchByShip: cert.despatchByShip || 'BY AIR FREIGHT',
                    itemName: cert.itemName || '',
                    numberOfPackages: cert.numberOfPackages || '',
                    netWeight: cert.netWeight || '',
                    processingPlantName: cert.processingPlantName || '',
                    processingPlantAddress: cert.processingPlantAddress || '',
                    competentAuthorityRegNo: cert.competentAuthorityRegNo || '',
                    pointsOfEntry: cert.pointsOfEntry || '',
                    conditionsOfStorage: cert.conditionsOfStorage || '',
                    totalQuantity: cert.totalQuantity || '',
                    sealNumber: cert.sealNumber || '',
                    totalNumberOfPackages: cert.totalNumberOfPackages || '',
                    approvalNumberOfEstablishments: cert.approvalNumberOfEstablishments || '',
                    descriptionOfCommodity: cert.descriptionOfCommodity || '',
                    signatoryName: cert.signatoryName || '',
                    designation: cert.designation || 'QUALITY CONTROL OFFICER (GRADE II)',
                    qualification: cert.qualification || '',
                    companyRegistrationNo: cert.companyRegistrationNo || '',
                    officialStamp: cert.officialStamp || '',
                    officialSignature: cert.officialSignature || '',
                    signatoryUserId: cert.signatoryUserId || null
                });

                this.updateSafeStampUrl();
                this.updateSafeSignatureUrl();

                if (cert.signatoryUserId) {
                    this.previousSignatoryUserId = cert.signatoryUserId;
                    this.setSelectedUserQualification(cert.signatoryUserId);
                }

                this.isSubmitted = true;

                if (cert.productsAttachment && cert.productsAttachment.length > 0) {
                    this.productsAttachment.clear();
                    cert.productsAttachment.forEach((p: any) => {
                        this.productsAttachment.push(
                            this.fb.group({
                                product: [p.product || ''],
                                lotIdentifier: [p.lotIdentifier || ''],
                                typeOfPackaging: [p.typeOfPackaging || ''],
                                numberOfKgs: [p.numberOfKgs || ''],
                                numberOfBoxes: [p.numberOfBoxes || null]
                            })
                        );
                    });
                }
            } else {
                // Try load from VetForm (Company submitted form data)
                this.certificateService.getVetFormByRequestId(requestId).subscribe((vetForm: any) => {
                    if (vetForm) {
                        const dummyValues = ['Draft', 'ffff', 'FFFF', 'TC 4471', 'TC 4791', 'SX 2008', 'BR 8812', 'ID 8813', 'TB 9530', 'TC 4359', 'TC 4035', 'SX 1691', 'TC 4361', 'TA 6894', 'TA 9637', 'SY 7511', 'TB 5820'];
                        const rawNo = vetForm.healthCertNo || vetForm.newHC || '';
                        const cleanCertNo = (rawNo && !dummyValues.includes(rawNo.trim())) ? rawNo : '';
                        const finalCertNo = this.refNumber || vetForm.referenceNumber || cleanCertNo || '';
                        if (finalCertNo && !this.refNumber) {
                            this.refNumber = finalCertNo;
                        }

                        const consignorName = vetForm.consignorName || '';
                        const consignorAddress = [vetForm.consignorAddress, vetForm.consignorPostal, vetForm.consignorTel].filter(Boolean).join(', ') || vetForm.consignorAddress || '';
                        const consigneeName = vetForm.consigneeName || '';
                        const consigneeAddress = [vetForm.consigneeAddress, vetForm.consigneePostal, vetForm.consigneeTel].filter(Boolean).join(', ') || vetForm.consigneeAddress || '';
                        const plantName = vetForm.processingEstName || vetForm.processingPlantName || '';
                        const plantAddress = vetForm.processingEstAddress || vetForm.processingPlantAddress || '';
                        const regNo = vetForm.approvalNo || vetForm.competentAuthorityRegNo || '';
                        const placeOfLoading = vetForm.placeOfLoading || 'SRI LANKA';
                        const totalQty = vetForm.quantity ? `${vetForm.quantity} kg` : (vetForm.totalQuantity ? `${vetForm.totalQuantity}` : '');
                        const numPkgs = vetForm.numPackages ? `${vetForm.numPackages}` : (vetForm.totalNumberOfPackages ? `${vetForm.totalNumberOfPackages}` : '');
                        const commodity = vetForm.descCommon ? (vetForm.descScientific ? `${vetForm.descCommon} (${vetForm.descScientific})` : vetForm.descCommon) : (vetForm.descriptionOfCommodity || '');
                        const storage = vetForm.temperature ? vetForm.temperature.toUpperCase() : (vetForm.temperatureFrozen ? 'FROZEN (-18°C)' : vetForm.temperatureChilled ? 'CHILLED (0-4°C)' : vetForm.temperatureAmbient ? 'AMBIENT' : (vetForm.conditionsOfStorage || ''));
                        const isAir = !vetForm.transportShip;
                        const isShip = !!vetForm.transportShip;

                        this.form.patchValue({
                            myRef: finalCertNo,
                            certificateNumber: finalCertNo,
                            consignorName: consignorName,
                            consignorAddress: consignorAddress,
                            consigneeName: consigneeName,
                            consigneeAddress: consigneeAddress,
                            processingPlantName: plantName,
                            processingPlantAddress: plantAddress,
                            competentAuthorityRegNo: regNo,
                            approvalNumberOfEstablishments: regNo,
                            placeOfLoading: placeOfLoading,
                            despatchFrom: placeOfLoading,
                            despatchTo: 'NEW YORK, USA',
                            totalQuantity: totalQty,
                            totalNumberOfPackages: numPkgs,
                            numberOfPackages: numPkgs,
                            netWeight: totalQty,
                            conditionsOfStorage: storage,
                            descriptionOfCommodity: commodity,
                            itemName: commodity,
                            pointsOfEntry: vetForm.entryBIP || '',
                            sealNumber: vetForm.containerId || '',
                            transportAeroPlane: isAir,
                            transportShip: isShip,
                            despatchByShip: isAir ? 'BY AIR FREIGHT' : 'BY SEA FREIGHT'
                        });

                        if (vetForm.products && vetForm.products.length > 0) {
                            this.productsAttachment.clear();
                            vetForm.products.forEach((p: any) => {
                                const prodName = p.descCommon ? (p.descScientific ? `${p.descCommon} (${p.descScientific})` : p.descCommon) : (p.product || '');
                                this.productsAttachment.push(
                                    this.fb.group({
                                        product: [prodName],
                                        lotIdentifier: [p.containerId || p.lotIdentifier || ''],
                                        typeOfPackaging: [p.packagingType || p.typeOfPackaging || ''],
                                        numberOfKgs: [p.netWeight || p.quantity || p.numberOfKgs || ''],
                                        numberOfBoxes: [p.numPackages || p.numberOfBoxes || null]
                                    })
                                );
                            });
                        }
                    }
                });
            }
        });
    }

    onSubmit() {
        if (!this.isCompany && !this.form.get('signatoryUserId')?.value) {
            this.messageService.add({
                severity: 'error',
                summary: 'Signatory Required',
                detail: 'Please select and verify authorized signatory.'
            });
            return;
        }

        if (this.isCompany) {
            this.form.get('signatoryUserId')?.clearValidators();
            this.form.get('signatoryUserId')?.updateValueAndValidity();
        }

        if (this.form.invalid) {
            this.form.markAllAsTouched();
            this.messageService.add({
                severity: 'error',
                summary: 'Validation Error',
                detail: 'Please fill in all required fields.'
            });
            return;
        }

        const raw = this.form.getRawValue();
        const payload = {
            certificateRequestId: this.certificateRequestId,
            myRef: raw.myRef,
            yourRef: raw.yourRef,
            date: raw.date ? toLocalISOString(raw.date) : null,
            certificateNumber: raw.certificateNumber || raw.myRef,
            competentAuthority: raw.competentAuthority,
            certifyingBody: raw.certifyingBody,
            consignorName: raw.consignorName,
            consignorAddress: raw.consignorAddress,
            consigneeName: raw.consigneeName,
            consigneeAddress: raw.consigneeAddress,
            countryOfOrigin: raw.countryOfOrigin,
            countryOfOriginISO: raw.countryOfOriginISO,
            countryOfDestination: raw.countryOfDestination,
            countryOfDestinationISO: raw.countryOfDestinationISO,
            placeOfLoading: raw.placeOfLoading,
            transportAeroPlane: !!raw.transportAeroPlane,
            transportShip: !!raw.transportShip,
            transportRailway: !!raw.transportRailway,
            transportRoad: !!raw.transportRoad,
            transportOther: !!raw.transportOther,
            despatchFrom: raw.despatchFrom,
            despatchTo: raw.despatchTo,
            despatchByShip: raw.despatchByShip,
            itemName: raw.itemName,
            numberOfPackages: raw.numberOfPackages,
            netWeight: raw.netWeight,
            processingPlantName: raw.processingPlantName,
            processingPlantAddress: raw.processingPlantAddress,
            competentAuthorityRegNo: raw.competentAuthorityRegNo,
            pointsOfEntry: raw.pointsOfEntry,
            conditionsOfStorage: raw.conditionsOfStorage,
            totalQuantity: raw.totalQuantity,
            sealNumber: raw.sealNumber,
            totalNumberOfPackages: raw.totalNumberOfPackages,
            approvalNumberOfEstablishments: raw.approvalNumberOfEstablishments,
            descriptionOfCommodity: raw.descriptionOfCommodity,
            signatoryUserId: raw.signatoryUserId,
            signatoryName: raw.signatoryName,
            designation: raw.designation,
            qualification: raw.qualification,
            companyRegistrationNo: raw.companyRegistrationNo,
            officialStamp: raw.officialStamp,
            officialSignature: raw.officialSignature,
            certificateType: this.viewMode,
            productsAttachment: this.viewMode === 'attachment' ? raw.productsAttachment : []
        };

        this.certificateService.submitUsaCertificate(payload).subscribe({
            next: () => {
                this.isSubmitted = true;
                this.messageService.add({
                    severity: 'success',
                    summary: 'Success',
                    detail: 'USA Health Certificate submitted successfully.'
                });
                if (!this.isEmbedded) {
                    setTimeout(() => {
                        this.goBack();
                    }, 1200);
                }
            },
            error: (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err?.error?.message || 'Failed to submit USA Health Certificate.'
                });
            }
        });
    }

    isCertificateSubmitted(): boolean {
        return !!(this.isSubmitted || this.viewOnly || this.certificateRequestId || (this.form.get('myRef')?.value && this.form.get('consignorName')?.value));
    }

    print() {
        if (!this.isAdmin) {
            this.messageService.add({
                severity: 'error',
                summary: 'Access Denied',
                detail: 'Only administrators have access to print health certificates.'
            });
            return;
        }
        const ref = this.form.get('myRef')?.value || this.form.get('certificateNumber')?.value || 'USA_Health_Certificate';
        const originalTitle = document.title;
        document.title = `${ref}_USA_Health_Certificate.pdf`;
        window.print();
        setTimeout(() => {
            document.title = originalTitle;
        }, 1000);
    }

    goBack() {
        const userRole = (this.authService.getUserRole() || '').toLowerCase();
        const targetUrl = userRole === 'admin' ? '/uikit/admin/certificate-requests' : '/uikit/company-request';
        if (typeof window !== 'undefined' && window.self !== window.top && window.top) {
            window.top.location.href = targetUrl;
        } else {
            this.router.navigate([targetUrl]);
        }
    }

    isPdf(dataUrl?: string | null): boolean {
        if (!dataUrl) return false;
        return dataUrl.startsWith('data:application/pdf') || dataUrl.toLowerCase().endsWith('.pdf');
    }

    updateSafeStampUrl() {
        const stamp = this.form.get('officialStamp')?.value;
        if (stamp && this.isPdf(stamp)) {
            this.safeStampPdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(stamp);
        } else {
            this.safeStampPdfUrl = null;
        }
    }

    updateSafeSignatureUrl() {
        const sig = this.form.get('officialSignature')?.value;
        if (sig && this.isPdf(sig)) {
            this.safeSignaturePdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(sig);
        } else {
            this.safeSignaturePdfUrl = null;
        }
    }

    onStampFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            this.processFile(input.files[0], 'stamp');
            input.value = '';
        }
    }

    onSignatureFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            this.processFile(input.files[0], 'signature');
            input.value = '';
        }
    }

    onStampDrop(event: DragEvent) {
        event.preventDefault();
        this.isDraggingStamp = false;
        if (this.viewOnly) return;
        if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
            this.processFile(event.dataTransfer.files[0], 'stamp');
        }
    }

    onSignatureDrop(event: DragEvent) {
        event.preventDefault();
        this.isDraggingSignature = false;
        if (this.viewOnly) return;
        if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
            this.processFile(event.dataTransfer.files[0], 'signature');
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

    onSignatureDragOver(event: DragEvent) {
        event.preventDefault();
        if (!this.viewOnly) this.isDraggingSignature = true;
    }

    onSignatureDragLeave(event: DragEvent) {
        event.preventDefault();
        this.isDraggingSignature = false;
    }

    onStampPaste(event: ClipboardEvent) {
        if (this.viewOnly) return;
        const items = event.clipboardData?.items;
        if (items) {
            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1 || items[i].type.indexOf('pdf') !== -1) {
                    const file = items[i].getAsFile();
                    if (file) {
                        this.processFile(file, 'stamp');
                        event.preventDefault();
                        break;
                    }
                }
            }
        }
    }

    onSignaturePaste(event: ClipboardEvent) {
        if (this.viewOnly) return;
        const items = event.clipboardData?.items;
        if (items) {
            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf('image') !== -1 || items[i].type.indexOf('pdf') !== -1) {
                    const file = items[i].getAsFile();
                    if (file) {
                        this.processFile(file, 'signature');
                        event.preventDefault();
                        break;
                    }
                }
            }
        }
    }

    processFile(file: File, target: 'stamp' | 'signature') {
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
            if (target === 'stamp') {
                this.form.patchValue({ officialStamp: result });
                this.updateSafeStampUrl();
            } else {
                this.form.patchValue({ officialSignature: result });
                this.updateSafeSignatureUrl();
            }
            this.messageService.add({
                severity: 'success',
                summary: 'Uploaded Successfully',
                detail: `${target === 'stamp' ? 'Official Stamp' : 'Official Signature'} uploaded.`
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

    removeSignature(event?: Event) {
        if (event) event.stopPropagation();
        this.form.patchValue({ officialSignature: '' });
        this.safeSignaturePdfUrl = null;
    }
}
