# Solargik Company Context

## Company Overview

**Solargik** is an innovative solar energy company that specializes in smart solar tracking solutions. Their mission is to unlock the potential of solar energy by solving the industry's biggest challenges in solar tracking.

### Core Products

1. **Solar Trackers**
   - Single-Axis Trackers
   - VersaTrack: Versatile tracking system
   - AgriTrack: Agricultural solar solutions

2. **SOMA Software**
   - In-house SCADA system
   - Real-time monitoring and control
   - Advanced algorithms for tracking optimization
   - Integration with external data sources

### Key Innovations

- **Short Table Design**: 6-24 panel configurations (vs industry standard 60-360)
- **Slope Capability**: Installation on slopes up to 30%
- **Precision Tracking**: More accurate than standard trackers
- **Cost Efficiency**: 20-30% weight and cost reduction
- **Zero Maintenance**: Highly durable, no oiling required

## Technical Architecture

### IoT Edge Devices
- Solar tracker hardware with embedded systems
- Firmware-based control systems
- Network connectivity for remote management
- Real-time sensor data collection

### SOMA SCADA System
- Centralized monitoring and control
- Real-time data processing
- Automated decision making
- Integration with weather data and forecasting

### Deployment Process
IoT edge devices require periodic firmware updates for:
- Performance optimizations
- Security patches
- New feature rollouts
- Bug fixes and stability improvements

## Workshop Context

The workshop focuses on developing a **Deployment Progress UI** system that addresses the need for real-time visibility into firmware deployment operations across Solargik's distributed IoT device network.

### Problem Statement
Currently, there's limited visibility into the progress of firmware deployments to IoT edge devices. Operations teams need real-time insights into:
- Deployment status across multiple devices
- Progress indicators for long-running operations
- Error handling and troubleshooting information
- Step-by-step deployment process tracking

### Solution Scope
Develop a full-stack web application component that provides:
- Real-time deployment progress monitoring
- Visual status indicators and progress bars
- Detailed step-by-step deployment tracking
- Error reporting and recovery mechanisms
- Responsive, modern UI built with React and TypeScript

## Technical Stack Context

### Backend (.NET 9 + ASP.NET Core)
- RESTful API architecture
- Entity Framework Core for data access
- In-memory database for workshop simplicity
- CORS configuration for frontend integration

### Frontend (React + TypeScript + Tailwind)
- Modern React with hooks and functional components
- TypeScript for type safety
- React Query for state management and data fetching
- Tailwind CSS for responsive, utility-first styling
- Real-time updates via polling

### Domain Models
- **Device**: IoT edge device representation
- **Deployment**: Firmware deployment operation
- **DeploymentStep**: Individual steps in deployment process

This context provides the foundation for implementing the deployment progress monitoring system during the workshop.