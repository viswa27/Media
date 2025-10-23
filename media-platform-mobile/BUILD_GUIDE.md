# Android APK Build Guide

## 🚀 Quick Start

### Option 1: Development Testing (Recommended)
```bash
# Run the build script
.\build-apk.bat

# Or manually:
npx expo start
```
Then press 'a' for Android emulator or scan QR code with Expo Go app.

### Option 2: Production APK (EAS Build)

#### Prerequisites:
1. **Expo Account**: Sign up at https://expo.dev
2. **Android Studio**: Install from https://developer.android.com/studio
3. **EAS CLI**: `npm install -g eas-cli`

#### Build Steps:
```bash
# 1. Login to Expo
eas login

# 2. Configure build
eas build:configure

# 3. Build APK
eas build --platform android --profile preview
```

## 📱 Testing Your App

### Real-time Sync Testing:
1. **Open the mobile app** (via Expo Go or emulator)
2. **Open the admin dashboard** in a browser
3. **Make changes** in the admin dashboard:
   - Edit user profiles
   - Add/remove streams
   - Upload videos
   - Modify user library
4. **Observe real-time updates** in the mobile app

### Features to Test:
- ✅ User authentication
- ✅ Real-time data synchronization
- ✅ Pull-to-refresh functionality
- ✅ Live stream counts
- ✅ Library item updates
- ✅ User profile changes

## 🔧 Troubleshooting

### Common Issues:

1. **"Cannot determine Expo SDK version"**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **"Expo user account required"**
   ```bash
   eas login
   ```

3. **Network errors with EAS**
   - Check internet connection
   - Try again later
   - Use development build instead

4. **Android emulator not opening**
   - Install Android Studio
   - Set up Android SDK
   - Create virtual device

### Environment Variables:
Make sure your `.env` file contains:
```env
EXPO_PUBLIC_SUPABASE_URL=https://lfvoeszwxkblygruyonm.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
EXPO_PUBLIC_APP_NAME=Media Platform
EXPO_PUBLIC_APP_VERSION=1.0.0
```

## 📦 APK Distribution

### Development APK:
- Use Expo Go app for testing
- Share QR code with testers
- No installation required

### Production APK:
- Built via EAS Build
- Download from Expo dashboard
- Install directly on Android devices
- Can be distributed via Google Play Store

## 🔄 Real-time Features

Your mobile app syncs with the admin dashboard:

- **Users**: Profile changes reflect instantly
- **Streams**: Live status updates in real-time
- **Videos**: New uploads appear immediately
- **Titles**: Content changes sync automatically
- **Library**: Additions/removals update live

## 📞 Support

If you encounter issues:
1. Check this guide first
2. Review Expo documentation: https://docs.expo.dev
3. Check Supabase real-time docs: https://supabase.com/docs/guides/realtime
4. Ensure environment variables are correct
