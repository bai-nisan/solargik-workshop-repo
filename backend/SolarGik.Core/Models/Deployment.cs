using SolarGik.Core.Enums;
using System.Text.Json.Serialization;

namespace SolarGik.Core.Models;

public class Deployment
{
    public int Id { get; set; }
    public int DeviceId { get; set; }
    public string FirmwareVersion { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DeploymentStatus Status { get; set; }
    public int ProgressPercentage { get; set; }
    public string? ErrorMessage { get; set; }
    public DateTime StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    public Device Device { get; set; } = null!;
    public ICollection<DeploymentStep> Steps { get; set; } = new List<DeploymentStep>();
}

public class DeploymentStep
{
    public int Id { get; set; }
    public int DeploymentId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DeploymentStepStatus Status { get; set; }
    public int Order { get; set; }
    public string? ErrorMessage { get; set; }
    public DateTime? StartedAt { get; set; }
    public DateTime? CompletedAt { get; set; }

    // Navigation properties
    [JsonIgnore] // Prevent circular reference when serializing deployment steps
    public Deployment Deployment { get; set; } = null!;
}