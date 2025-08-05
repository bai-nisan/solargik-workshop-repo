# Solargik Workshop - IoT Deployment Progress UI

## Overview
This repository contains a complete, full-stack application for monitoring IoT device firmware deployments. You'll be enhancing the deployment progress UI using AI-powered development techniques in a systematic 4-hour workshop.

**Tech Stack:**
- **Backend:** .NET 9 + ASP.NET Core + Entity Framework Core
- **Frontend:** React + TypeScript + Vite + Tailwind CSS + React Query
- **Database:** In-Memory (for workshop simplicity)

## Quick Start

### Prerequisites
- **.NET 9 SDK** - [Download here](https://dotnet.microsoft.com/download/dotnet/9.0)
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **Your favorite IDE** (VS Code, Visual Studio, or Cursor recommended)

### Automated Setup (Recommended)
```bash
# Mac/Linux
./setup.sh

# Windows
setup.bat
```

### Manual Setup
```bash
# Backend
cd backend
dotnet restore && dotnet build
cd SolarGik.Api && dotnet run

# Frontend (new terminal)
cd frontend
npm install && npm run dev
```

### Verify Setup
- ✅ **Backend:** `http://localhost:5001` (API docs: `/swagger`)
- ✅ **Frontend:** `http://localhost:5173` 
- ✅ **Data:** You should see deployment dashboard with sample data

## Project Structure

```
solargik-workshop-repo/
├── README.md                   # This comprehensive guide
├── setup.sh / setup.bat        # Automated setup scripts
├── .gitignore                  # Git configuration
│
├── backend/                    # .NET 9 API
│   ├── SolarGik.Api/          # Web API project + Controllers
│   ├── SolarGik.Core/         # Domain models + Interfaces
│   ├── SolarGik.Infrastructure/ # Data access + Services
│   └── SolarGik.sln           # Solution file
│
├── frontend/                   # React TypeScript app
│   ├── src/
│   │   ├── components/        # DeploymentProgress, DeploymentList
│   │   ├── hooks/            # React Query hooks (useDeployments, useDevices)
│   │   ├── pages/            # Deployments page
│   │   ├── services/         # API integration
│   │   ├── types/            # TypeScript interfaces
│   │   ├── App.tsx           # Main app
│   │   └── index.css         # Tailwind styles
│   ├── package.json          # Dependencies
│   └── vite.config.ts        # Vite configuration
│
└── reference/                  # Documentation
    ├── solargik-context.md    # Company background
    ├── tech-stack-setup.md    # Detailed setup guide
    └── deployment-progress-examples.md # UI patterns
```

## What You'll Build

### Current Features ✅
- **Basic deployment progress UI** with status indicators
- **Real-time updates** via API polling (every 5 seconds)
- **Step-by-step tracking** of deployment phases
- **Error handling** and progress bars
- **Sample data** with 3 solar tracker devices

### Workshop Enhancements 🎯
- **Improved Real-time Updates** - Better polling or WebSocket integration
- **Enhanced Visual Design** - More intuitive progress visualization and animations
- **Advanced Error Handling** - Comprehensive error states and recovery mechanisms
- **Mobile Optimization** - Responsive design improvements
- **Performance Optimizations** - Efficient data fetching and rendering

## Workshop Overview

**Duration:** 4 hours | **Method:** AI-powered development with systematic approach

### Workshop Phases
1. **Architecture Analysis (60 min)** - Explore existing codebase using AI tools
2. **Component Selection (45 min)** - Choose specific UI enhancement to implement
3. **Technical Planning (60 min)** - Design comprehensive implementation plan
4. **Implementation (75 min)** - Build enhancements using AI-assisted development
5. **Methodology Review (40 min)** - Review workflow and plan future application

### Learning Objectives
- **Technical Skills:** Full-stack React + .NET development with modern patterns
- **AI Development:** Systematic approach using Cursor and AI assistance
- **Methodology:** Break complex tasks into manageable, plannable phases
- **Real-world Application:** Production-ready code for Solargik's needs

## Sample Data & API Endpoints

### Included Sample Data
- **3 Solar Tracker devices** (different online states)
- **Multiple deployments** (Pending, In Progress, Completed, Failed)
- **Deployment steps** with detailed progress tracking

### Key API Endpoints
```bash
# Deployments
GET    /api/deployment              # List all deployments
GET    /api/deployment/{id}         # Get specific deployment
GET    /api/deployment/device/{id}  # Get deployments for device
PATCH  /api/deployment/{id}/progress # Update progress
PATCH  /api/deployment/{id}/status   # Update status

# Devices  
GET    /api/device                  # List all devices
GET    /api/device/{id}             # Get specific device
```

## Workshop Preparation

### Before the Workshop
1. **Run setup script** and verify both backend/frontend work
2. **Explore the codebase** - familiarize yourself with structure
3. **Review reference materials** in `reference/` directory
4. **Test the current UI** - understand what you'll be enhancing

### Success Metrics
By the end, you'll be able to:
- [ ] Analyze codebases systematically using AI assistance
- [ ] Design technical implementations with comprehensive planning
- [ ] Build full-stack features efficiently with AI tools
- [ ] Apply the methodology independently to new development tasks

## Troubleshooting

### Common Issues

**CORS Errors:**
- Ensure backend runs on `http://localhost:5001`
- Frontend should be on `http://localhost:5173`
- Check browser console for specific errors

**Port Conflicts:**
- Backend: Change port in `Properties/launchSettings.json`
- Frontend: Change port in `vite.config.ts`

**Build Errors:**
- Verify: `dotnet --version` (need .NET 9) and `node --version` (need 18+)
- Try deleting `node_modules` and run `npm install` again
- For .NET: `dotnet clean` then `dotnet restore`

**No Data Showing:**
- Check browser network tab for API failures
- Verify backend accessible: `http://localhost:5001/api/deployment`
- Check browser console for JavaScript errors

## Documentation & Support

- 📚 **Detailed setup guide:** `reference/tech-stack-setup.md`
- 🏢 **Company context:** `reference/solargik-context.md`
- 🎨 **UI patterns & examples:** `reference/deployment-progress-examples.md`

## Ready for the Workshop!

Once both backend and frontend are running and you can see the deployment dashboard with sample data, you're ready to begin. We'll enhance this system step-by-step using AI-powered development techniques.

**Let's build something amazing together!** 🚀

---

### Workshop Approach: AI-Powered Development
This workshop teaches a systematic methodology:
1. **Analyze** existing architecture using AI tools
2. **Design** enhancements with comprehensive planning  
3. **Implement** systematically using AI-assisted development
4. **Test and iterate** with real-time feedback

Perfect for learning modern full-stack development while building production-ready enhancements for Solargik's IoT deployment monitoring system.****