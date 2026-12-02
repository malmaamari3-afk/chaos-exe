# CHAOS.EXE rebuild

This is the separate Next.js rebuild on the `chaos-rebuild` branch. The existing GitHub Pages site on `main` remains untouched.

## Current build

- Responsive dark neon interface with section navigation.
- Four interactive mystery cases with staged clues and answer feedback.
- Three playable browser mini-games: Memory Grid, Signal Lost and Neon Drift.
- Editable local profile with a locally saved avatar.
- Local progress tracking for cases, games and personal bests.
- Explore search filters the cases and game catalogue currently included in the app.

## Important limitations

This is a development build, not a finished public platform. Profiles and progress are stored only in the current browser using local storage. They do not sync between devices or accounts. Search is limited to content inside the app; it is not internet-wide search.

Online sign-up/login, friend requests, real-time public chat, private messaging, cloud avatar storage, server-side search, expanded game catalogue, production moderation and anti-abuse controls still require implementation and testing. Do not open public registration or describe social features as live until those systems have been securely implemented and tested.

## Verification

The `.github/workflows/rebuild-checks.yml` workflow runs dependency installation, TypeScript checking and a production build on pushes to `chaos-rebuild`. A successful workflow run is required before deployment. This workflow has been added, but its first result must be checked in GitHub Actions.

## Local development

1. Install Node.js 20 or newer.
2. Run `npm ci`.
3. Run `npm run dev`.
4. Run `npm run check` and `npm run build` before deployment.

Supabase schema files are drafts only. Review and test row-level security and moderation flows before applying them to a production project.

## Deployment

Deploy this branch to a separate preview project and test it before changing the existing public site. Never expose a Supabase service-role key in browser code or commit secrets to the repository.
