# CHAOS.EXE rebuild

This is the separate Next.js rebuild on the `chaos-rebuild` branch. The existing GitHub Pages site on `main` remains untouched.

## Current build

- Responsive dark neon interface with section navigation.
- Eight interactive mystery investigations with staged evidence, deductions, and five unlockable cross-case connections.
- A final dossier that unlocks after all seven cases are solved.
- Nine playable browser games: Memory Grid, Signal Lost, Neon Drift, Cipher Sprint, Gridlock, Logic Pulse, Word Reactor, Grid Duel, and Connect Four.
- Grid Duel uses minimax search for optimal archive AI play.
- Connect Four supports local two-player matches, win tracking, and persistent match records.
- Pixel Logic is a three-pattern 5×5 nonogram set with row/column clues, unique-level tracking, saved progress, and a decoder achievement. Slide Shift is a solvable 3×3 sliding-tile puzzle with legal-move shuffling, move counting, saved win totals, and a tile-tactician achievement.
- Editable local profile with a locally saved avatar.
- Local progress tracking, XP/ranks, achievements, case completions, and selected personal bests.
- Explore search filters the case and game catalogue currently included in the app.
- Supabase schema draft includes profiles, friend requests, friendships, conversations, direct messages, public chat, blocks, reports, case progress, and game scores, with row-level security policies, a secure one-to-one conversation creation function, friend-request spam safeguards, private/public message cooldowns, report submission checks and cooldown, and query indexes.

## Important limitations

This is a development build, not a finished public platform. Profiles and progress are stored only in the current browser using local storage. They do not sync between devices or accounts. Search is limited to content inside the app; it is not internet-wide search.

Online sign-up/login, friend requests, real-time public chat, private messaging, cloud avatar storage, server-side search, and production moderation/anti-abuse workflows are not connected to the frontend yet. The Supabase schema is a draft and has not been applied or security-tested against a live project. Do not open public registration or describe social features as live until those systems have been securely implemented and tested.

Connect Four is a local two-player game on the same device, not online matchmaking. The game collection is a growing set of playable prototypes, not thousands of finished commercial games.

## Verification

The `.github/workflows/rebuild-checks.yml` workflow runs dependency installation, TypeScript checking, and a production build on pushes to `chaos-rebuild`. Check the latest GitHub Actions run before treating a commit as validated.

## Local development

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run check` and `npm run build` before deployment.

Supabase schema files are drafts only. Review and test row-level security, reporting, blocking, rate limits, and moderation flows before applying them to a production project.

## Deployment

Deploy this branch to a separate preview project and test it before changing the existing public site. Never expose a Supabase service-role key in browser code or commit secrets to the repository.
