using SolarGik.Core.Models;
using SolarGik.Core.Enums;

namespace SolarGik.Core.Interfaces;

public interface IDeploymentService
{
    Task<IEnumerable<Deployment>> GetAllDeploymentsAsync();
    Task<Deployment?> GetDeploymentByIdAsync(int id);
    Task<IEnumerable<Deployment>> GetDeploymentsByDeviceIdAsync(int deviceId);
    Task<Deployment> CreateDeploymentAsync(Deployment deployment);
    Task<Deployment> UpdateDeploymentProgressAsync(int id, int progressPercentage);
    Task<Deployment> UpdateDeploymentStatusAsync(int id, DeploymentStatus status, string? errorMessage = null);
}