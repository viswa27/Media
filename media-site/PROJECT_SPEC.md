# Streamline Media Platform - Project Specification

## Vision
A premium media website that integrates YouTube live streams with a curated library of archived videos. Feels like Netflix/MasterClass/TED: minimal chrome, elegant typography, responsive, and focused on content.

## Core Requirements
- Frontend: Next.js (App Router) + Tailwind CSS
- Backend: Node on Next.js (API routes), adaptable to Express/Nest later
- Database: MongoDB or PostgreSQL (start with MongoDB)
- Auth: Auth0 or NextAuth (future)
- Video: YouTube IFrame API with full custom controls
- Admin: Secure dashboard to manage content and users

## UX/IA Decisions
- Navbar: Home, Live, Past Shows
- Remove: Testimonials, Content Creator sections, Categories page
- Library model: No categories grid. Instead, groups of videos under a title (collections). All lists are reverse chronological order.
- Filter: Only a Month filter on Past Shows page.
- Hide all default YouTube UI (branding, share, comments, related) using playerVars and our own controls.
- “Live Feature Box”: Shows currently live + recently added videos with custom titles and thumbnails.

## Features
- Custom YouTube Player: play/pause, seek ±10s, fullscreen, quality selection (highres/1080p/720p/480p). No default YT controls.
- Live → Library: When a live ends, it is moved into a collection with tags and date; reverse-chronological ordering enforced at query time.
- User: login + profile with subscription status, watch history, watchlist (future milestones).
- Admin: role-based access (admin/editor/viewer), forms to add videos/streams with metadata (title, description, thumbnail, tags), simple analytics (views, engagement).

## Data Model (initial draft)
- Video: { id, platformId (YouTube videoId), title, description, thumbnailUrl, isLive, startedAt, endedAt, collectionId, createdAt }
- Collection: { id, title, description, createdAt }
- User: { id, email, name, avatarUrl, role, subscriptionStatus, watchHistory[], createdAt }
- ViewEvent: { id, userId, videoId, watchedMs, createdAt }

## Ordering & Filtering
- Default ordering: reverse chronological by relevant date (live: startedAt desc, archived: endedAt or createdAt desc).
- Past Shows filter: month only (YYYY-MM). Server should accept `?month=YYYY-MM` to filter.

## Tech Choices
- Next.js 14 App Router for SSR/ISR + API routes
- Tailwind CSS with forms & container-queries plugins
- MongoDB via Mongoose or Prisma (TBD)
- Auth0 or NextAuth + OAuth providers (TBD)

## Admin Scope v1
- Protected /admin route
- Content: create/edit Video and Collection, upload thumbnail (to S3/GCS later), attach tags
- Users: list, view roles, subscription status, reset password (future)
- Analytics: simple daily counts (views, active users, live engagement)

## Out-of-Scope (for now)
- Payments integration
- Recommendation engine
- Multi-CDN video hosting (YouTube only initial)

## Design Alignment
- Based on provided design HTML samples in `Design/` (e.g., homepage live feature boxes, playback screen UI). Avoid testimonials and creator sections. Typography and color tokens mirror design (primary #0f83bd, background light/dark, rounded radii).

## Milestones
1) Scaffold app, navbar, pages, placeholder components
2) Custom YT player wrapper, Live and Past pages
3) Content models + API routes (Mongo)
4) Admin shell + role gating
5) Auth integration
6) Auto-transfer live to library job (cron/webhook)




