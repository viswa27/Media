// Supabase Configuration for Mobile App
// Use the same credentials as your website

export const SUPABASE_CONFIG = {
  url: process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co',
  anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key',
};

// Instructions for setup:
// 1. Copy your Supabase credentials from your website's .env.local file
// 2. Create a .env file in the mobile app root with:
//    EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
//    EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
// 3. Or set these as environment variables when running expo
