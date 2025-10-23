@echo off
echo ========================================
echo Media Platform Mobile App Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed or not in PATH
    pause
    exit /b 1
)

echo Node.js and npm are installed ✓
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo Dependencies installed successfully ✓
echo.

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo Creating .env file...
    echo # Supabase Configuration (Same as website)
    echo # Copy these values from your website's .env.local file
    echo EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
    echo EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
    echo.
    echo # App Configuration
    echo EXPO_PUBLIC_APP_NAME=Media Platform
    echo EXPO_PUBLIC_APP_VERSION=1.0.0 > .env
    echo.
    echo .env file created! Please edit it with your Supabase credentials.
    echo.
)

echo ========================================
echo Environment Setup Instructions
echo ========================================
echo.
echo 1. Edit the .env file with your Supabase credentials:
echo    - Copy EXPO_PUBLIC_SUPABASE_URL from your website's .env.local
echo    - Copy EXPO_PUBLIC_SUPABASE_ANON_KEY from your website's .env.local
echo.
echo 2. To start the development server:
echo    npm start
echo.
echo 3. To build Android APK:
echo    npm run build:android
echo.
echo 4. To build iOS (requires Mac):
echo    npm run build:ios
echo.

REM Check if Expo CLI is installed globally
expo --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Installing Expo CLI globally...
    call npm install -g @expo/cli
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install Expo CLI
        pause
        exit /b 1
    )
    echo Expo CLI installed successfully ✓
) else (
    echo Expo CLI is already installed ✓
)

echo.
echo ========================================
echo Build Android APK
echo ========================================
echo.
echo Do you want to build the Android APK now? (y/n)
set /p choice=
if /i "%choice%"=="y" (
    echo.
    echo Building Android APK...
    echo This may take several minutes...
    echo.
    call npm run build:android
    if %errorlevel% neq 0 (
        echo ERROR: Failed to build Android APK
        echo Make sure you have:
        echo 1. Set up your Supabase credentials in .env
        echo 2. Installed Android Studio and set up Android SDK
        echo 3. Created an Expo account and logged in
        pause
        exit /b 1
    )
    echo.
    echo Android APK built successfully! ✓
    echo Check the build output for the APK location.
) else (
    echo.
    echo You can build the APK later using: npm run build:android
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit .env with your Supabase credentials
echo 2. Run 'npm start' to test the app
echo 3. Run 'npm run build:android' to build APK
echo.
pause
