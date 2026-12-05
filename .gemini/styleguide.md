# LiveCodeShare Style Guide

## TypeScript & Imports

- Follow `tsconfig.json` (`strict: true`, `moduleResolution: "bundler"`). Avoid `any`; type Socket.IO payloads and component props explicitly.
- Use the `@/*` path alias for imports inside `src/`.
- Follow `.prettierrc`: semicolons, single quotes, 2-space indentation, trailing commas (`all`), and 100-char print width.

## Next.js App Router & React 19

- Keep `src/app/**/page.tsx` and `src/app/layout.tsx` as Server Components so `Metadata` and `Viewport` exports work cleanly.
- Add `'use client'` only to interactive leaves or dedicated `*Client.tsx` wrappers.
- Use `images.remotePatterns` in `next.config.ts` instead of `images.domains`.
- Avoid calling `next/head` or legacy Pages Router helpers; use `src/lib/metaData.ts` or `JsonLdScript` from `next-seo`.

## UI Components & Styling

- Reuse primitives from `src/components/ui/` and merge Tailwind classes with `cn()` from `@/lib/utils`.
- Import UI icons from `lucide-react` and social/brand icons from `react-icons/fa`.
- For `src/components/ui/resizable.tsx` (`react-resizable-panels` v4), pass `orientation` on `ResizablePanelGroup` and percentage strings (e.g., `"70%"`) on `ResizablePanel`.

## Socket.IO Server (`socket-server/index.js`)

- Preserve graceful cleanup timers (`ROOM_CLEANUP_DELAY`) and room state initialization defaults (`{ code: '', language: 'javascript' }`).
- Broadcast updates with `socket.to(roomId).emit(...)` so senders do not overwrite their own local editor cursor state.
