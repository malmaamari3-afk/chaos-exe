# CHAOS.EXE rebuild

This is the separate Next.js rebuild on the `chaos-rebuild` branch. The existing GitHub Pages site on `main` is intentionally untouched.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when Supabase setup is ready.
4. Run `npm run dev`.

## Important status
The current commit is the visual/app-shell foundation. Navigation and the profile preview work locally. Authentication, persistent profiles, avatar uploads, friends, private/public chat, real web search, case progression, and full games are not connected yet. Do not advertise this branch as a finished public social platform.

## Planned secure backend
Supabase Auth + Postgres + Storage + Realtime, with row-level security on every user-owned table. Search-provider credentials must stay server-side. Community launch requires moderation, reporting, blocking, rate limits, and privacy defaults.

## Deploy
Deploy this branch as a separate Vercel project first. Do not change the existing GitHub Pages deployment until the new app is tested and approved.