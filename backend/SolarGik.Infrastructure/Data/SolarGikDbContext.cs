using Microsoft.EntityFrameworkCore;
using SolarGik.Core.Models;

namespace SolarGik.Infrastructure.Data;

public class SolarGikDbContext : DbContext
{
    public SolarGikDbContext(DbContextOptions<SolarGikDbContext> options) : base(options)
    {
    }

    public DbSet<Device> Devices { get; set; }
    public DbSet<Deployment> Deployments { get; set; }
    public DbSet<DeploymentStep> DeploymentSteps { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Device configuration
        modelBuilder.Entity<Device>(entity =>
        {
            entity.HasKey(d => d.Id);
            entity.Property(d => d.Name).IsRequired().HasMaxLength(100);
            entity.Property(d => d.SerialNumber).IsRequired().HasMaxLength(50);
            entity.Property(d => d.IpAddress).HasMaxLength(15);
            entity.Property(d => d.CurrentFirmwareVersion).HasMaxLength(20);
        });

        // Deployment configuration
        modelBuilder.Entity<Deployment>(entity =>
        {
            entity.HasKey(d => d.Id);
            entity.Property(d => d.FirmwareVersion).IsRequired().HasMaxLength(20);
            entity.Property(d => d.Description).HasMaxLength(500);
            entity.Property(d => d.ErrorMessage).HasMaxLength(1000);
            
            entity.HasOne(d => d.Device)
                  .WithMany(dev => dev.Deployments)
                  .HasForeignKey(d => d.DeviceId);
        });

        // DeploymentStep configuration
        modelBuilder.Entity<DeploymentStep>(entity =>
        {
            entity.HasKey(ds => ds.Id);
            entity.Property(ds => ds.Name).IsRequired().HasMaxLength(100);
            entity.Property(ds => ds.Description).HasMaxLength(500);
            entity.Property(ds => ds.ErrorMessage).HasMaxLength(1000);
            
            entity.HasOne(ds => ds.Deployment)
                  .WithMany(d => d.Steps)
                  .HasForeignKey(ds => ds.DeploymentId);
        });

        base.OnModelCreating(modelBuilder);
    }
}