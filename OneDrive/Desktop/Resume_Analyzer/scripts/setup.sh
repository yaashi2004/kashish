#!/bin/bash

# ElevateCV Setup Script
# This script helps set up the project for development and deployment

set -e

echo "🚀 Welcome to ElevateCV Setup!"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp env.example .env.local
    echo "⚠️  Please update .env.local with your Supabase credentials"
    echo "   You can find them in your Supabase project dashboard under Settings → API"
else
    echo "✅ .env.local already exists"
fi

# Build the project
echo "🔨 Building the project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please check the error messages above."
    exit 1
fi

# Test the build
echo "🧪 Testing the build..."
npm run preview &
PREVIEW_PID=$!

# Wait a moment for the server to start
sleep 3

# Check if the server is running
if curl -s http://localhost:4173 > /dev/null; then
    echo "✅ Preview server is running at http://localhost:4173"
else
    echo "⚠️  Preview server might not be running properly"
fi

# Kill the preview server
kill $PREVIEW_PID 2>/dev/null || true

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your Supabase credentials"
echo "2. Set up your Supabase database (see README.md for instructions)"
echo "3. Run 'npm run dev' to start development"
echo "4. Check DEPLOYMENT.md for deployment instructions"
echo ""
echo "Happy coding! 🚀"
