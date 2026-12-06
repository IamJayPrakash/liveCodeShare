# LiveCodeShare Workspace Context

This workspace uses root [GEMINI.md](../GEMINI.md) and [AGENTS.md](../AGENTS.md) as the primary architecture and command references.

## AI Workflow Preferences

- Always verify TypeScript (`npx tsc --noEmit`), ESLint (`npm run lint`), and Jest (`npm run test:coverage`) after code edits.
- When modifying real-time collaboration features, inspect `socket-server/index.js`, `src/context/SocketContext.tsx`, `src/components/RoomPageClient.tsx`, `src/components/CodeEditor.tsx`, and `src/hooks/useRoomUserCount.ts`.
- Keep `/llms.txt`, `/llms-full.txt`, and `src/components/AgenticSupport.tsx` synchronized whenever routes, execution APIs, or WebMCP tools change.
- Check [styleguide.md](./styleguide.md) when creating components, hooks, or PR changes.
