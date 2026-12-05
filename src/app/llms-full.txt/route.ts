import { NextResponse } from 'next/server';

const BASE_URL = 'https://livecodeshare.vercel.app';

export function GET() {
  const content = `# LiveCodeShare — Complete Reference for LLMs & AI Agents

> Real-time collaborative code editor and cloud execution environment built with Next.js 16, React 19, Monaco Editor, Tailwind CSS v4, and a Socket.IO collaboration server.

Canonical URL: ${BASE_URL}
Repository: https://github.com/IamJayPrakash/liveCodeShare
Summary Index: ${BASE_URL}/llms.txt

---

## 1. Platform Overview

LiveCodeShare allows developers, technical interviewers, mentors, and students to collaborate on code in real time without accounts or local setup:

- **Zero-Setup Rooms:** Generate an 8-character room ID or enter an existing room ID at \`${BASE_URL}/\`, or navigate directly to \`${BASE_URL}/room/{roomId}\` (also accessible via \`${BASE_URL}/{roomId}\`).
- **Monaco Editor:** Full VS Code editing experience in the browser with syntax highlighting, IntelliSense, multicursor editing, word wrap, minimap, and code folding.
- **Real-Time Synchronization:** Keystrokes are debounced (300ms) and synced across connected room participants via Socket.IO WebSockets. Language changes are synced in real time.
- **Cloud Code Execution:** Run code from the editor toolbar or with \`Ctrl/Cmd + Enter\` via \`POST /api/execute\`.
- **Light & Dark Modes:** Built-in accessible Light, Dark, and System theme switching persisted to \`localStorage\` (\`livecode-theme\`).

---

## 2. Public Routes & Navigation

| Route | Purpose |
| :--- | :--- |
| \`/\` | Landing page with instant "Create a New Room" and "Join Room" form, feature overview, developer blog articles, and FAQ |
| \`/room/[id]\` | Collaborative room containing the Room Header (Room ID, active user count, Share button, Room Info drawer, Theme toggle) and resizable Monaco Editor + Output Console |
| \`/[id]\` | Shorthand room route resolving to the same collaborative room shell |
| \`/help\` | Step-by-step usage guide |
| \`/faq\` | Frequently asked questions |
| \`/about\` | Project mission, architecture, and open-source details |
| \`/contact\` | Contact form and GitHub/LinkedIn/Email support channels |
| \`/privacy-policy\` | Privacy and temporary session storage policy |
| \`/terms\` | Terms of service |
| \`/llms.txt\` | Concise LLM-readable site index (llmstxt.org format) |
| \`/llms-full.txt\` | Full LLM-readable documentation (this file) |

---

## 3. Supported Runnable Languages (15)

| Language ID | Display Name | File Extension | Default Execution Provider |
| :--- | :--- | :--- | :--- |
| \`javascript\` | JavaScript | \`.js\` | Wandbox (\`nodejs-20.17.0\`) |
| \`typescript\` | TypeScript | \`.ts\` | Codapi (fallback: Wandbox) |
| \`python\` | Python | \`.py\` | Codapi (fallback: Wandbox) |
| \`java\` | Java | \`.java\` | Codapi |
| \`cpp\` | C++ | \`.cpp\` | Codapi (fallback: Wandbox) |
| \`c\` | C | \`.c\` | Codapi (fallback: Wandbox) |
| \`csharp\` | C# | \`.cs\` | Codapi (fallback: Wandbox) |
| \`go\` | Go | \`.go\` | Codapi (fallback: Wandbox) |
| \`rust\` | Rust | \`.rs\` | Codapi (fallback: Wandbox) |
| \`php\` | PHP | \`.php\` | Codapi (fallback: Wandbox) |
| \`ruby\` | Ruby | \`.rb\` | Codapi (fallback: Wandbox) |
| \`swift\` | Swift | \`.swift\` | Codapi (fallback: Wandbox) |
| \`kotlin\` | Kotlin | \`.kt\` | Codapi (fallback: Kotlin Playground) |
| \`scala\` | Scala | \`.scala\` | Wandbox (or \`PISTON_API_URL\` when configured) |
| \`r\` | R | \`.r\` | Wandbox (\`r-4.4.1\`) |

When \`PISTON_API_URL\` (and optional \`PISTON_API_KEY\`) is configured on the server, all 15 languages route to the configured Piston-compatible endpoint first.

---

## 4. Keyboard Shortcuts (Inside Room Editor)

- **Run Code:** \`Ctrl + Enter\` (Windows/Linux) or \`Cmd + Enter\` (macOS)
- **Download File:** \`Ctrl + S\` (Windows/Linux) or \`Cmd + S\` (macOS)
- **Copy Code:** \`Ctrl + Shift + C\` (Windows/Linux) or \`Cmd + Shift + C\` (macOS)

---

## 5. REST API Contracts

### \`POST /api/execute\`

Executes source code server-side with a 15-second upstream timeout.

**Request Body (\`application/json\`):**
\`\`\`json
{
  "language": "python",
  "code": "print(\\"Hello, World!\\")"
}
\`\`\`

- \`language\` (string, required): One of the 15 supported language IDs.
- \`code\` (string, required): Non-blank source code up to 100,000 characters.

**Response (\`200 OK\`):**
\`\`\`json
{
  "ok": true,
  "stdout": "Hello, World!\\n",
  "stderr": "",
  "provider": "codapi"
}
\`\`\`

On validation error (\`400\`) or execution failure, \`ok\` is \`false\` and \`error\` / \`stderr\` describe the cause.

### \`GET /api/health\`

Checks reachability of the configured Socket.IO server (\`NEXT_PUBLIC_SOCKET_URL\`, defaulting to \`http://localhost:3001\`).

**Response (\`200 OK\` or \`503 Service Unavailable\`):**
\`\`\`json
{
  "status": "healthy",
  "message": "Socket server is reachable"
}
\`\`\`

---

## 6. Real-Time Socket.IO Protocol

The standalone WebSocket server (\`socket-server/index.js\`) manages rooms in memory and schedules cleanup 10 seconds (\`ROOM_CLEANUP_DELAY = 10000\`) after the last participant leaves.

- **Client → Server:**
  - \`join-room\` (\`roomId: string\`)
  - \`leave-room\` (\`roomId: string\`)
  - \`code-change\` (\`{ roomId: string, code: string }\`)
  - \`language-change\` (\`{ roomId: string, language: string }\`)
- **Server → Client:**
  - \`room-state\` (\`{ code: string, language: string }\`)
  - \`code-update\` (\`code: string\`)
  - \`language-update\` (\`language: string\`)
  - \`user-joined\` (\`{ userId: string }\`)
  - \`user-left\` (\`socketId: string\`)
  - \`user-count\` (\`count: number\`)

---

## 7. Agentic Browser Integration (WebMCP & DOM Attributes)

For AI browser agents interacting with the UI:

- **WebMCP (\`navigator.modelContext\`):** When supported by desktop or mobile agentic browsers (\`registerTool\` / \`provideContext\`), LiveCodeShare registers tools:
  - \`create_collaboration_room\` — Generates a room ID and navigates to \`/room/{roomId}\`.
  - \`join_collaboration_room\` — Validates and navigates to \`/room/{roomId}\` for a provided \`roomId\`.
  - \`list_supported_languages\` — Returns the 15 supported runnable language identifiers.
  - \`execute_code\` — Compiles and executes source code across any of the 15 supported languages via \`POST /api/execute\`.
  - \`get_platform_info\` — Returns platform routes, documentation URLs, and supported runtimes.
- **Action Attributes:** Primary room launcher controls carry \`data-agent-action="create-room"\`, \`data-agent-action="join-room"\`, and \`data-agent-action="try-room-now"\`.

---

## 8. Self-Hosting & Environment Variables

- \`NEXT_PUBLIC_SOCKET_URL\` — URL of the Express + Socket.IO server (default: \`http://localhost:3001\`).
- \`PORT\` — Port for \`socket-server/index.js\` (default: \`3001\`).
- \`PISTON_API_URL\` — Optional custom or self-hosted Piston \`/execute\` endpoint URL.
- \`PISTON_API_KEY\` — Optional API key forwarded as \`Authorization\` and \`X-Api-Key\` headers when \`PISTON_API_URL\` is set.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
