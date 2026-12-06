# 🔐 Security Policy

This document outlines the security policy for the [LiveCodeShare](https://github.com/IamJayPrakash/liveCodeShare) project. We are committed to ensuring the safety and integrity of our users and contributors.

---

## 📌 Supported Versions

The following versions of **Next.js** and **Node.js** are currently supported for security updates in **LiveCodeShare**:

| Technology | Version            | Supported |
|------------|--------------------|-----------|
| Next.js    | 16.x               | ✅ Yes    |
| Next.js    | <= 15.x            | ❌ No     |
| Node.js    | 26.x (Active LTS)  | ✅ Yes    |
| Node.js    | 24.x / 22.x (LTS)  | ✅ Yes    |
| Node.js    | <= 20.x (EOL/min)  | ❌ No     |

> 💡 Note: We recommend running **Node.js 26 Active LTS** (`>=20.9.0` minimum required by Next.js 16) and the latest **Next.js 16.x** release for optimal security and performance.

## 🛡️ Implemented Security Controls

- **HTTP Security Headers (`next.config.ts`)**: Enforces `Content-Security-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- **Code Execution Hardening (`src/app/api/execute/route.ts`, `src/lib/codeExecution.ts`, `src/lib/executeRateLimit.ts`)**: Zod-validated language allowlists, `isValidPistonUrl()` SSRF protection (blocks loopback/private/metadata targets and non-HTTPS remotes), and per-client IP rate limiting (`30` requests/minute).
- **Room & WebSocket Safety (`src/lib/roomId.ts`, `socket-server/index.js`)**: `ROOM_ID_PATTERN` validation, `Map`-based room state (mitigating prototype pollution), `ALLOWED_ORIGINS` CORS enforcement, payload size/rate guards, and timed cleanup of empty rooms.
- **HTML Sanitization (`src/lib/sanitizeHtml.ts`)**: `sanitizeBlogHtml()` strips unsafe tags, event handlers, and dangerous URI schemes before rendering article markup.

---

## 🛡️ Reporting a Vulnerability

If you discover a security vulnerability in **LiveCodeShare**, please follow the steps below to report it responsibly:

- **📧 Email**: Report details to [jayprakash.dev@gmail.com](mailto:iammrjayprakash@gmail.com)
- **⏱️ Response Time**: Expect a reply within **48 hours**
- **🔍 Review Process**:
  - Your report will be acknowledged promptly
  - If validated, we’ll develop and release a patch quickly
  - You’ll be kept updated throughout the process

> We encourage responsible disclosure and ensure confidentiality until a fix is available.

Thank you for helping keep **LiveCodeShare** secure and reliable! 🙌
