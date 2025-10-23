@echo off
echo Setting up Media Platform Mobile App for Windows...
echo.

echo Installing dependencies...
call npm install

echo.
echo Setting up Expo CLI...
call npm install -g @expo/cli

echo.
echo Creating environment file...
if not exist .env (
    echo EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url > .env
    echo EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key >> .env
    echo Created .env file - please update with your Supabase credentials
) else (
    echo .env file already exists
)

echo.
echo Setup complete! 
echo.
echo Next steps:
echo 1. Update .env file with your Supabase credentials
echo 2. Run: npm start
echo 3. Press 'i' for iOS simulator or 'a' for Android emulator
echo.
pause
