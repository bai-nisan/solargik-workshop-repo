#!/bin/bash

echo "🚀 Setting up Solargik Workshop Environment..."
echo

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v dotnet &> /dev/null; then
    echo "❌ .NET 9 SDK not found. Please install from: https://dotnet.microsoft.com/download/dotnet/9.0"
    exit 1
fi

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install from: https://nodejs.org/"
    exit 1
fi

echo "✅ .NET SDK found: $(dotnet --version)"
echo "✅ Node.js found: $(node --version)"
echo

# Setup backend
echo "🔧 Setting up backend..."
cd backend
dotnet restore
dotnet build
if [ $? -eq 0 ]; then
    echo "✅ Backend setup complete"
else
    echo "❌ Backend setup failed"
    exit 1
fi
cd ..
echo

# Setup frontend
echo "🎨 Setting up frontend..."
cd frontend
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend setup complete"
else
    echo "❌ Frontend setup failed"
    exit 1
fi
cd ..
echo

echo "🎉 Setup complete! You can now start the application:"
echo
echo "Backend (in one terminal):"
echo "  cd backend/SolarGik.Api"
echo "  dotnet run"
echo
echo "Frontend (in another terminal):"
echo "  cd frontend"
echo "  npm run dev"
echo
echo "Then visit: http://localhost:5173"
echo "API docs: http://localhost:5000/swagger"
echo
echo "Happy coding! 🚀"