# Solargik Workshop - Development Environment Setup

## Prerequisites

### Required Software
- **.NET 9 SDK** - [Download](https://dotnet.microsoft.com/download/dotnet/9.0)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **VS Code or Visual Studio** - IDE for development
- **Cursor** - AI-powered IDE for the workshop

### Optional but Recommended
- **Git** - Version control
- **Postman** - API testing
- **Docker** - Container runtime (optional)

## Backend Setup (.NET 9)

### 1. Navigate to Backend Directory
```bash
cd codebase/backend
```

### 2. Restore Dependencies
```bash
dotnet restore
```

### 3. Build Solution
```bash
dotnet build
```

### 4. Run the API
```bash
cd SolarGik.Api
dotnet run
```

The API will be available at `http://localhost:5000` with Swagger UI at `http://localhost:5000/swagger`

### Sample API Endpoints
- `GET /api/deployment` - List all deployments
- `GET /api/deployment/{id}` - Get deployment by ID
- `GET /api/device` - List all devices
- `PATCH /api/deployment/{id}/progress` - Update deployment progress

## Frontend Setup (React + TypeScript)

### 1. Navigate to Frontend Directory
```bash
cd codebase/frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Workshop Codebase Structure

```
codebase/
├── backend/                    # .NET 9 API
│   ├── SolarGik.Api/          # Web API project
│   ├── SolarGik.Core/         # Domain models and interfaces
│   └── SolarGik.Infrastructure/ # Data access and services
└── frontend/                  # React TypeScript app
    ├── src/
    │   ├── components/        # React components
    │   ├── hooks/            # React Query hooks
    │   ├── pages/            # Page components
    │   ├── services/         # API services
    │   └── types/            # TypeScript interfaces
    └── package.json
```

## Key Technologies

### Backend Stack
- **ASP.NET Core 8** - Web framework
- **Entity Framework Core** - ORM with InMemory database
- **Swagger/OpenAPI** - API documentation
- **FluentValidation** - Input validation

### Frontend Stack
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Query v3** - Data fetching and state management
- **React Router** - Client-side routing
- **Axios** - HTTP client

## Sample Data

The application includes seed data with:
- 3 sample IoT devices (Solar Trackers)
- Multiple deployments in various states (Pending, In Progress, Completed)
- Deployment steps showing detailed progress

## Common Issues and Solutions

### CORS Issues
If you encounter CORS errors, ensure the backend is configured to allow requests from `http://localhost:5173` (the frontend URL).

### Port Conflicts
- Backend default: `http://localhost:5000`
- Frontend default: `http://localhost:5173`

Change ports in:
- Backend: `launchSettings.json` or `Program.cs`
- Frontend: `vite.config.ts`

### Database Issues
The workshop uses Entity Framework InMemory database, so data resets on each restart. This is intentional for workshop simplicity.

## Workshop Goals

By the end of the workshop, you'll have:
1. A working deployment progress monitoring system
2. Real-time updates using React Query
3. Responsive UI with Tailwind CSS
4. Integration between .NET API and React frontend
5. Understanding of full-stack development workflow with AI assistance

## Next Steps

Once your environment is set up:
1. Verify both backend and frontend are running
2. Check that the deployment list loads with sample data
3. Test API endpoints using Swagger UI
4. Familiarize yourself with the existing codebase structure
5. Review the workshop phases and objectives