# LiveCodeShare Style Guide

## TypeScript & Imports

- Follow `tsconfig.json` (`strict: true`, `moduleResolution: "bundler"`). Avoid `any`; type Socket.IO payloads and component props explicitly.
- Use the `@/*` path alias for imports inside `src/`.
- Follow `.prettierrc`: semicolons, single quotes, 2-space indentation, trailing commas (`all`), and 100-char print width.

## Next.js App Router, Performance & React 19

- Keep `src/app/**/page.tsx`, `src/app/layout.tsx`, `src/app/loading.tsx`, `src/app/not-found.tsx`, and `src/components/layout/AppLayout.tsx` as Server Components free of `framer-motion`, `gsap`, and `SocketProvider`.
- Keep route `route.ts` files limited to Next.js HTTP handlers and config exports; place shared helpers (such as `executeRateLimit.ts`) in `src/lib/`.
- Add `'use client'` only to interactive leaves (`HeroRoomLauncher`, `CommandPalette`, `HowItWorksSection`, `RoomPageClient`, `CodeEditor`) or dedicated `*Client.tsx` wrappers.
- Use `images.remotePatterns` in `next.config.ts` instead of `images.domains`.
- Avoid calling `next/head` or legacy Pages Router helpers; use `src/lib/metaData.ts` (`manifest: '/site.webmanifest'`, `/api/og` previews) or `JsonLdScript` from `next-seo`.

## UI, Accessibility & Security

- Maintain the high-contrast black-and-white monochrome palette (`--background`, `--foreground`, solid `bg-card`, custom red scrollbar + `.cv-auto` + `prefers-reduced-motion` in `src/app/globals.css`).
- Ensure WCAG 2.1/2.2 AA compliance: single `<main id="main-content">`, monotonic heading levels (`h1 -> h2 -> h3`), keyboard-accessible modals (`role="dialog"`, `Escape`, focus restore) and tabs (`aria-controls`, `role="tabpanel"`), and ≥ 4.5:1 contrast.
- Reuse primitives from `src/components/ui/` and merge Tailwind classes with `cn()` from `@/lib/utils`.
- Import UI icons from `lucide-react` and social/brand icons from `react-icons/fa`.
- For `src/components/ui/resizable.tsx` (`react-resizable-panels` v4), pass `orientation` on `ResizablePanelGroup` and percentage strings (e.g., `"70%"`) on `ResizablePanel`.
- Validate room IDs against `/^[a-zA-Z0-9_-]{1,64}$/` and keep CSP/security headers in `next.config.ts` aligned with external scripts/fonts.

## Socket.IO Server (`socket-server/index.js`)

- Store `roomUsers` and `roomState` in `Map` instances (preventing prototype pollution) and enforce `ROOM_ID_PATTERN`, `ALLOWED_LANGUAGES`, and `MAX_CODE_LENGTH`.
- Preserve graceful cleanup timers (`ROOM_CLEANUP_DELAY`) and room state initialization defaults (`{ code: '', language: 'javascript' }`).
- Broadcast updates with `socket.to(roomId).emit(...)` so senders do not overwrite their own local editor cursor state.
