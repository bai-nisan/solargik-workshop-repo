using Microsoft.EntityFrameworkCore;
using SolarGik.Core.Interfaces;
using SolarGik.Core.Models;
using SolarGik.Infrastructure.Data;

namespace SolarGik.Infrastructure.Services;

public class DeviceService : IDeviceService
{
    private readonly SolarGikDbContext _context;

    public DeviceService(SolarGikDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Device>> GetAllDevicesAsync()
    {
        return await _context.Devices
            .Include(d => d.Deployments)
            .OrderBy(d => d.Name)
            .ToListAsync();
    }

    public async Task<Device?> GetDeviceByIdAsync(int id)
    {
        return await _context.Devices
            .Include(d => d.Deployments)
            .FirstOrDefaultAsync(d => d.Id == id);
    }

    public async Task<Device> CreateDeviceAsync(Device device)
    {
        device.CreatedAt = DateTime.UtcNow;
        device.UpdatedAt = DateTime.UtcNow;
        
        _context.Devices.Add(device);
        await _context.SaveChangesAsync();
        
        return device;
    }

    public async Task<Device> UpdateDeviceAsync(Device device)
    {
        var existingDevice = await _context.Devices.FindAsync(device.Id);
        if (existingDevice == null)
        {
            throw new ArgumentException($"Device with ID {device.Id} not found.");
        }

        existingDevice.Name = device.Name;
        existingDevice.SerialNumber = device.SerialNumber;
        existingDevice.IpAddress = device.IpAddress;
        existingDevice.CurrentFirmwareVersion = device.CurrentFirmwareVersion;
        existingDevice.IsOnline = device.IsOnline;
        existingDevice.LastSeenAt = device.LastSeenAt;
        existingDevice.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return existingDevice;
    }

    public async Task<bool> DeleteDeviceAsync(int id)
    {
        var device = await _context.Devices.FindAsync(id);
        if (device == null)
        {
            return false;
        }

        _context.Devices.Remove(device);
        await _context.SaveChangesAsync();
        return true;
    }
}