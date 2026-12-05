import { NextResponse } from 'next/server';

const BASE_URL = 'https://livecodeshare.vercel.app';

export function GET() {
  const content = `# LiveCodeShare

> Real-time collaborative code editor and browser IDE powered by Monaco Editor, Socket.IO room synchronization, and cloud code execution across 15 programming languages with zero setup.

LiveCodeShare lets developers, interviewers, and educators create instant shareable rooms, write code together in real time, and run snippets directly in the browser without creating an account.

## Documentation for AI Agents

- [Full LLM Documentation](${BASE_URL}/llms-full.txt): Complete reference covering routes, API schemas, Socket.IO protocol, supported languages, keyboard shortcuts, and self-hosting.

## Primary Pages

- [Home / Room Launcher](${BASE_URL}/): Create an instant collaboration room or join an existing room by ID.
- [Collaboration Room](${BASE_URL}/room/demo): Real-time Monaco editor room with live output console, language switcher, copy, download, and share controls.
- [How to Use](${BASE_URL}/help): Three-step guide to creating rooms, inviting collaborators, and running code live.
- [FAQ](${BASE_URL}/faq): Answers on room capacity, privacy, supported languages, and session persistence.
- [About](${BASE_URL}/about): Mission, architecture overview, and open-source project details.
- [Contact](${BASE_URL}/contact): Support form, email, GitHub issues, and maintainer links.

## API Endpoints

- [Execute Code](${BASE_URL}/api/execute): \`POST\` \`{ "language": string, "code": string }\` — Runs code in 15 supported languages via configured Piston or Codapi / Wandbox / Kotlin Playground sandboxes.
- [Socket Health](${BASE_URL}/api/health): \`GET\` — Checks reachability of the real-time WebSocket collaboration server.
- [Open Graph Image](${BASE_URL}/api/og): \`GET\` — Generates dynamic Open Graph preview images.

## Supported Runnable Languages

- JavaScript, TypeScript, Python, Java, C++, C, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, Scala, R

## Optional

- [Privacy Policy](${BASE_URL}/privacy-policy): Data handling, temporary session memory, and cookie notice.
- [Terms of Service](${BASE_URL}/terms): Terms governing usage of LiveCodeShare.
- [Sitemap](${BASE_URL}/sitemap.xml): XML sitemap of public pages.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
