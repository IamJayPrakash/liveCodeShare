# CLAUDE.md

This file provides guidance to Claude Code (`claude.ai/code`) when working in **LiveCodeShare**.

See [AGENTS.md](./AGENTS.md) for the full project architecture, Socket.IO event contract, security/WCAG guardrails, and performance conventions.

## Quick Reference

```bash
npm run dev                 # Next.js 16 frontend (http://localhost:3000)
npm run dev:socket          # Express + Socket.IO server (http://localhost:3001)
npx tsc --noEmit            # Typecheck (strict mode)
npm run lint                # ESLint 9 flat config (eslint .)
npm run format              # Prettier
npm run test:coverage       # Jest (--passWithNoTests)
npx next build --webpack    # Production build (dynamic sitemaps/robots/llms via App Router)
```

## Key Implementation Rules

1. **Two-process architecture:** Keep collaboration events synchronized between `socket-server/index.js` (`Map`-backed room storage, CORS `ALLOWED_ORIGINS`, `ROOM_ID_PATTERN`) and `src/components/CodeEditor.tsx` / `src/context/SocketContext.tsx` / `src/hooks/`. Keep `<SocketProvider>` and `<Toaster />` inside `RoomPageClient.tsx` rather than `layout.tsx`.
2. **Next.js 16 App Router:** Route `page.tsx` files export `Metadata` cleanly; only export HTTP handlers and Next.js config constants from `route.ts` files (keep shared helpers like `executeRateLimit.ts` in `src/lib/`).
3. **Performance & Landing Path:** Keep `src/app/page.tsx`, `src/app/loading.tsx`, `src/app/not-found.tsx`, `AppLayout.tsx`, `LanguageMarquee.tsx`, `FeatureSection.tsx`, `FAQSection.tsx`, and `CallToActionSection.tsx` free of `framer-motion`, `gsap`, and `embla-carousel-react`.
4. **Upgraded UI library APIs:**
   - `lucide-react` v1 does not export brand icons; import brand icons from `react-icons/fa`.
   - `react-resizable-panels` v4 uses `Group`/`Separator`, `orientation` instead of `direction`, and `"70%"` string sizes instead of numeric percentages.
   - `recharts` v3 types in `src/components/ui/chart.tsx` use `TooltipContentProps` and `DefaultLegendContentProps`.
5. **Styling & Accessibility:** Tailwind CSS v4 via `@tailwindcss/postcss` (`postcss.config.mjs`), monochrome black-and-white tokens + custom red scrollbar in `src/app/globals.css`, single `<main id="main-content">` landmark, monotonic headings, and WebMCP tools in `src/components/AgenticSupport.tsx`.
6. **Never skip verification:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run test:coverage` after changes, plus `npx next build --webpack` when verifying production builds.
