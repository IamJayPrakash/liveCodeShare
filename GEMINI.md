# GEMINI.md

Project instructions for Gemini CLI and Antigravity in **LiveCodeShare**.

## Stack & Layout

- **Runtime & Frontend:** Node.js 26 Active LTS (min `>=20.9.0`), Next.js 16 (`16.5.x`, App Router), React 19, TypeScript 5.9 (`strict: true`, `@/*` → `./src/*`), Tailwind CSS v4, shadcn/ui (`src/components/ui/`), Monaco Editor (`@monaco-editor/react`).
- **Backend:** Express 5 + Socket.IO ESM server at `socket-server/index.js` (`PORT` defaults to `3001`, `ALLOWED_ORIGINS` CORS, `Map` room state, `GET /health`).
- **Execution & Agentic APIs:** `/api/execute` (`src/lib/codeExecution.ts` + `src/lib/executeRateLimit.ts`), `/llms.txt`, `/llms-full.txt`, `AgenticSupport.tsx` (WebMCP), `/robots.txt`, `/sitemap.xml`, `/server-sitemap.xml`, `/api/og`.
- **Config:** `next.config.ts` (CSP & security headers), `eslint.config.mjs` (ESLint 9 flat config), `tsconfig.json`, `jest.config.js`, `.prettierrc`.

## Essential Commands

- Dev frontend: `npm run dev`
- Dev socket server: `npm run dev:socket`
- Typecheck: `npx tsc --noEmit`
- Lint: `npm run lint` (`eslint .`)
- Format: `npm run format`
- Tests: `npm run test:coverage`
- Build: `npm run build` (or `npx next build --webpack`)

## Core Guardrails

- Keep Socket.IO events consistent across `socket-server/index.js` and `src/` (`join-room`, `leave-room`, `room-state`, `code-change`, `code-update`, `language-change`, `language-update`, `user-joined`, `user-left`, `user-count`).
- Use `lucide-react` v1 for standard icons and `react-icons/fa` for brand icons.
- Use `react-resizable-panels` v4 conventions (`orientation`, percentage strings like `"70%"`) in `CodeEditor.tsx` and `src/components/ui/resizable.tsx`.
- Keep `src/app/page.tsx`, `src/app/loading.tsx`, `src/app/not-found.tsx`, `AppLayout.tsx`, and root landing sections free of heavy client runtimes (`framer-motion`, `gsap`, `SocketProvider`, `Toaster`) to preserve 90–100 Lighthouse scores and monochrome WCAG 2.1/2.2 AA compliance.
- See `AGENTS.md` and `.gemini/styleguide.md` for full conventions, security checks, and verification steps.
