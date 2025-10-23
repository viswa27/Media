# 🚀 Deployment & Setup Guide
## Media Platform - Complete Deployment Documentation

### 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Web Application Deployment](#web-application-deployment)
4. [Mobile Application Build](#mobile-application-build)
5. [Database Setup](#database-setup)
6. [Real-time Configuration](#real-time-configuration)
7. [Production Checklist](#production-checklist)

---

## 🔧 Prerequisites

### System Requirements
- **Node.js**: v18.3.1 or higher
- **npm**: v9.0.0 or higher
- **Git**: Latest version
- **Supabase Account**: Free tier available
- **Expo Account**: For mobile builds

### Development Tools
- **VS Code**: Recommended editor
- **Android Studio**: For Android development
- **Xcode**: For iOS development (Mac only)
- **Git**: Version control

---

## 🌐 Environment Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd media-platform
```

### 2. Install Dependencies

#### Web Application
```bash
cd media-platform
npm install
```

#### Mobile Application
```bash
cd media-platform-mobile
npm install --legacy-peer-deps
```

### 3. Environment Variables

#### Web Application (.env.local)
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: Additional Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Media Platform
```

#### Mobile Application (.env)
```env
# Supabase Configuration (Same as web)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App Configuration
EXPO_PUBLIC_APP_NAME=Media Platform
EXPO_PUBLIC_APP_VERSION=1.0.0
```

---

## 🗄️ Database Setup

### 1. Supabase Project Setup

#### Create New Project
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Choose organization
4. Enter project details:
   - **Name**: Media Platform
   - **Database Password**: Generate strong password
   - **Region**: Choose closest region
5. Click "Create new project"

#### Get Project Credentials
1. Go to **Settings** → **API**
2. Copy the following:
   - **Project URL**: `https://your-project.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 2. Database Schema Setup

#### Run Schema Migration
```bash
cd media-platform
npm run migration:run
```

#### Manual Schema Setup (Alternative)
1. Go to **SQL Editor** in Supabase Dashboard
2. Copy and paste the contents of `supabase-schema-safe.sql`
3. Click "Run" to execute the schema

#### Verify Database Setup
```bash
# Test database connection
npm run test:db

# Check current users
npm run check:users

# Setup demo data
npm run setup:demo
```

### 3. Enable Real-time Features

#### Enable Real-time for Tables
1. Go to **Database** → **Replication**
2. Enable replication for:
   - `user_profiles`
   - `streams`
   - `videos`
   - `titles`
   - `user_library`

#### Configure Row Level Security (RLS)
```sql
-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE streams ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE titles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_library ENABLE ROW LEVEL SECURITY;

-- Create policies (already included in schema)
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Public read access to streams" ON streams
  FOR SELECT USING (true);
```

---

## 🌐 Web Application Deployment

### 1. Development Setup
```bash
cd media-platform
npm run dev
```
- Application runs on `http://localhost:3000`
- Hot reload enabled
- TypeScript checking active

### 2. Production Build
```bash
# Build for production
npm run build

# Start production server
npm start
```

### 3. Vercel Deployment (Recommended)

#### Automatic Deployment
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically on push

#### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Configure environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
```

### 4. Netlify Deployment

#### Build Settings
```yaml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 5. Environment Variables for Production

#### Required Variables
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## 📱 Mobile Application Build

### 1. Development Setup
```bash
cd media-platform-mobile
npx expo start
```

#### Testing Options
- **Expo Go App**: Scan QR code
- **Android Emulator**: Press 'a'
- **iOS Simulator**: Press 'i' (Mac only)
- **Web Browser**: Press 'w'

### 2. Build APK (Android)

#### Using EAS Build (Recommended)
```bash
# Install EAS CLI
npm install -g @expo/cli

# Login to Expo
npx expo login

# Configure build
npx expo build:configure

# Build APK
npx expo build:android --type apk
```

#### Alternative: Online Build Service
1. Go to [Expo Build Service](https://expo.dev/build)
2. Login with your Expo account
3. Upload your project or connect GitHub
4. Select Android platform
5. Build and download APK

#### Local Build (Requires Android Studio)
```bash
# Install Android Studio
# Set up Android SDK
# Create virtual device

# Build locally
npx expo run:android
```

### 3. Build iOS App

#### Prerequisites (Mac only)
- Xcode installed
- iOS Developer account
- Apple Developer Program membership

#### Build Process
```bash
# Build for iOS
npx expo build:ios

# Or use EAS Build
eas build --platform ios
```

### 4. App Store Deployment

#### Android (Google Play Store)
1. Create Google Play Console account
2. Create new application
3. Upload APK file
4. Fill in store listing details
5. Submit for review

#### iOS (App Store)
1. Create Apple Developer account
2. Use Xcode to archive app
3. Upload to App Store Connect
4. Submit for review

---

## 🔄 Real-time Configuration

### 1. Supabase Real-time Setup

#### Enable Real-time
```sql
-- Enable real-time for all tables
ALTER PUBLICATION supabase_realtime ADD TABLE user_profiles;
ALTER PUBLICATION supabase_realtime ADD TABLE streams;
ALTER PUBLICATION supabase_realtime ADD TABLE videos;
ALTER PUBLICATION supabase_realtime ADD TABLE titles;
ALTER PUBLICATION supabase_realtime ADD TABLE user_library;
```

#### Configure Replication
1. Go to **Database** → **Replication**
2. Enable for all tables used in real-time
3. Set appropriate replication settings

### 2. Test Real-time Functionality

#### Web Application
1. Open admin dashboard
2. Make changes to user data
3. Verify changes persist

#### Mobile Application
1. Open mobile app
2. Make changes in admin dashboard
3. Observe real-time updates in mobile app

---

## ✅ Production Checklist

### Pre-deployment Checklist

#### Web Application
- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] Real-time features enabled
- [ ] SSL certificate configured
- [ ] Domain name configured
- [ ] Performance optimization applied
- [ ] Error monitoring setup
- [ ] Backup strategy implemented

#### Mobile Application
- [ ] Environment variables configured
- [ ] APK built and tested
- [ ] App icons and splash screens configured
- [ ] App store metadata prepared
- [ ] Privacy policy and terms of service ready
- [ ] Crash reporting configured
- [ ] Analytics setup

#### Database
- [ ] RLS policies configured
- [ ] Real-time replication enabled
- [ ] Backup schedule configured
- [ ] Monitoring alerts setup
- [ ] Performance optimization applied

### Post-deployment Checklist

#### Testing
- [ ] User authentication works
- [ ] Real-time sync functional
- [ ] Admin dashboard accessible
- [ ] Mobile app connects properly
- [ ] All API endpoints responding
- [ ] Error handling working
- [ ] Performance acceptable

#### Monitoring
- [ ] Error tracking active
- [ ] Performance monitoring setup
- [ ] Database monitoring configured
- [ ] Uptime monitoring active
- [ ] Security monitoring enabled

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Environment Variables Not Loading
```bash
# Check file location
ls -la .env.local

# Verify file format (no spaces around =)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co

# Restart development server
npm run dev
```

#### 2. Real-time Not Working
```bash
# Check Supabase dashboard
# Verify real-time is enabled
# Check network connectivity
# Verify subscription code
```

#### 3. Mobile Build Fails
```bash
# Clear Expo cache
npx expo start --clear

# Reinstall dependencies
rm -rf node_modules
npm install --legacy-peer-deps

# Check environment variables
cat .env
```

#### 4. Database Connection Issues
```bash
# Test database connection
npm run test:db

# Check Supabase project status
# Verify API keys
# Check network connectivity
```

### Performance Optimization

#### Web Application
```typescript
// Enable static generation where possible
export async function generateStaticParams() {
  return []
}

// Optimize images
import Image from 'next/image'

// Use Suspense boundaries
import { Suspense } from 'react'
```

#### Mobile Application
```typescript
// Optimize list rendering
import { FlatList } from 'react-native'

// Use memo for expensive components
import { memo } from 'react'

// Optimize real-time subscriptions
useEffect(() => {
  // Cleanup subscriptions
  return () => {
    supabase.removeChannel(subscription)
  }
}, [])
```

---

## 📊 Monitoring & Analytics

### Error Tracking
- **Sentry**: Error monitoring and performance
- **LogRocket**: Session replay and debugging
- **Bugsnag**: Error reporting

### Analytics
- **Google Analytics**: Web analytics
- **Firebase Analytics**: Mobile analytics
- **Mixpanel**: User behavior tracking

### Performance Monitoring
- **New Relic**: Application performance
- **DataDog**: Infrastructure monitoring
- **Vercel Analytics**: Web vitals

---

## 🔒 Security Considerations

### Authentication Security
- Use strong passwords
- Enable 2FA where possible
- Regular security audits
- Monitor for suspicious activity

### Data Protection
- Implement RLS policies
- Encrypt sensitive data
- Regular backups
- GDPR compliance

### API Security
- Rate limiting
- Input validation
- CORS configuration
- API key management

---

*This deployment guide provides comprehensive instructions for setting up, building, and deploying both the web and mobile applications of the Media Platform project with all latest tech stack versions.*
