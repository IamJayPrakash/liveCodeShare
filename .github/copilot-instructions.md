# GitHub Copilot Instructions — LiveCodeShare

LiveCodeShare is a real-time collaborative code editor combining a Next.js 16 App Router frontend (`src/`) with a standalone Express + Socket.IO WebSocket server (`socket-server/index.js`).

## Build & Quality Commands

- `npm run dev` — Next.js dev server (`http://localhost:3000`)
- `npm run dev:socket` — Socket.IO server via nodemon (`http://localhost:3001`)
- `npx tsc --noEmit` — TypeScript check (`strict: true`)
- `npm run lint` — ESLint 9 flat config (`eslint .`)
- `npm run format` — Prettier formatting
- `npm run test:coverage` — Jest test run (`--passWithNoTests`)
- `npm run build` — Next.js production build + `next-sitemap`

## Conventions

- Use `@/*` path imports inside `src/` (`moduleResolution: "bundler"`).
- Keep Server Components (`src/app/**/page.tsx`) separate from `'use client'` UI components (`*Client.tsx`, `src/components/CodeEditor.tsx`).
- Keep Socket.IO events aligned between `socket-server/index.js` and `src/components/CodeEditor.tsx` / `src/context/SocketContext.tsx`.
- Use `lucide-react` for general icons, `react-icons/fa` for brand icons, and `cn()` from `@/lib/utils` for Tailwind v4 class merging.
- For `src/components/ui/resizable.tsx` (`react-resizable-panels` v4), pass `orientation` and explicit string units (e.g., `"70%"`).
