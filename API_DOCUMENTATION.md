# 🔌 API Documentation
## Media Platform - Complete API Reference

### 🌐 Base URL
```
Web Application: http://localhost:3000
Mobile Application: Same Supabase endpoints
```

---

## 🔐 Authentication Endpoints

### User Authentication
```typescript
// Sign In
POST /api/auth/signin
Body: {
  email: string,
  password: string
}
Response: {
  user: User,
  session: Session
}

// Sign Up
POST /api/auth/signup
Body: {
  email: string,
  password: string,
  full_name: string
}
Response: {
  user: User,
  session: Session
}

// Sign Out
POST /api/auth/signout
Response: { success: boolean }
```

---

## 👥 User Management API

### Get All Users
```typescript
GET /api/users
Response: {
  users: User[],
  total: number
}

// Example Response
{
  "users": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe",
      "subscription_plan": "premium",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

### Create User
```typescript
POST /api/users
Body: {
  email: string,
  full_name: string,
  subscription_plan?: 'free' | 'premium' | 'enterprise'
}
Response: {
  user: User,
  success: boolean
}
```

### Update User
```typescript
PUT /api/users/[id]
Body: {
  email?: string,
  full_name?: string,
  subscription_plan?: 'free' | 'premium' | 'enterprise'
}
Response: {
  user: User,
  success: boolean
}
```

### Delete User
```typescript
DELETE /api/users/[id]
Response: {
  success: boolean,
  message: string
}
```

---

## 📚 User Library API

### Get User Library
```typescript
GET /api/user-library?userId=uuid
Response: {
  library: LibraryItem[],
  total: number
}

// Example Response
{
  "library": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "content_id": "uuid",
      "content_type": "video",
      "title": "Sample Video",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

### Add to Library
```typescript
POST /api/user-library
Body: {
  content_id: string,
  content_type: 'video' | 'stream' | 'title'
}
Response: {
  item: LibraryItem,
  success: boolean
}
```

### Remove from Library
```typescript
DELETE /api/user-library/[id]
Response: {
  success: boolean,
  message: string
}
```

---

## 🎬 Streams API

### Get All Streams
```typescript
GET /api/streams
Response: {
  streams: Stream[],
  total: number
}

// Example Response
{
  "streams": [
    {
      "id": "uuid",
      "title": "Live Stream",
      "description": "Stream description",
      "status": "live",
      "stream_url": "rtmp://example.com/live",
      "viewer_count": 150,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

### Create Stream
```typescript
POST /api/streams
Body: {
  title: string,
  description?: string,
  stream_url?: string
}
Response: {
  stream: Stream,
  success: boolean
}
```

### Update Stream
```typescript
PUT /api/streams/[id]
Body: {
  title?: string,
  description?: string,
  status?: 'live' | 'offline' | 'scheduled',
  stream_url?: string
}
Response: {
  stream: Stream,
  success: boolean
}
```

---

## 🎥 Videos API

### Get All Videos
```typescript
GET /api/videos
Response: {
  videos: Video[],
  total: number
}

// Example Response
{
  "videos": [
    {
      "id": "uuid",
      "title": "Sample Video",
      "description": "Video description",
      "video_url": "https://example.com/video.mp4",
      "thumbnail_url": "https://example.com/thumb.jpg",
      "duration": 300,
      "views": 1000,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

### Create Video
```typescript
POST /api/videos
Body: {
  title: string,
  description?: string,
  video_url?: string,
  thumbnail_url?: string
}
Response: {
  video: Video,
  success: boolean
}
```

---

## 🏷️ Titles API

### Get All Titles
```typescript
GET /api/titles
Response: {
  titles: Title[],
  total: number
}

// Example Response
{
  "titles": [
    {
      "id": "uuid",
      "title": "Sample Title",
      "description": "Title description",
      "category": "entertainment",
      "tags": ["tag1", "tag2"],
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 1
}
```

### Create Title
```typescript
POST /api/titles
Body: {
  title: string,
  description?: string,
  category?: string,
  tags?: string[]
}
Response: {
  title: Title,
  success: boolean
}
```

---

## 🔄 Real-time Subscriptions

### Supabase Real-time Events
```typescript
// Subscribe to table changes
const subscription = supabase
  .channel('table_changes')
  .on('postgres_changes', {
    event: 'INSERT' | 'UPDATE' | 'DELETE',
    schema: 'public',
    table: 'table_name'
  }, (payload) => {
    console.log('Change received!', payload)
    // Handle real-time updates
  })
  .subscribe()

// Unsubscribe
supabase.removeChannel(subscription)
```

### Supported Tables
- `user_profiles` - User data changes
- `streams` - Stream status updates
- `videos` - Video uploads/changes
- `titles` - Title modifications
- `user_library` - Library additions/removals

---

## 📱 Mobile API Integration

### Real-time Data Hook
```typescript
// Mobile app real-time integration
const { data, loading, refetch } = useRealtimeData()

// data structure:
{
  users: User[],
  streams: Stream[],
  videos: Video[],
  titles: Title[],
  userLibrary: LibraryItem[]
}

// Automatic updates when admin makes changes
// Pull-to-refresh available
```

---

## 🔒 Security & Authentication

### Row Level Security (RLS)
```sql
-- Users can only see their own data
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

-- Admins can see all data
CREATE POLICY "Admins can view all profiles" ON user_profiles
  FOR SELECT USING (auth.jwt() ->> 'role' = 'admin');
```

### API Key Requirements
- **Public Key**: For client-side operations
- **Service Role Key**: For server-side operations only
- **Environment Variables**: Properly configured

---

## 📊 Error Handling

### Standard Error Response
```typescript
{
  error: {
    message: string,
    code: string,
    details?: any
  },
  success: false
}

// Example
{
  "error": {
    "message": "User not found",
    "code": "USER_NOT_FOUND",
    "details": { "userId": "uuid" }
  },
  "success": false
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## 🧪 Testing Endpoints

### Test Scripts Available
```bash
# Test database connection
npm run test:db

# Test user profiles
npm run test:profile

# Test login functionality
npm run test:login

# Test user library
npm run test:library

# Test users API
npm run test:users-api

# Setup demo users
npm run setup:demo
```

---

## 📈 Performance Considerations

### Caching Strategy
- **Static Generation**: For public content
- **Server-side Rendering**: For dynamic content
- **Client-side Caching**: For user-specific data

### Real-time Optimization
- **Selective Subscriptions**: Only subscribe to needed tables
- **Debounced Updates**: Prevent excessive re-renders
- **Connection Management**: Proper cleanup on unmount

---

## 🔧 Development Tools

### API Testing
```bash
# Start development server
npm run dev

# Test endpoints with curl
curl -X GET http://localhost:3000/api/users
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","full_name":"Test User"}'
```

### Database Management
```bash
# Create migration
npm run migration:create "add_new_table"

# Run migrations
npm run migration:run

# Check database status
npm run test:db
```

---

*This API documentation provides complete reference for all endpoints, real-time features, and integration patterns used in the Media Platform project.*
