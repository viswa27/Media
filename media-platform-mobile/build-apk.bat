@echo off
echo ========================================
echo Building Android APK for Media Platform
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo Node.js is installed ✓
echo.

REM Install dependencies if needed
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
    echo Dependencies installed ✓
    echo.
)

REM Check if .env file exists
if not exist ".env" (
    echo ERROR: .env file not found!
    echo Please create .env file with your Supabase credentials
    echo.
    echo Example .env file:
    echo EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
    echo EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
    echo EXPO_PUBLIC_APP_NAME=Media Platform
    echo EXPO_PUBLIC_APP_VERSION=1.0.0
    pause
    exit /b 1
)

echo .env file found ✓
echo.

REM Start the development server
echo Starting Expo development server...
echo.
echo Once the server starts:
echo 1. Press 'a' to open Android emulator
echo 2. Or scan the QR code with Expo Go app on your phone
echo 3. Or press 'w' to open in web browser
echo.
echo Press Ctrl+C to stop the server
echo.

call npx expo start

pause
