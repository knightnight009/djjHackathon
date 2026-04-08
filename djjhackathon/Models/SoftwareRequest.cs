using System.ComponentModel.DataAnnotations;

namespace SoftwareRequestPortal.Models;

public class SoftwareRequest
{
    public int Id { get; set; }

    // Department/Program Area
    [Required]
    public required string Department { get; set; }

    // Submitted By
    [Required]
    public required string SubmittedBy { get; set; }

    public DateTime SubmittedDate { get; set; } = DateTime.Now;

    // Request Type
    [Required]
    public required string RequestType { get; set; } // New Software Acquisition, New Deployment / Pilot, Upgrade / Major Update, Other

    // Request Priority
    [Required]
    public required string RequestPriority { get; set; } // Routine, Urgent

    // 1. Requester
    [Required]
    public required string RequesterName { get; set; }

    [Required]
    public required string ProgramArea { get; set; }

    [Required]
    public required string PhoneEmail { get; set; }

    [Required]
    public required string BusinessJustification { get; set; }

    // 2. Software / Application Details
    public string? VendorProvider { get; set; }

    public string? ProductNameEdition { get; set; }

    public string? VersionBuild { get; set; }

    public string? DeploymentModel { get; set; } // Cloud/SaaS, On-Premises, Hybrid, Mobile App Only

    public string? HostingLocation { get; set; }

    public int? EstimatedUsersInitial { get; set; }

    public int? EstimatedUsersOngoing { get; set; }

    public string? PrimaryUseCase { get; set; }

    public bool HandlesCJI { get; set; }

    public string? CJIDescription { get; set; }

    public string? CJIType { get; set; }

    public string? CJIHandling { get; set; }

    // 3. Data Sensitivity & Risk Indicators
    public bool InvolvesPII { get; set; }

    public string? PIISpecify { get; set; }

    public bool MobileRemoteAccess { get; set; }

    public string? MobileDevices { get; set; }

    public bool IntegrationsPlanned { get; set; }

    public string? IntegrationsList { get; set; }

    // 4. Vendor Compliance Documentation
    public string? SecurityWhitepaperURL { get; set; }

    public string? EncryptionDetails { get; set; }

    public string? ComplianceAttestations { get; set; }

    public string? AuditLogCapabilities { get; set; }

    public bool EKMOrCustomerKeys { get; set; }

    public string? SignedAgreements { get; set; }

    // Status and workflow
    public string Status { get; set; } = "Draft";

    public string? RequestId { get; set; }

    public string? Route { get; set; }

    public string? ComplianceResult { get; set; }

    public decimal? EstimatedCost { get; set; }

    public string? FulfillmentTicket { get; set; }

    public string? AssignedApprover { get; set; }

    public string? AISummary { get; set; }

    public string? RecommendedAction { get; set; }

    public string? DecisionReasons { get; set; }

    public string? WorkflowSteps { get; set; }

    public DateTime? DueDate { get; set; }
}