# Streamline Media Platform

A premium media website that integrates YouTube live streams with a curated library of archived videos.

## Features

- **Custom YouTube Player**: Minimal controls (play/pause, seek ±10s, fullscreen, quality selection)
- **Live Streams**: Real-time streaming with custom UI
- **Video Library**: Organized collections in reverse chronological order
- **Admin Dashboard**: Content management and analytics
- **Responsive Design**: Netflix/MasterClass-inspired UI

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend**: Next.js API routes
- **Database**: MongoDB with Mongoose
- **Auth**: NextAuth (planned)

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud)
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd media-site
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   - `MONGODB_URI`: Your MongoDB connection string
   - `NEXTAUTH_SECRET`: A random secret for JWT signing
   - `NEXTAUTH_URL`: Your app URL (http://localhost:3000 for development)

4. **Set up the database**:
   ```bash
   # Create admin user
   npm run seed-admin
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Default Admin Credentials

- **Email**: admin@streamline.com
- **Password**: demo123

## Pages

- `/` - Homepage with live streams and recent videos
- `/live` - Currently active live streams
- `/past` - Archived videos organized by collections
- `/admin` - Admin dashboard (content management)
- `/admin/videos` - Video management
- `/admin/collections` - Collection management

## API Endpoints

- `GET /api/videos` - Fetch videos (supports filtering by `isLive`, `collectionId`, `month`)
- `POST /api/videos` - Create new video
- `GET /api/collections` - Fetch collections
- `POST /api/collections` - Create new collection
- `GET /api/analytics` - Fetch analytics data

## Database Models

- **Video**: YouTube videos with metadata
- **Collection**: Video groupings
- **User**: User profiles and roles
- **ViewEvent**: Viewing analytics

## Admin Features

- Dashboard with analytics
- Add/edit videos and collections
- User management (planned)
- Role-based access control (planned)

## Development

- Run `npm run lint` to check code quality
- Run `npm run build` to build for production
- Run `npm start` to start production server


