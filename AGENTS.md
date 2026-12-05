# AGENTS.md

Guidance for AI coding agents working in **LiveCodeShare** (`livecodeshare`).

## Project Overview

LiveCodeShare is a real-time collaborative code editor built with two runtime parts in one repository (ESM `"type": "module"`):

1. **Next.js App Router Frontend (`src/`)** — Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui (`new-york` style), Monaco Editor (`@monaco-editor/react`), and Socket.IO client.
2. **WebSocket Collaboration Server (`socket-server/index.js`)** — Standalone Express + Socket.IO server managing rooms, code/language sync, user counts, and `/health`.

## Commands

```bash
# Frontend (Next.js)
npm run dev            # Start Next.js dev server (http://localhost:3000)
npm run build          # Production build (also triggers postbuild: next-sitemap)
npm run start          # Start production Next.js server

# WebSocket Server
npm run dev:socket     # Start socket server via nodemon (http://localhost:3001)
node socket-server/index.js  # Run socket server directly

# Quality & Tests
npx tsc --noEmit       # TypeScript typecheck
npm run lint           # Run ESLint 9 flat config (eslint .)
npm run format         # Format repository with Prettier
npm run test           # Jest watch mode
npm run test:coverage  # Jest single run with coverage (--passWithNoTests)
```

## Architecture & Key Paths

- `src/app/` — App Router pages (`page.tsx`, `layout.tsx`, `room/[id]/page.tsx`, `[id]/page.tsx`, `about/`, `contact/`, `faq/`, `help/`, `privacy-policy/`, `terms/`, `sitemap.ts`, `robots.txt/route.ts`, `server-sitemap.xml/route.ts`).
- `src/app/api/execute/route.ts` & `src/lib/codeExecution.ts` — Server-side code execution endpoint routing to `PISTON_API_URL` (when set) or Codapi / Wandbox / Kotlin Playground.
- `src/app/api/health/route.ts` — Checks reachability of `NEXT_PUBLIC_SOCKET_URL`.
- `src/app/api/og/route.tsx` — Dynamic Open Graph image route (`@vercel/og`).
- `src/components/CodeEditor.tsx` — Core Monaco editor, language selector (15 languages), `/api/execute` execution integration, debounced sync (300ms), keyboard shortcuts, and resizable editor/output panes.
- `src/components/RoomPageClient.tsx` — Room shell wiring `CodeEditor`, `Header`, and `useSocket` / `useRoomUserCount`.
- `src/context/SocketContext.tsx` & `src/hooks/useSocket.ts` — Singleton Socket.IO client (`autoConnect: false`, `reconnectionAttempts: 5`) pointed at `NEXT_PUBLIC_SOCKET_URL` (defaults to `http://localhost:3001`).
- `src/hooks/useCollaboration.tsx` & `src/lib/socket.ts` — Auxiliary collaboration state and socket helper.
- `src/components/ui/` — shadcn/ui primitives (Radix UI, Tailwind v4, CVA, `recharts` v3 in `chart.tsx`, `react-resizable-panels` v4 in `resizable.tsx`).
- `src/lib/metaData.ts` — Metadata and JSON-LD schema helpers.
- `socket-server/index.js` — Express + Socket.IO server (`PORT` env var or `3001`), in-memory `roomUsers`, `roomState`, and 10s `ROOM_CLEANUP_DELAY` timers.

## Real-Time Socket.IO Contract

Keep client (`src/components/CodeEditor.tsx`, `src/hooks/`) and server (`socket-server/index.js`) event names and payloads aligned:

- **Client → Server:** `join-room` (`roomId`), `leave-room` (`roomId`), `code-change` (`{ roomId, code }`), `language-change` (`{ roomId, language }`)
- **Server → Client:** `room-state` (`{ code, language }`), `code-update` (`code`), `language-update` (`language`), `user-joined` (`{ userId }`), `user-left` (`socketId`), `user-count` (`number`)

## Code Conventions

- **TypeScript:** `strict: true`, `moduleResolution: "bundler"`, path alias `@/*` → `./src/*`.
- **Formatting (`.prettierrc`):** `semi: true`, `singleQuote: true`, `tabWidth: 2`, `trailingComma: "all"`, `printWidth: 100`.
- **UI & Icons:**
  - Use `lucide-react` v1 for UI icons; use `react-icons/fa` for brand icons (e.g., `FaGithub`, `FaLinkedin`, `FaTwitter` — brand icons were removed in `lucide-react` v1).
  - `src/components/ui/resizable.tsx` wraps `react-resizable-panels` v4 (`Group`, `Panel`, `Separator`). Use `orientation` (not `direction`) on `ResizablePanelGroup`, and explicit unit strings like `"70%"` / `"30%"` for percentage sizes (numeric values are pixels in v4).
- **Next.js 16:**
  - `next lint` was removed in Next.js 16; use `npm run lint` (`eslint .`) with `eslint.config.mjs`.
  - Keep `images.remotePatterns` in `next.config.ts` (avoid deprecated `images.domains`).
  - Keep Server Components (`page.tsx`, `layout.tsx`) clean of client-only hooks; place interactive UI in `*Client.tsx` components with `'use client'`.
- **Environment Variables:** `NEXT_PUBLIC_SOCKET_URL` (client/API health check), `PORT` (socket server), optional `PISTON_API_URL` & `PISTON_API_KEY` (custom Piston execution backend). Never commit or expose `.env` secrets.

## Verification Checklist

Before finishing any code change:
1. Run `npx tsc --noEmit` (must pass with 0 errors).
2. Run `npm run lint` (must pass with 0 errors).
3. Run `npm run test:coverage` (and add/update Jest tests in `__tests__` or `*.test.ts(x)` when adding testable logic).
4. Run `npm run build` when environment has outbound access to Google Fonts (`Geist` / `Geist Mono` in `src/app/layout.tsx`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
