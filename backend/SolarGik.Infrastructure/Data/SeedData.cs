using SolarGik.Core.Models;
using SolarGik.Core.Enums;

namespace SolarGik.Infrastructure.Data;

public static class SeedData
{
    public static async Task Initialize(SolarGikDbContext context)
    {
        if (context.Devices.Any())
        {
            return; // DB has been seeded
        }

        // Create sample devices
        var devices = new List<Device>
        {
            new Device
            {
                Name = "Solar Tracker ST-001",
                SerialNumber = "ST001-2024-001",
                IpAddress = "192.168.1.101",
                CurrentFirmwareVersion = "v1.2.3",
                IsOnline = true,
                LastSeenAt = DateTime.UtcNow.AddMinutes(-5),
                CreatedAt = DateTime.UtcNow.AddDays(-30),
                UpdatedAt = DateTime.UtcNow.AddMinutes(-5)
            },
            new Device
            {
                Name = "Solar Tracker ST-002",
                SerialNumber = "ST002-2024-002",
                IpAddress = "192.168.1.102",
                CurrentFirmwareVersion = "v1.2.1",
                IsOnline = false,
                LastSeenAt = DateTime.UtcNow.AddHours(-2),
                CreatedAt = DateTime.UtcNow.AddDays(-25),
                UpdatedAt = DateTime.UtcNow.AddHours(-2)
            },
            new Device
            {
                Name = "Solar Tracker ST-003",
                SerialNumber = "ST003-2024-003",
                IpAddress = "192.168.1.103",
                CurrentFirmwareVersion = "v1.2.3",
                IsOnline = true,
                LastSeenAt = DateTime.UtcNow.AddMinutes(-1),
                CreatedAt = DateTime.UtcNow.AddDays(-20),
                UpdatedAt = DateTime.UtcNow.AddMinutes(-1)
            }
        };

        context.Devices.AddRange(devices);
        await context.SaveChangesAsync();

        // Create sample deployments
        var deployments = new List<Deployment>
        {
            new Deployment
            {
                DeviceId = devices[0].Id,
                FirmwareVersion = "v1.2.4",
                Description = "Security update and performance improvements",
                Status = DeploymentStatus.InProgress,
                ProgressPercentage = 65,
                StartedAt = DateTime.UtcNow.AddMinutes(-10),
                CreatedAt = DateTime.UtcNow.AddMinutes(-15),
                UpdatedAt = DateTime.UtcNow.AddMinutes(-1)
            },
            new Deployment
            {
                DeviceId = devices[1].Id,
                FirmwareVersion = "v1.2.4",
                Description = "Security update and performance improvements",
                Status = DeploymentStatus.Pending,
                ProgressPercentage = 0,
                StartedAt = DateTime.UtcNow.AddMinutes(5),
                CreatedAt = DateTime.UtcNow.AddMinutes(-5),
                UpdatedAt = DateTime.UtcNow.AddMinutes(-5)
            },
            new Deployment
            {
                DeviceId = devices[2].Id,
                FirmwareVersion = "v1.2.3",
                Description = "Routine firmware update",
                Status = DeploymentStatus.Completed,
                ProgressPercentage = 100,
                StartedAt = DateTime.UtcNow.AddHours(-1),
                CompletedAt = DateTime.UtcNow.AddMinutes(-30),
                CreatedAt = DateTime.UtcNow.AddHours(-2),
                UpdatedAt = DateTime.UtcNow.AddMinutes(-30)
            }
        };

        context.Deployments.AddRange(deployments);
        await context.SaveChangesAsync();

        // Create deployment steps for the in-progress deployment
        var deploymentSteps = new List<DeploymentStep>
        {
            new DeploymentStep
            {
                DeploymentId = deployments[0].Id,
                Name = "Download Firmware",
                Description = "Downloading firmware file from server",
                Status = DeploymentStepStatus.Completed,
                Order = 1,
                StartedAt = DateTime.UtcNow.AddMinutes(-10),
                CompletedAt = DateTime.UtcNow.AddMinutes(-8)
            },
            new DeploymentStep
            {
                DeploymentId = deployments[0].Id,
                Name = "Verify Firmware",
                Description = "Verifying firmware checksum and signature",
                Status = DeploymentStepStatus.Completed,
                Order = 2,
                StartedAt = DateTime.UtcNow.AddMinutes(-8),
                CompletedAt = DateTime.UtcNow.AddMinutes(-6)
            },
            new DeploymentStep
            {
                DeploymentId = deployments[0].Id,
                Name = "Install Firmware",
                Description = "Installing firmware to device memory",
                Status = DeploymentStepStatus.InProgress,
                Order = 3,
                StartedAt = DateTime.UtcNow.AddMinutes(-6)
            },
            new DeploymentStep
            {
                DeploymentId = deployments[0].Id,
                Name = "Restart Device",
                Description = "Restarting device with new firmware",
                Status = DeploymentStepStatus.Pending,
                Order = 4
            },
            new DeploymentStep
            {
                DeploymentId = deployments[0].Id,
                Name = "Verify Installation",
                Description = "Verifying successful firmware installation",
                Status = DeploymentStepStatus.Pending,
                Order = 5
            }
        };

        context.DeploymentSteps.AddRange(deploymentSteps);
        await context.SaveChangesAsync();
    }
}