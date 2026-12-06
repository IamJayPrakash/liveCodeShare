# GitHub Copilot Instructions — LiveCodeShare

LiveCodeShare is a real-time collaborative code editor combining a Next.js 16.5 App Router frontend (`src/`, React 19.3, TypeScript 5.9) with a standalone Express 5 + Socket.IO ESM server (`socket-server/index.js`) on Node.js 26 Active LTS (`>=20.9.0` minimum).

## Build & Quality Commands

- `npm run dev` — Next.js dev server (`http://localhost:3000`)
- `npm run dev:socket` — Socket.IO server via nodemon (`http://localhost:3001`)
- `npx tsc --noEmit` — TypeScript check (`strict: true`)
- `npm run lint` — ESLint 9 flat config (`eslint .`)
- `npm run format` — Prettier formatting
- `npm run test:coverage` — Jest test run (`--passWithNoTests`)
- `npm run build` — Next.js production build (`npx next build --webpack` when validating Webpack bundles)

## Conventions

- Use `@/*` path imports inside `src/` (`moduleResolution: "bundler"`).
- Keep Server Components (`src/app/**/page.tsx`) separate from `'use client'` UI components (`*Client.tsx`, `src/components/CodeEditor.tsx`). Keep `SocketProvider`, `Toaster`, and `RoomInfo` scoped inside `src/components/RoomPageClient.tsx` rather than the root layout.
- Keep `src/app/**/route.ts` strictly to HTTP method handlers plus Next.js route segment exports (place shared helpers such as `executeRateLimit.ts` in `src/lib/`).
- Keep Socket.IO events aligned between `socket-server/index.js` (`Map` room state, `ALLOWED_ORIGINS` CORS, payload/room caps) and `src/components/CodeEditor.tsx` / `src/context/SocketContext.tsx`.
- Keep `/api/execute` (`src/lib/codeExecution.ts`, `src/lib/executeRateLimit.ts`) aligned across Zod allowlists, SSRF checks (`isValidPistonUrl()`), and rate limiting (`30 req/min`).
- Preserve monochrome WCAG 2.1/2.2 AA contrast, the red custom scrollbar (`src/app/globals.css`), and synced SEO/agentic endpoints (`/llms.txt`, `/llms-full.txt`, `src/components/AgenticSupport.tsx`).
- Use `lucide-react` for general icons, `react-icons/fa` for brand icons, and `cn()` from `@/lib/utils` for Tailwind v4 class merging.
- For `src/components/ui/resizable.tsx` (`react-resizable-panels` v4), pass `orientation` and explicit string units (e.g., `"70%"`).
