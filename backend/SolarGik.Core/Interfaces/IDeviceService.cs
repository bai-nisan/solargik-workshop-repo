using SolarGik.Core.Models;

namespace SolarGik.Core.Interfaces;

public interface IDeviceService
{
    Task<IEnumerable<Device>> GetAllDevicesAsync();
    Task<Device?> GetDeviceByIdAsync(int id);
    Task<Device> CreateDeviceAsync(Device device);
    Task<Device> UpdateDeviceAsync(Device device);
    Task<bool> DeleteDeviceAsync(int id);
}