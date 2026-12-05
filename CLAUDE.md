# CLAUDE.md

This file provides guidance to Claude Code (`claude.ai/code`) when working in **LiveCodeShare**.

See [AGENTS.md](./AGENTS.md) for the full project architecture, Socket.IO event contract, and conventions.

## Quick Reference

```bash
npm run dev            # Next.js 16 frontend (http://localhost:3000)
npm run dev:socket     # Express + Socket.IO server (http://localhost:3001)
npx tsc --noEmit       # Typecheck (strict mode)
npm run lint           # ESLint 9 flat config (eslint .)
npm run format         # Prettier
npm run test:coverage  # Jest (--passWithNoTests)
npm run build          # Production build + next-sitemap postbuild
```

## Key Implementation Rules

1. **Two-process architecture:** Changes to collaboration events must stay synchronized between `socket-server/index.js` (plain ESM JavaScript) and `src/components/CodeEditor.tsx` / `src/context/SocketContext.tsx` / `src/hooks/`.
2. **Next.js 16 App Router:** Route `page.tsx` files export `Metadata` and delegate interactive UI to `*Client.tsx` (`'use client'`) components. Do not re-introduce `next/head` or Pages Router `NextSeo`.
3. **Upgraded UI library APIs:**
   - `lucide-react` v1 does not export brand icons; import brand icons from `react-icons/fa`.
   - `react-resizable-panels` v4 uses `Group`/`Separator`, `orientation` instead of `direction`, and `"70%"` string sizes instead of numeric percentages.
   - `recharts` v3 types in `src/components/ui/chart.tsx` use `TooltipContentProps` and `DefaultLegendContentProps`.
4. **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss` (`postcss.config.mjs`) and CSS variables in `src/app/globals.css`. Merge classes with `cn()` from `@/lib/utils`.
5. **Never skip verification:** Run `npx tsc --noEmit` and `npm run lint` after every non-trivial change, and `npm run build` / `npm run test:coverage` before wrapping up.
