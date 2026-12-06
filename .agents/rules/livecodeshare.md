---
trigger: always_on
description: LiveCodeShare repository conventions, architecture, and verification rules.
---

# LiveCodeShare Rules

1. **Architecture:** Keep frontend (`src/` — Next.js 16.5 App Router, React 19.3, TypeScript 5.9, Node.js 26 Active LTS / `>=20.9.0`) and WebSocket server (`socket-server/index.js` — Express 5 + Socket.IO ESM using `Map` room storage, `ALLOWED_ORIGINS` CORS, and input caps) event contracts synchronized (`join-room`, `leave-room`, `room-state`, `code-change`, `code-update`, `language-change`, `language-update`, `user-joined`, `user-left`, `user-count`).
2. **UI, Performance & Accessibility:** Use `lucide-react` for UI icons and `react-icons/fa` for brand icons (`FaGithub`, `FaLinkedin`, `FaTwitter`). In `react-resizable-panels` v4 (`src/components/ui/resizable.tsx`), use `orientation` and explicit unit strings (`"70%"`) instead of `direction` or bare numbers. Preserve monochrome WCAG 2.1/2.2 AA contrast, the custom red scrollbar (`src/app/globals.css`), and keep landing/marketing routes free of `framer-motion`/`gsap` and `SocketProvider`/`Toaster` (scoped to `RoomPageClient.tsx`).
3. **Next.js 16, Route Exports & Agentic SEO:** Use `npm run lint` (`eslint .`), not `next lint`. Keep `src/app/**/page.tsx` as Server Components exporting `Metadata`, with client interactivity in `*Client.tsx` components. Export only HTTP handlers and Next.js config in `src/app/**/route.ts` (keep helpers like `executeRateLimit.ts` in `src/lib/`). Keep `/llms.txt`, `/llms-full.txt`, and `AgenticSupport.tsx` WebMCP tools aligned with UI capabilities.
4. **Security & Verification:** Preserve `ROOM_ID_PATTERN` validation, `isValidPistonUrl()` SSRF guards, `/api/execute` rate limiting, `sanitizeBlogHtml()`, and security headers in `next.config.ts`. Run `npx tsc --noEmit`, `npm run lint`, and `npm run test:coverage` after code changes (plus `npm run build` / `npx next build --webpack` when outbound Google Fonts access is available).
