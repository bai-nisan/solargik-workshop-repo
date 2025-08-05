using Microsoft.EntityFrameworkCore;
using SolarGik.Core.Interfaces;
using SolarGik.Core.Models;
using SolarGik.Core.Enums;
using SolarGik.Infrastructure.Data;

namespace SolarGik.Infrastructure.Services;

public class DeploymentService : IDeploymentService
{
    private readonly SolarGikDbContext _context;

    public DeploymentService(SolarGikDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Deployment>> GetAllDeploymentsAsync()
    {
        return await _context.Deployments
            .Include(d => d.Device)
            .Include(d => d.Steps)
            .OrderByDescending(d => d.CreatedAt)
            .ToListAsync();
    }

    public async Task<Deployment?> GetDeploymentByIdAsync(int id)
    {
        return await _context.Deployments
            .Include(d => d.Device)
            .Include(d => d.Steps.OrderBy(s => s.Order))
            .FirstOrDefaultAsync(d => d.Id == id);
    }

    public async Task<IEnumerable<Deployment>> GetDeploymentsByDeviceIdAsync(int deviceId)
    {
        return await _context.Deployments
            .Include(d => d.Device)
            .Include(d => d.Steps)
            .Where(d => d.DeviceId == deviceId)
            .OrderByDescending(d => d.CreatedAt)
            .ToListAsync();
    }

    public async Task<Deployment> CreateDeploymentAsync(Deployment deployment)
    {
        deployment.CreatedAt = DateTime.UtcNow;
        deployment.UpdatedAt = DateTime.UtcNow;
        
        _context.Deployments.Add(deployment);
        await _context.SaveChangesAsync();
        
        return await GetDeploymentByIdAsync(deployment.Id) ?? deployment;
    }

    public async Task<Deployment> UpdateDeploymentProgressAsync(int id, int progressPercentage)
    {
        var deployment = await _context.Deployments.FindAsync(id);
        if (deployment == null)
        {
            throw new ArgumentException($"Deployment with ID {id} not found.");
        }

        deployment.ProgressPercentage = Math.Clamp(progressPercentage, 0, 100);
        deployment.UpdatedAt = DateTime.UtcNow;

        if (progressPercentage >= 100 && deployment.Status == DeploymentStatus.InProgress)
        {
            deployment.Status = DeploymentStatus.Completed;
            deployment.CompletedAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
        return await GetDeploymentByIdAsync(id) ?? deployment;
    }

    public async Task<Deployment> UpdateDeploymentStatusAsync(int id, DeploymentStatus status, string? errorMessage = null)
    {
        var deployment = await _context.Deployments.FindAsync(id);
        if (deployment == null)
        {
            throw new ArgumentException($"Deployment with ID {id} not found.");
        }

        deployment.Status = status;
        deployment.ErrorMessage = errorMessage;
        deployment.UpdatedAt = DateTime.UtcNow;

        if (status == DeploymentStatus.Completed || status == DeploymentStatus.Failed)
        {
            deployment.CompletedAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
        return await GetDeploymentByIdAsync(id) ?? deployment;
    }
}