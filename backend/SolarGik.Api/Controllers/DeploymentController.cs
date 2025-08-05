using Microsoft.AspNetCore.Mvc;
using SolarGik.Core.Interfaces;
using SolarGik.Core.Models;
using SolarGik.Core.Enums;

namespace SolarGik.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeploymentController : ControllerBase
{
    private readonly IDeploymentService _deploymentService;

    public DeploymentController(IDeploymentService deploymentService)
    {
        _deploymentService = deploymentService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Deployment>>> GetDeployments()
    {
        var deployments = await _deploymentService.GetAllDeploymentsAsync();
        return Ok(deployments);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Deployment>> GetDeployment(int id)
    {
        var deployment = await _deploymentService.GetDeploymentByIdAsync(id);
        if (deployment == null)
        {
            return NotFound();
        }
        return Ok(deployment);
    }

    [HttpGet("device/{deviceId}")]
    public async Task<ActionResult<IEnumerable<Deployment>>> GetDeploymentsByDevice(int deviceId)
    {
        var deployments = await _deploymentService.GetDeploymentsByDeviceIdAsync(deviceId);
        return Ok(deployments);
    }

    [HttpPost]
    public async Task<ActionResult<Deployment>> CreateDeployment(Deployment deployment)
    {
        var createdDeployment = await _deploymentService.CreateDeploymentAsync(deployment);
        return CreatedAtAction(nameof(GetDeployment), new { id = createdDeployment.Id }, createdDeployment);
    }

    [HttpPatch("{id}/progress")]
    public async Task<ActionResult<Deployment>> UpdateProgress(int id, [FromBody] int progressPercentage)
    {
        try
        {
            var deployment = await _deploymentService.UpdateDeploymentProgressAsync(id, progressPercentage);
            return Ok(deployment);
        }
        catch (ArgumentException ex)
        {
            return NotFound(ex.Message);
        }
    }

    [HttpPatch("{id}/status")]
    public async Task<ActionResult<Deployment>> UpdateStatus(int id, [FromBody] UpdateStatusRequest request)
    {
        try
        {
            var deployment = await _deploymentService.UpdateDeploymentStatusAsync(id, request.Status, request.ErrorMessage);
            return Ok(deployment);
        }
        catch (ArgumentException ex)
        {
            return NotFound(ex.Message);
        }
    }
}

public class UpdateStatusRequest
{
    public DeploymentStatus Status { get; set; }
    public string? ErrorMessage { get; set; }
}