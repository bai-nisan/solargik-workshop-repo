@echo off
echo 🚀 Setting up Solargik Workshop Environment...
echo.

REM Check prerequisites
echo 📋 Checking prerequisites...

dotnet --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ❌ .NET 9 SDK not found. Please install from: https://dotnet.microsoft.com/download/dotnet/9.0
    pause
    exit /b 1
)

node --version >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js not found. Please install from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('dotnet --version') do set DOTNET_VERSION=%%i
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i

echo ✅ .NET SDK found: %DOTNET_VERSION%
echo ✅ Node.js found: %NODE_VERSION%
echo.

REM Setup backend
echo 🔧 Setting up backend...
cd backend
dotnet restore
dotnet build
if %ERRORLEVEL% neq 0 (
    echo ❌ Backend setup failed
    pause
    exit /b 1
)
echo ✅ Backend setup complete
cd ..
echo.

REM Setup frontend
echo 🎨 Setting up frontend...
cd frontend
npm install
if %ERRORLEVEL% neq 0 (
    echo ❌ Frontend setup failed
    pause
    exit /b 1
)
echo ✅ Frontend setup complete
cd ..
echo.

echo 🎉 Setup complete! You can now start the application:
echo.
echo Backend (in one terminal):
echo   cd backend\SolarGik.Api
echo   dotnet run
echo.
echo Frontend (in another terminal):
echo   cd frontend
echo   npm run dev
echo.
echo Then visit: http://localhost:5173
echo API docs: http://localhost:5000/swagger
echo.
echo Happy coding! 🚀
pause