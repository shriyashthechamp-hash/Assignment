#!/bin/bash

echo "🚀 Store Rating App - Quick Setup Script"
echo "========================================"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

echo "✅ PostgreSQL found"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found ($(node --version))"

# Create database
echo ""
echo "📦 Creating database..."
createdb store_rating_db 2>/dev/null || echo "Database already exists"

# Setup backend
echo ""
echo "🔧 Setting up backend..."
cd backend

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Please edit backend/.env with your PostgreSQL credentials"
    echo "   Then run this script again."
    exit 0
fi

npm install
echo "✅ Backend dependencies installed"

# Run seed
echo ""
echo "🌱 Seeding database..."
npm run seed

# Setup frontend
echo ""
echo "🎨 Setting up frontend..."
cd ../frontend

if [ ! -f ".env" ]; then
    cp .env.example .env
fi

npm install
echo "✅ Frontend dependencies installed"

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "  1. Backend:  cd backend && npm run dev"
echo "  2. Frontend: cd frontend && npm run dev"
echo ""
echo "Default credentials:"
echo "  Admin:  admin@example.com / Admin@123"
echo "  Owner:  robert@techhaven.com / Owner@123"
echo "  User:   jennifer@example.com / User@123"
