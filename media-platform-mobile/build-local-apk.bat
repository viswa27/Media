@echo off
echo ========================================
echo Building Local Android APK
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
    pause
    exit /b 1
)

echo .env file found ✓
echo.

REM Create production build
echo Creating production build...
echo This will create a standalone APK file...
echo.

REM Use Expo's build command for local build
echo Building APK locally...
call npx expo build:android --type apk

if %errorlevel% neq 0 (
    echo.
    echo Building with alternative method...
    echo.
    
    REM Alternative: Use EAS with local build
    echo Trying EAS local build...
    call eas build --platform android --local --profile preview
    
    if %errorlevel% neq 0 (
        echo.
        echo ========================================
        echo ALTERNATIVE: Manual APK Creation
        echo ========================================
        echo.
        echo Since automated build failed, here's how to create APK manually:
        echo.
        echo 1. Install Android Studio from: https://developer.android.com/studio
        echo 2. Set up Android SDK and create virtual device
        echo 3. Run: npx expo run:android
        echo 4. Or use online build service: https://expo.dev/build
        echo.
        echo Your app is ready for testing via Expo Go app:
        echo - Scan the QR code from: npx expo start
        echo - Download Expo Go app from Play Store
        echo - Scan QR code to test your app
        echo.
        pause
        exit /b 1
    )
)

echo.
echo ========================================
echo APK Build Complete!
echo ========================================
echo.
echo Your APK file should be available in the build output above.
echo Look for a .apk file that you can install on Android devices.
echo.
pause
