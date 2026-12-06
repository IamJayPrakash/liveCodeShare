<h1 align="center">🚀 LiveCodeShare</h1>
<p align="center">
  <a href="https://livecodeshare.vercel.app/room/1"><img src="https://img.shields.io/badge/Live-Demo-orange?style=for-the-badge&logo=vercel" alt="Live Demo" /></a>
  <a href="https://github.com/IamJayPrakash/liveCodeShare/actions/workflows/ci.yml"><img src="https://img.shields.io/badge/CI-Build-pink?style=for-the-badge&logo=githubactions" alt="CI Status" /></a>
  <a href="https://github.com/IamJayPrakash/liveCodeShare/actions/workflows/test.yml"><img src="https://img.shields.io/badge/Tests-Passing-brightgreen?style=for-the-badge&logo=jest" alt="Tests" /></a>
  <a href="https://coveralls.io/github/IamJayPrakash/liveCodeShare?branch=main"><img src="https://img.shields.io/coveralls/IamJayPrakash/liveCodeShare/main?style=for-the-badge" alt="Coverage" /></a>
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT License" />
</p>

<p align="center"><em>Collaborate on code live with beautiful animations and smooth transitions.</em></p>

---

## 🔥 Features

<p align="center">
  <!-- Real-time collaboration GIF -->
  <img src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif" alt="Real-time Collaboration" width="50%" />
</p>

- **Real-Time Collaboration**: Bi-directional code and language sync via [Socket.IO](https://socket.io/) and an Express 5 WebSocket server.
- **Monaco Code Editor**: Powered by [Monaco Editor](https://microsoft.github.io/monaco-editor/) with syntax highlighting across 15 programming languages.
- **Server-Side Code Execution**: Run code via `/api/execute` (Codapi, Wandbox, Kotlin Playground, or optional self-hosted `PISTON_API_URL`) with Zod validation, SSRF protection, and rate limiting.
- **Zero-Signup Rooms & Room Details Drawer**: Instant room creation (`HeroRoomLauncher`, `CommandPalette` `⌘K`), shareable links, and a `RoomInfo` drawer displaying live collaborator counts and room metadata.
- **Monochrome Accessible UI**: High-contrast light & dark monochrome theme with [next-themes](https://github.com/pacocoursey/next-themes), WCAG 2.1/2.2 AA contrast, and custom red scrollbar styling.
- **SEO & Agentic Support**: Dynamic `/sitemap.xml`, `/server-sitemap.xml`, `/robots.txt`, `/api/og`, `/llms.txt`, `/llms-full.txt`, JSON-LD schemas, and 5 WebMCP tools via `AgenticSupport`.
- **Toast Notifications**: Instant feedback using [Sonner](https://sonner.vercel.app/).

---

## 🛠️ Tech Stack & Tools

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.0-black?style=for-the-badge&logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.3.1-black?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.5-blue?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-5.9.3-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Monaco_Editor-4.7.0-magenta?style=for-the-badge&logo=microsoft" alt="Monaco Editor" />
  <img src="https://img.shields.io/badge/Socket.IO-4.8.4-white?style=for-the-badge&logo=socket.io" alt="Socket.IO" />
  <img src="https://img.shields.io/badge/Express-5.3.0-black?style=for-the-badge&logo=express" alt="Express" />
  <img src="https://img.shields.io/badge/Sonner-2.0.8-teal?style=for-the-badge" alt="Sonner" />
  <img src="https://img.shields.io/badge/Zod-4.6.7-lightgrey?style=for-the-badge&logo=zod" alt="Zod" />
  <img src="https://img.shields.io/badge/Faker-10.6.0-orange?style=for-the-badge&logo=faker" alt="Faker" />
</p>

---

## 🚀 Installation

Requires **Node.js 26 Active LTS** (`>=20.9.0` minimum).

```bash
# Clone the repo
git clone https://github.com/IamJayPrakash/liveCodeShare.git
cd liveCodeShare

# Install dependencies
npm install

# Setup environment variables in .env (project root):
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
# Optional WebSocket server CORS allowlist & port:
# ALLOWED_ORIGINS=http://localhost:3000
# PORT=3001
# Optional self-hosted Piston execution backend:
# PISTON_API_URL=https://your-piston-host/api/v2/execute
# PISTON_API_KEY=your-secret

# Start the WebSocket collaboration server (http://localhost:3001)
npm run dev:socket

# Start the Next.js development server (http://localhost:3000) in another terminal
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🤝 Contributing

1. Fork the repository 🔀
2. Create a feature branch: `git checkout -b feature/YourFeatureName`
3. Implement your feature and write tests 🧪
4. Commit changes with clear messages 💬
5. Push to your fork: `git push origin feature/YourFeatureName`
6. Open a Pull Request and wait for review 🚀

![Alt](https://repobeats.axiom.co/api/embed/3a5680a77e2785974c42df953cd1b7b042ad5df4.svg "Repobeats analytics image")


See [Code of Conduct](.github/CODE_OF_CONDUCT.md) for community guidelines.

---

## 🧪 Testing & Linting

```bash
# Typecheck, lint, and format
npx tsc --noEmit
npm run lint
npm run format

# Run tests
npm run test
npm run test:coverage

# Production build
npm run build
```

---

## 📄 License

<p align="center">
  <!-- Demo animation GIF -->
  <img src="https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif" alt="LiveCodeShare Demo" width="80%" />
</p>

---

<p align="center">Happy coding with <strong>LiveCodeShare</strong>! 🚀</p>
