# LiveCodeShare Workspace Context

This workspace uses root [GEMINI.md](../GEMINI.md) and [AGENTS.md](../AGENTS.md) as the primary architecture and command references.

## AI Workflow Preferences

- Always verify TypeScript (`npx tsc --noEmit`) and ESLint (`npm run lint`) after code edits.
- When modifying real-time collaboration features, inspect both `socket-server/index.js` and client hooks/components (`src/context/SocketContext.tsx`, `src/components/CodeEditor.tsx`, `src/hooks/useRoomUserCount.ts`).
- Check [styleguide.md](./styleguide.md) when creating components, hooks, or PR changes.
