# 🧩 Component Documentation
## Media Platform - Complete Component Reference

### 📋 Table of Contents
1. [Web Application Components](#web-application-components)
2. [Mobile Application Components](#mobile-application-components)
3. [Shared Utilities](#shared-utilities)
4. [Custom Hooks](#custom-hooks)
5. [Context Providers](#context-providers)

---

## 🌐 Web Application Components

### 1. Navigation Component

**File:** `src/components/Navigation.tsx`

```typescript
interface NavigationProps {
  // No props required - uses context internally
}

// Key Features:
- Responsive navigation bar
- Backdrop blur effect
- Logo and branding
- Theme toggle integration
- Admin dashboard access
- Hydration fix implementation
```

**Functions:**
```typescript
// Theme toggle functionality
const toggleTheme = () => {
  setTheme(theme === 'dark' ? 'light' : 'dark')
}

// Navigation styling with backdrop blur
const headerStyle = {
  backdropFilter: 'blur(25px)',
  backgroundColor: 'rgba(255, 255, 255, 0.5)'
}
```

**Usage:**
```tsx
<Navigation />
// Automatically integrates with theme and auth context
```

---

### 2. Admin Dashboard

**File:** `src/app/admin/dashboard/page.tsx`

```typescript
interface AdminDashboardProps {
  // Uses Suspense for useSearchParams compatibility
}

// Key Features:
- User management interface
- Real-time data display
- Edit user functionality
- Tab persistence
- Library access for users
```

**Functions:**
```typescript
// Fetch users from API
const fetchUsers = async () => {
  const response = await fetch('/api/users')
  const data = await response.json()
  setUsers(data.users)
}

// Handle user editing
const handleEditUser = (user: User) => {
  setEditingUser(user)
  setShowEditUserModal(true)
}

// Update user data
const handleUpdateUser = async () => {
  const response = await fetch(`/api/users/${editingUser.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(editingUser)
  })
  // Handle response and update UI
}
```

**State Management:**
```typescript
const [users, setUsers] = useState<User[]>([])
const [editingUser, setEditingUser] = useState<User | null>(null)
const [showEditUserModal, setShowEditUserModal] = useState(false)
const [activeTab, setActiveTab] = useState('users')
```

---

### 3. User Library Component

**File:** `src/app/my-library/page.tsx`

```typescript
interface MyLibraryProps {
  // Handles userId parameter for admin viewing
}

// Key Features:
- Personal content library
- Admin viewing capability
- Upload functionality
- Real-time updates
- Suspense boundaries
```

**Functions:**
```typescript
// Fetch library items
const fetchLibraryItems = async () => {
  const userId = userIdParam || user?.id
  const response = await fetch(`/api/user-library?userId=${userId}`)
  const data = await response.json()
  setLibraryItems(data.library)
}

// Handle file upload
const handleUpload = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  })
  // Handle upload response
}
```

---

### 4. Authentication Modal

**File:** `src/components/AuthModal.tsx`

```typescript
interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  mode: 'login' | 'signup'
}

// Key Features:
- Login/signup form
- Form validation
- Error handling
- Z-index management
- Browser extension compatibility
```

**Functions:**
```typescript
// Handle form submission
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  if (mode === 'login') {
    await signIn(email, password)
  } else {
    await signUp(email, password, fullName)
  }
  onClose()
}

// Form validation
const validateForm = () => {
  if (!email || !password) return false
  if (mode === 'signup' && !fullName) return false
  return true
}
```

---

### 5. Theme Provider

**File:** `src/components/ThemeProvider.tsx`

```typescript
interface ThemeContextType {
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
}

// Key Features:
- Theme state management
- Local storage persistence
- System theme detection
- Context provider
```

**Functions:**
```typescript
// Toggle between light and dark themes
const toggleTheme = () => {
  const newTheme = theme === 'dark' ? 'light' : 'dark'
  setTheme(newTheme)
  localStorage.setItem('theme', newTheme)
}

// Initialize theme from system or storage
const initializeTheme = () => {
  const stored = localStorage.getItem('theme')
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return stored || (systemPrefersDark ? 'dark' : 'light')
}
```

---

## 📱 Mobile Application Components

### 1. Home Screen

**File:** `src/screens/HomeScreen.tsx`

```typescript
interface HomeScreenProps {
  navigation: NavigationProp<any>
}

// Key Features:
- Real-time data display
- Live stream counts
- Quick action buttons
- Pull-to-refresh
- User profile display
```

**Functions:**
```typescript
// Refresh data manually
const onRefresh = async () => {
  setRefreshing(true)
  try {
    await refetch()
  } catch (error) {
    Alert.alert('Error', 'Failed to refresh data')
  } finally {
    setRefreshing(false)
  }
}

// Calculate live stream count
const liveStreamsCount = data.streams.filter(stream => 
  stream.status === 'live'
).length
```

**State Management:**
```typescript
const { data, loading, refetch } = useRealtimeData()
const [refreshing, setRefreshing] = useState(false)
const { userProfile, signOut } = useAuth()
```

---

### 2. Library Screen

**File:** `src/screens/MyLibraryScreen.tsx`

```typescript
interface MyLibraryScreenProps {
  navigation: NavigationProp<any>
}

// Key Features:
- User-specific library display
- Real-time synchronization
- Empty state handling
- Upload functionality
- Pull-to-refresh
```

**Functions:**
```typescript
// Filter library items for current user
const userLibraryItems = data.userLibrary.filter(item => 
  item.user_id === user?.id
)

// Render library item
const renderLibraryItem = ({ item }: { item: any }) => (
  <View style={styles.libraryItem}>
    <View style={styles.itemIcon}>
      <Ionicons name="film" size={24} color="#3b82f6" />
    </View>
    <View style={styles.itemContent}>
      <Text style={styles.itemTitle}>{item.title || 'Untitled'}</Text>
      <Text style={styles.itemDescription}>
        Added: {new Date(item.created_at).toLocaleDateString()}
      </Text>
    </View>
    <TouchableOpacity style={styles.playButton}>
      <Ionicons name="play" size={20} color="#fff" />
    </TouchableOpacity>
  </View>
)
```

---

### 3. Login Screen

**File:** `src/screens/LoginScreen.tsx`

```typescript
interface LoginScreenProps {
  navigation: NavigationProp<any>
}

// Key Features:
- Authentication form
- Sign up functionality
- Form validation
- Error handling
- Navigation integration
```

**Functions:**
```typescript
// Handle login
const handleLogin = async () => {
  try {
    await signIn(email, password)
    navigation.navigate('Main')
  } catch (error) {
    Alert.alert('Error', 'Login failed')
  }
}

// Handle signup
const handleSignup = async () => {
  try {
    await signUp(email, password, fullName)
    navigation.navigate('Main')
  } catch (error) {
    Alert.alert('Error', 'Signup failed')
  }
}
```

---

### 4. Live Screen

**File:** `src/screens/LiveScreen.tsx`

```typescript
interface LiveScreenProps {
  navigation: NavigationProp<any>
}

// Key Features:
- Live stream display
- Stream status indicators
- Real-time updates
- Video player integration
```

**Functions:**
```typescript
// Get live streams
const liveStreams = data.streams.filter(stream => 
  stream.status === 'live'
)

// Handle stream selection
const handleStreamSelect = (stream: Stream) => {
  // Navigate to stream player
  navigation.navigate('StreamPlayer', { stream })
}
```

---

## 🔧 Custom Hooks

### 1. Real-time Data Hook

**File:** `src/hooks/useRealtimeData.ts`

```typescript
interface RealtimeData {
  users: any[]
  streams: any[]
  videos: any[]
  titles: any[]
  userLibrary: any[]
}

// Key Features:
- Real-time subscriptions
- Data fetching
- State management
- Error handling
```

**Functions:**
```typescript
// Handle real-time changes
const handleRealtimeChange = (currentData: any[], payload: any) => {
  const { eventType, new: newRecord, old: oldRecord } = payload

  switch (eventType) {
    case 'INSERT':
      return [...currentData, newRecord]
    case 'UPDATE':
      return currentData.map(item => 
        item.id === newRecord.id ? newRecord : item
      )
    case 'DELETE':
      return currentData.filter(item => item.id !== oldRecord.id)
    default:
      return currentData
  }
}

// Setup real-time subscriptions
useEffect(() => {
  const subscriptions = [
    supabase.channel('user_profiles_changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'user_profiles'
      }, handleUserProfileChange)
      .subscribe(),
    // ... other subscriptions
  ]

  return () => {
    subscriptions.forEach(sub => supabase.removeChannel(sub))
  }
}, [])
```

---

### 2. Hydration Fix Hook

**File:** `src/hooks/useHydrationFix.ts`

```typescript
// Key Features:
- Browser extension compatibility
- DOM cleanup
- Hydration mismatch prevention
```

**Functions:**
```typescript
// Clean up browser extension attributes
const cleanupExtensions = () => {
  const attributes = [
    'bis_skin_checked',
    'data-darkreader-injected',
    'data-darkreader-mode'
  ]
  
  attributes.forEach(attr => {
    document.querySelectorAll(`[${attr}]`).forEach(el => {
      el.removeAttribute(attr)
    })
  })
}

// Run cleanup on animation frames
useEffect(() => {
  const cleanup = () => {
    cleanupExtensions()
    requestAnimationFrame(cleanup)
  }
  cleanup()
}, [])
```

---

## 🎯 Context Providers

### 1. Authentication Context

**File:** `src/contexts/AuthContext.tsx`

```typescript
interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, fullName: string) => Promise<void>
  signOut: () => Promise<void>
}

// Key Features:
- User state management
- Profile creation
- Session handling
- Error handling
```

**Functions:**
```typescript
// Create user profile
const createUserProfile = async (user: User) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .insert({
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name,
      subscription_plan: 'free'
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating user profile:', error)
    throw error
  }
  
  return data
}

// Fetch user profile
const fetchUserProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching user profile:', error)
    throw error
  }
  
  return data
}
```

---

### 2. Supabase Context

**File:** `src/contexts/SupabaseContext.tsx`

```typescript
interface SupabaseContextType {
  supabase: SupabaseClient
}

// Key Features:
- Supabase client configuration
- Environment variable handling
- Client initialization
```

**Functions:**
```typescript
// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
})
```

---

## 🎨 Styling & UI

### 1. Global Styles

**File:** `src/app/globals.css`

```css
/* Key Features:
- Browser extension compatibility
- Navigation backdrop blur
- Theme support
- Responsive design
*/

/* Hydration fix for browser extensions */
[bis_skin_checked] {
  /* Neutralize extension styles */
}

/* Navigation backdrop blur */
header[data-nav="true"] {
  backdrop-filter: blur(25px) !important;
  -webkit-backdrop-filter: blur(25px) !important;
  background: rgba(255, 255, 255, 0.5) !important;
}

/* Dark theme support */
.dark header[data-nav="true"] {
  background: rgba(15, 23, 42, 0.5) !important;
}
```

### 2. Component Styles

**Mobile Styles Example:**
```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  }
})
```

---

## 🔄 Component Integration

### Real-time Data Flow
```typescript
// Web Admin Dashboard
1. Admin makes change → Database update
2. Supabase real-time → Mobile app subscription
3. Mobile app updates → UI re-render
4. User sees change → Real-time sync complete

// Component hierarchy
App
├── AuthProvider
├── SupabaseProvider
├── ThemeProvider
└── Navigation
    ├── Admin Dashboard
    ├── User Library
    └── Mobile App
        ├── Home Screen
        ├── Library Screen
        └── Login Screen
```

---

## 📱 Responsive Design

### Web Responsiveness
```css
/* Mobile-first approach */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 2rem;
  }
  
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Mobile Adaptations
```typescript
// Screen size detection
import { Dimensions } from 'react-native'

const { width, height } = Dimensions.get('window')
const isTablet = width >= 768

// Adaptive layouts
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: isTablet ? 24 : 16,
  }
})
```

---

*This component documentation provides complete reference for all React components, their props, functions, and integration patterns used throughout the Media Platform project.*
