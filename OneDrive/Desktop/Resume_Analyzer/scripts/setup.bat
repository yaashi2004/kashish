@echo off
REM ElevateCV Setup Script for Windows
REM This script helps set up the project for development and deployment

echo 🚀 Welcome to ElevateCV Setup!
echo ================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check Node.js version
for /f "tokens=1,2,3 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
if %NODE_VERSION% LSS 18 (
    echo ❌ Node.js version 18+ is required. Current version: 
    node --version
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

REM Check if .env.local exists
if not exist .env.local (
    echo 📝 Creating .env.local file...
    copy env.example .env.local
    echo ⚠️  Please update .env.local with your Supabase credentials
    echo    You can find them in your Supabase project dashboard under Settings → API
) else (
    echo ✅ .env.local already exists
)

REM Build the project
echo 🔨 Building the project...
call npm run build

REM Check if build was successful
if %errorlevel% equ 0 (
    echo ✅ Build successful!
) else (
    echo ❌ Build failed. Please check the error messages above.
    pause
    exit /b 1
)

echo.
echo 🎉 Setup completed successfully!
echo.
echo Next steps:
echo 1. Update .env.local with your Supabase credentials
echo 2. Set up your Supabase database (see README.md for instructions)
echo 3. Run 'npm run dev' to start development
echo 4. Check DEPLOYMENT.md for deployment instructions
echo.
echo Happy coding! 🚀
pause
