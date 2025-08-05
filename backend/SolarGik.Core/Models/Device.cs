using System.Text.Json.Serialization;

namespace SolarGik.Core.Models;

public class Device
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string SerialNumber { get; set; } = string.Empty;
    public string IpAddress { get; set; } = string.Empty;
    public string CurrentFirmwareVersion { get; set; } = string.Empty;
    public bool IsOnline { get; set; }
    public DateTime LastSeenAt { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    // Navigation properties
    [JsonIgnore] // Prevent circular reference when serializing deployments
    public ICollection<Deployment> Deployments { get; set; } = new List<Deployment>();
}