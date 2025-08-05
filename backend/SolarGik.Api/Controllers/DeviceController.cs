using Microsoft.AspNetCore.Mvc;
using SolarGik.Core.Interfaces;
using SolarGik.Core.Models;

namespace SolarGik.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeviceController : ControllerBase
{
    private readonly IDeviceService _deviceService;

    public DeviceController(IDeviceService deviceService)
    {
        _deviceService = deviceService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Device>>> GetDevices()
    {
        var devices = await _deviceService.GetAllDevicesAsync();
        return Ok(devices);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Device>> GetDevice(int id)
    {
        var device = await _deviceService.GetDeviceByIdAsync(id);
        if (device == null)
        {
            return NotFound();
        }
        return Ok(device);
    }

    [HttpPost]
    public async Task<ActionResult<Device>> CreateDevice(Device device)
    {
        var createdDevice = await _deviceService.CreateDeviceAsync(device);
        return CreatedAtAction(nameof(GetDevice), new { id = createdDevice.Id }, createdDevice);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Device>> UpdateDevice(int id, Device device)
    {
        if (id != device.Id)
        {
            return BadRequest();
        }

        try
        {
            var updatedDevice = await _deviceService.UpdateDeviceAsync(device);
            return Ok(updatedDevice);
        }
        catch (ArgumentException ex)
        {
            return NotFound(ex.Message);
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDevice(int id)
    {
        var deleted = await _deviceService.DeleteDeviceAsync(id);
        if (!deleted)
        {
            return NotFound();
        }
        return NoContent();
    }
}