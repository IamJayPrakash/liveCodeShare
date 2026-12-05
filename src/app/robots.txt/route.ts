// File: src/app/robots.txt/route.ts
import { NextResponse } from 'next/server';

// Serve robots.txt with SEO & AI crawler directives (Edge Runtime)
export const runtime = 'edge';

export function GET() {
  const content = `User-agent: *
Allow: /
Allow: /api/og
Allow: /llms.txt
Allow: /llms-full.txt
Disallow: /api/

# LLM Documentation
# https://livecodeshare.vercel.app/llms.txt
# https://livecodeshare.vercel.app/llms-full.txt

Sitemap: https://livecodeshare.vercel.app/sitemap.xml
Sitemap: https://livecodeshare.vercel.app/server-sitemap.xml
Host: livecodeshare.vercel.app
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
