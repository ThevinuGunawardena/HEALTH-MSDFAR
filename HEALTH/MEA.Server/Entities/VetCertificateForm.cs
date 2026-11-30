namespace MEA.Server.Entities
{
    public class VetCertificateForm
    {
        public int Id { get; set; }

        public int? CertificateRequestId { get; set; }

        public string CompanyUserId { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public string? OldHC { get; set; }
        public string? NewHC { get; set; }
        public string? LandingSite { get; set; }
        public string? BoatRegistration { get; set; }
        public string? BoatNumber { get; set; }
        public string? SupplierNameAddress { get; set; }
        public DateTime? ArrivalAtFactory { get; set; }
        public DateTime? ProcessingDate { get; set; }

        public string? FarmLocation { get; set; }
        public string? FarmOwnerName { get; set; }
        public string? FarmOwnerAddress { get; set; }
        public DateTime? HarvestDate { get; set; }
        public DateTime? ArrivalTimeProduct { get; set; }
        public string? ProcessingDates { get; set; }
        public string? AquaSupplier { get; set; }

        public string? CountryOrigin { get; set; }
        public DateTime? ArrivalConsignment { get; set; }
        public string? HealthCertNo { get; set; }
        public bool? ProductTypeAquaculture { get; set; }
        public bool? ProductTypeWildCaught { get; set; }
        public byte[]? UploadedCertificateFile { get; set; }

        public string? ConsignorName { get; set; }
        public string? ConsignorAddress { get; set; }
        public string? ConsignorPostal { get; set; }
        public string? ConsignorTel { get; set; }

        public string? ConsigneeName { get; set; }
        public string? ConsigneeAddress { get; set; }
        public string? ConsigneePostal { get; set; }
        public string? ConsigneeTel { get; set; }

        public string? CountryOriginISO { get; set; }
        public string? RegionOriginISO { get; set; }
        public string? CountryDestinationISO { get; set; }

        public string? ProcessingEstName { get; set; }
        public string? ProcessingEstAddress { get; set; }
        public string? ApprovalNo { get; set; }
        public string? PlaceOfLoading { get; set; }
        public DateTime? DateOfDeparture { get; set; }

        public bool? TransportAeroPlane { get; set; }
        public bool? TransportShip { get; set; }
        public bool? TransportRailwayWagon { get; set; }
        public bool? TransportRoadVehicle { get; set; }
        public bool? TransportOther { get; set; }
        public string? TransportId { get; set; }
        public string? DocReferences { get; set; }
        public string? EntryBIP { get; set; }

        public string? DescCommon { get; set; }
        public string? DescScientific { get; set; }
        public string? ProcessingType { get; set; }
        public string? HsCode { get; set; }
        public bool? TemperatureAmbient { get; set; }
        public bool? TemperatureChilled { get; set; }
        public bool? TemperatureFrozen { get; set; }
        public string? Quantity { get; set; }
        public string? NumPackages { get; set; }
        public string? PackagingType { get; set; }
        public string? ContainerId { get; set; }
        public bool? ForHumanConsumption { get; set; }
        public string? ForImportEU { get; set; }
        public bool? NatureAquaculture { get; set; }
        public bool? NatureWildOrigin { get; set; }
        public bool? TreatmentChilled { get; set; }
        public bool? TreatmentFrozen { get; set; }
        public bool? TreatmentLive { get; set; }
        public string? NetWeight { get; set; }

        public byte[]? PaymentSlipFile { get; set; }
        public DateTime? SignatureDate { get; set; }
        public DateTime? SignatureTime { get; set; }
        public string? Signature { get; set; }
        public string? SignatoryName { get; set; }
        public string? Designation { get; set; }

        public bool? Attestation61_1 { get; set; } = true;
        public bool? Attestation61_2 { get; set; } = true;
        public bool? Attestation61_3 { get; set; } = true;
        public bool? Attestation61_4 { get; set; } = true;
        public bool? Attestation61_5 { get; set; } = true;
        public bool? Attestation61_6 { get; set; } = true;
        public bool? Attestation62_1 { get; set; } = true;
        public bool? Attestation62_2 { get; set; } = true;
        public bool? Attestation62_3 { get; set; } = true;
        public bool? Attestation62_4 { get; set; } = true;

        // New fields from updated EU / Non-EU HC Application Form
        public string? OperationLicenseValidity { get; set; }
        public string? ExporterLicenseValidity { get; set; }
        public DateTime? HcReferenceDate { get; set; }

        // Wild caught column II
        public string? LandingSite2 { get; set; }
        public string? BoatRegistration2 { get; set; }
        public string? BoatNumber2 { get; set; }
        public string? SupplierNameAddress2 { get; set; }
        public DateTime? ArrivalAtFactory2 { get; set; }
        public DateTime? ProcessingDate2 { get; set; }

        // 2.3.1 Operator responsible for the consignment
        public string? OperatorName { get; set; }
        public string? OperatorAddress { get; set; }
        public string? OperatorPostal { get; set; }
        public string? OperatorTel { get; set; }

        // 2.3.2 Place of Destination
        public string? PlaceOfDestinationName { get; set; }
        public string? PlaceOfDestinationAddress { get; set; }
        public string? PlaceOfDestinationPostal { get; set; }
        public string? PlaceOfDestinationTel { get; set; }

        // 2.4 - 2.6 Country & Region Names
        public string? CountryOriginName { get; set; }
        public string? RegionOriginName { get; set; }
        public string? CountryDestinationName { get; set; }

        // 3.2 - 3.8 Transport & Documentary References
        public string? SealNumber { get; set; }
        public string? AwbNo { get; set; }
        public string? BillOfLadingNo { get; set; }
        public string? InvoiceNo { get; set; }
        public string? CatchCertificateNo { get; set; }
        public string? IccatNo { get; set; }
        public string? GoodsCertifiedAs { get; set; }
        public string? FinalConsumer { get; set; }

        public CertificateRequest? CertificateRequest { get; set; }

        public ICollection<VetCertificateProduct> Products { get; set; } = new List<VetCertificateProduct>();
        public ICollection<VetCertificateAttachment> Attachments { get; set; } = new List<VetCertificateAttachment>();
    }
}

