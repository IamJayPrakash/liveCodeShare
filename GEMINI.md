# GEMINI.md

Project instructions for Gemini CLI and Antigravity in **LiveCodeShare**.

## Stack & Layout

- **Frontend:** Next.js 16 (App Router, Turbopack), React 19, TypeScript (`strict: true`, `@/*` → `./src/*`), Tailwind CSS v4, shadcn/ui (`src/components/ui/`), Monaco Editor (`@monaco-editor/react`).
- **Backend:** Express + Socket.IO ESM server at `socket-server/index.js` (`PORT` defaults to `3001`, health endpoint `GET /health`).
- **Config:** `next.config.ts`, `eslint.config.mjs` (ESLint 9 flat config), `tsconfig.json` (`moduleResolution: "bundler"`), `jest.config.js`, `.prettierrc`.

## Essential Commands

- Dev frontend: `npm run dev`
- Dev socket server: `npm run dev:socket`
- Typecheck: `npx tsc --noEmit`
- Lint: `npm run lint` (`eslint .`)
- Format: `npm run format`
- Tests: `npm run test:coverage`
- Build: `npm run build`

## Core Guardrails

- Keep Socket.IO events consistent across `socket-server/index.js` and `src/` (`join-room`, `leave-room`, `room-state`, `code-change`, `code-update`, `language-change`, `language-update`, `user-joined`, `user-left`, `user-count`).
- Use `lucide-react` v1 for standard icons and `react-icons/fa` for brand icons.
- Use `react-resizable-panels` v4 conventions (`orientation`, percentage strings like `"70%"`) in `CodeEditor.tsx` and `src/components/ui/resizable.tsx`.
- Keep `src/app/**/page.tsx` as Server Components for Next.js `Metadata` exports and isolate browser/socket/Monaco logic in `'use client'` components.
- See `AGENTS.md` and `.gemini/styleguide.md` for full conventions and verification steps.
