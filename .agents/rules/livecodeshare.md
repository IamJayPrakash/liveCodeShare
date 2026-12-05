---
trigger: always_on
description: LiveCodeShare repository conventions, architecture, and verification rules.
---

# LiveCodeShare Rules

1. **Architecture:** Keep frontend (`src/` — Next.js 16 App Router, React 19, TypeScript) and WebSocket server (`socket-server/index.js` — Express + Socket.IO ESM) event contracts synchronized (`join-room`, `leave-room`, `room-state`, `code-change`, `code-update`, `language-change`, `language-update`, `user-joined`, `user-left`, `user-count`).
2. **UI & Icons:** Use `lucide-react` for UI icons and `react-icons/fa` for brand icons (`FaGithub`, `FaLinkedin`, `FaTwitter`). In `react-resizable-panels` v4 (`src/components/ui/resizable.tsx`), use `orientation` and explicit unit strings (`"70%"`) instead of `direction` or bare numbers.
3. **Next.js 16 & ESLint:** Use `npm run lint` (`eslint .`), not `next lint`. Keep `src/app/**/page.tsx` as Server Components exporting `Metadata`, with client interactivity in `*Client.tsx` components.
4. **Verification:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run test:coverage` after code changes (and `npm run build` when Google Fonts network access is available).
