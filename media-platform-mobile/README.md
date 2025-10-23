# Media Platform Mobile App

A React Native mobile application for iOS and Android with **real-time synchronization** with the admin dashboard.

## 🚀 Features

- **Real-time synchronization** with admin dashboard
- User authentication via Supabase
- Live streaming content
- Past shows archive
- Personal library management
- User profile management
- Pull-to-refresh functionality
- Cross-platform (iOS & Android)

## 🔧 Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android builds)
- Xcode (for iOS builds, Mac only)

### Quick Setup
1. **Run the setup script:**
   ```bash
   # Windows
   setup-and-build.bat
   
   # Or manually:
   npm install
   ```

2. **Configure environment variables:**
   - Copy your Supabase credentials from your website's `.env.local` file
   - Edit the `.env` file in the mobile app root:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   EXPO_PUBLIC_APP_NAME=Media Platform
   EXPO_PUBLIC_APP_VERSION=1.0.0
   ```

3. **Start development:**
   ```bash
   npm start
   ```

## 📱 Real-time Features

The mobile app automatically syncs with your admin dashboard:

- **Users**: Changes to user profiles reflect immediately
- **Streams**: Live stream status updates in real-time
- **Videos**: New video uploads appear instantly
- **Titles**: Content title changes sync automatically
- **User Library**: Library additions/removals update live

## 🏗️ Building APK

### Prerequisites for Android APK
1. **Install EAS CLI:**
   ```bash
   npm install -g @expo/cli
   ```

2. **Login to Expo:**
   ```bash
   npx expo login
   ```

3. **Configure EAS:**
   ```bash
   npx eas build:configure
   ```

### Build Commands

```bash
# Development build (internal testing)
npm run build:android

# Production build
npx eas build --platform android --profile production

# Build for both platforms
npm run build:all
```

### APK Location
After building, your APK will be available at:
- **Development**: Expo dashboard → Your project → Builds
- **Production**: Same location, marked as production build

## 🔄 Real-time Sync Details

### How it Works
1. **Supabase Real-time**: Uses Supabase's real-time subscriptions
2. **Automatic Updates**: Changes in admin dashboard trigger mobile app updates
3. **Optimistic UI**: UI updates immediately, then syncs with server
4. **Conflict Resolution**: Server state takes precedence

### Supported Operations
- ✅ User profile updates
- ✅ Stream status changes
- ✅ Video uploads/deletions
- ✅ Title modifications
- ✅ Library item additions/removals

## 📂 Project Structure

```
src/
├── contexts/
│   ├── AuthContext.tsx      # Authentication state
│   └── SupabaseContext.tsx  # Supabase client
├── hooks/
│   └── useRealtimeData.ts   # Real-time data hook
├── screens/
│   ├── LoginScreen.tsx      # Login/signup
│   ├── HomeScreen.tsx       # Dashboard with real-time data
│   ├── LiveScreen.tsx       # Live streaming
│   ├── PastShowsScreen.tsx  # Archive
│   ├── MyLibraryScreen.tsx  # User library (real-time)
│   └── ProfileScreen.tsx    # User profile
└── config/
    └── supabase.ts          # Supabase configuration
```

## 🛠️ Development

### Testing Real-time Sync
1. Open the mobile app
2. Open the admin dashboard in a browser
3. Make changes in the admin dashboard
4. Observe real-time updates in the mobile app

### Debug Mode
```bash
# Start with debugging enabled
npm start -- --dev-client

# View logs
npx expo logs
```

## 📋 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EXPO_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `EXPO_PUBLIC_APP_NAME` | App display name | No |
| `EXPO_PUBLIC_APP_VERSION` | App version | No |

## 🚨 Troubleshooting

### Common Issues

1. **Build fails with "No credentials found"**
   - Run `npx expo login` and authenticate
   - Ensure you have the correct Expo account

2. **Real-time sync not working**
   - Check Supabase credentials in `.env`
   - Verify Supabase real-time is enabled in your project
   - Check network connectivity

3. **APK build fails**
   - Ensure Android Studio is installed
   - Check that Android SDK is properly configured
   - Verify EAS CLI is up to date

### Useful Commands

```bash
# Clear Expo cache
expo start --clear

# Reset Metro cache
npx react-native start --reset-cache

# Check Expo CLI version
expo --version

# Log out of Expo account
expo logout
```

## 📄 License

This project is part of the Media Platform ecosystem.

## Support

For issues and questions:
1. Check the [Expo Documentation](https://docs.expo.dev)
2. Review [React Native Documentation](https://reactnative.dev)
3. Check [Supabase Documentation](https://supabase.com/docs)