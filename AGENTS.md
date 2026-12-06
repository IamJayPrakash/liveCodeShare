# AGENTS.md

Guidance for AI coding agents working in **LiveCodeShare** (`livecodeshare`).

## Project Overview

LiveCodeShare is a real-time collaborative code editor built with two runtime parts in one repository (ESM `"type": "module"`):

1. **Next.js App Router Frontend (`src/`)** — Next.js 16 (`16.5.x`), React 19 (`19.3.x`), TypeScript 5.9 (`strict`), Tailwind CSS v4, shadcn/ui (`new-york` style), Monaco Editor (`@monaco-editor/react`), and Socket.IO client. Target runtime is **Node.js 26 Active LTS** (minimum `>=20.9.0` for Next.js 16).
2. **WebSocket Collaboration Server (`socket-server/index.js`)** — Standalone Express 5 + Socket.IO server managing rooms in `Map` structures, code/language sync, payload/language validation, CORS allowlisting (`ALLOWED_ORIGINS`), user counts, and `/health`.

## Commands

```bash
# Frontend (Next.js)
npm run dev            # Start Next.js dev server (http://localhost:3000)
npm run build          # Production build (use `npx next build --webpack` when validating webpack builds)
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

- `src/app/` — App Router pages (`page.tsx` Server Component, `layout.tsx`, `loading.tsx`, `not-found.tsx`, `room/[id]/page.tsx`, `[id]/page.tsx`, `about/`, `contact/`, `faq/`, `help/`, `privacy-policy/`, `terms/`).
- **SEO & Agentic Docs Routes:** `src/app/sitemap.ts`, `src/app/server-sitemap.xml/route.ts`, `src/app/robots.txt/route.ts` (allows `/`, `/api/og`, `/llms.txt`, `/llms-full.txt`; disallows `/api/`), `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`, and `src/components/AgenticSupport.tsx` (`navigator.modelContext` WebMCP registration for 5 tools: `create_collaboration_room`, `join_collaboration_room`, `list_supported_languages`, `execute_code`, `get_platform_info`).
- `src/app/api/execute/route.ts`, `src/lib/codeExecution.ts`, & `src/lib/executeRateLimit.ts` — Server-side code execution (`POST /api/execute`) with Zod schema allowlist (15 languages, 100KB cap), per-IP sliding-window rate limiting (`30 req/min`, `429` + `Retry-After`), `isValidPistonUrl()` SSRF guard, and routing to `PISTON_API_URL` (when set) or Codapi / Wandbox / Kotlin Playground. Keep rate-limit helpers in `src/lib/executeRateLimit.ts` (never export non-HTTP helpers from `route.ts`).
- `src/app/api/health/route.ts` — Checks reachability of `NEXT_PUBLIC_SOCKET_URL` with `Cache-Control: no-store` and sanitized error output.
- `src/app/api/og/route.tsx` — Dynamic monochrome Open Graph image generator (`1200x630`, Edge runtime).
- `src/components/CodeEditor.tsx` — Core Monaco editor (`h-[calc(100dvh-3.5rem)]`, responsive minimap toggle via `useIsMobile`), language selector (15 languages), `/api/execute` integration, debounced sync (300ms), keyboard shortcuts, and resizable editor/output panes.
- `src/components/RoomPageClient.tsx` — Room shell mounting `<SocketProvider>`, `<Toaster />`, `Header`, `CodeEditor`, and `useRoomUserCount`.
- `src/components/Header.tsx`, `src/components/CommandPalette.tsx`, `src/components/RoomInfo.tsx`, `src/components/ShareRoomButton.tsx` — Global sticky header (`About`, `FAQ`, `Contact`, `How to use?`, `Open Editor`, `Quick Launch` `⌘K` portal dialog, `ThemeToggle`, and 21st.dev-inspired `RoomInfo` drawer + one-click `ShareRoomButton`).
- `src/components/home/` — Modular landing page sections (`HeroRoomLauncher`, `HeroIdePreview`, `LanguageMarquee`, `MetricsStrip`, `HowItWorksSection` with `public/images/collab-walkthrough.jpg`, `FeatureSection` + `SpotlightCard`, `SpotlightComparisonSection`, `ContentSection`, `BlogSection` + `src/data/blogSummaries.ts` lazy-loading `src/data/blogPosts.ts`, `LazyAnimatedShowcase`, `FAQSection`, `CallToActionSection` + `InstantRoomButton`).
- `src/components/AdSense.tsx` & `src/components/ConnectionStatus.tsx` — `AdSense` loads on allowed content routes only after user interaction (`lazyOnload`); `ConnectionStatus` polls `/api/health` only on room routes (zero polling/console errors on marketing pages).
- `src/context/SocketContext.tsx` & `src/hooks/` — Singleton Socket.IO client (`autoConnect: false`, `reconnectionAttempts: 5`) pointed at `NEXT_PUBLIC_SOCKET_URL` (defaults to `http://localhost:3001`).
- `src/components/ui/` — shadcn/ui primitives (Radix UI, Tailwind v4, CVA, `recharts` v3 in `chart.tsx`, `react-resizable-panels` v4 in `resizable.tsx`).
- `src/lib/metaData.ts` — Metadata, canonical URLs, `/api/og` previews, and JSON-LD schema helpers.
- `socket-server/index.js` — Express + Socket.IO server (`PORT` env var or `3001`, `ALLOWED_ORIGINS` CORS), `Map`-backed `roomUsers` & `roomState`, `ROOM_ID_PATTERN` & `MAX_CODE_LENGTH` validation, security headers, and 10s `ROOM_CLEANUP_DELAY` cleanup timers.

## Real-Time Socket.IO Contract

Keep client (`src/components/CodeEditor.tsx`, `src/hooks/`) and server (`socket-server/index.js`) event names and payloads aligned:

- **Client → Server:** `join-room` (`roomId`), `leave-room` (`roomId`), `code-change` (`{ roomId, code }`), `language-change` (`{ roomId, language }`)
- **Server → Client:** `room-state` (`{ code, language }`), `code-update` (`code`), `language-update` (`language`), `user-joined` (`{ userId }`), `user-left` (`socketId`), `user-count` (`number`)

## Code, Performance, Security & Accessibility Conventions

- **TypeScript:** `strict: true`, `moduleResolution: "bundler"`, path alias `@/*` → `./src/*`.
- **Formatting (`.prettierrc`):** `semi: true`, `singleQuote: true`, `tabWidth: 2`, `trailingComma: "all"`, `printWidth: 100`.
- **Theme, WCAG 2.1/2.2 AA & UI:**
  - High-contrast black-and-white monochrome palette (`#fafafa`/`#ffffff`/`#09090b` light; `#000000`/`#111113`/`#ffffff` dark) with solid `bg-card` surfaces and custom red scrollbar + `.cv-auto` (`content-visibility: auto`) + `@media (prefers-reduced-motion: reduce)` in `src/app/globals.css`.
  - Maintain single `<main id="main-content">` landmark + skip link in `layout.tsx`, monotonic heading hierarchy (`h1 -> h2 -> h3`), valid ARIA tab/dialog/live-region roles, and `<h1 className="sr-only">` in `RoomPageClient.tsx`.
  - Use `lucide-react` v1 for UI icons; use `react-icons/fa` for brand icons (`FaGithub`, `FaLinkedin`, `FaTwitter`).
  - `src/components/ui/resizable.tsx` wraps `react-resizable-panels` v4 (`Group`, `Panel`, `Separator`). Use `orientation` (not `direction`) on `ResizablePanelGroup`, and explicit unit strings like `"70%"` / `"30%"` for percentage sizes.
- **Performance Guardrails (Lighthouse 90–100):**
  - Keep `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/loading.tsx`, `src/app/not-found.tsx`, `AppLayout.tsx`, `LanguageMarquee.tsx`, `FeatureSection.tsx`, `FAQSection.tsx`, and `CallToActionSection.tsx` as Server Components (or free of `framer-motion` / `gsap` / `embla-carousel` / `SocketProvider` on the `/` initial load).
  - Keep `<html className="dark">` + synchronous `localStorage` script in `layout.tsx` to avoid SSR theme FOUC and LCP resets, and `display: 'optional'` on `Geist` / `Geist_Mono`.
- **Security Hardening:**
  - Keep security headers & CSP in `next.config.ts`, `ROOM_ID_PATTERN` (`/^[a-zA-Z0-9_-]{1,64}$/`) validation on room pages (`notFound()` on invalid IDs) and WebMCP inputs, `sanitizeBlogHtml()` in `BlogSection.tsx`, and `Cache-Control: no-store` on `/api/execute` and `/api/health`.
- **Next.js 16:**
  - `next lint` was removed in Next.js 16; use `npm run lint` (`eslint .`) with `eslint.config.mjs`.
  - Keep `images.remotePatterns` in `next.config.ts` (avoid deprecated `images.domains`).
  - Only export HTTP handlers and Next.js route configs from App Router `route.ts` files.
- **Environment Variables:** `NEXT_PUBLIC_SOCKET_URL` (client/API health check), `PORT` & `ALLOWED_ORIGINS` (socket server), optional `PISTON_API_URL` & `PISTON_API_KEY` (custom execution backend), `VERCEL` (gates Vercel telemetry scripts). Never commit or expose `.env` secrets.

## Verification Checklist

Before finishing any code change:
1. Run `npx tsc --noEmit` (must pass with 0 errors).
2. Run `npm run lint` (must pass with 0 errors).
3. Run `npm run test:coverage` (covers `llms.test.ts`, `seo.test.ts`, `codeExecution.test.ts`, `route.test.ts`; add/update tests for new logic).
4. Run `npx next build --webpack` (or `npm run build`) when environment has outbound access to Google Fonts.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
