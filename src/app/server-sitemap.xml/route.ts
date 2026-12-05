// src/app/server-sitemap.xml/route.ts
import { getServerSideSitemap, ISitemapField } from 'next-sitemap';

export async function GET() {
  const now = new Date().toISOString();
  const showcaseRooms = [
    { id: 'demo', priority: 0.9, changefreq: 'weekly' as const },
    { id: '1', priority: 0.6, changefreq: 'weekly' as const },
    { id: '2', priority: 0.6, changefreq: 'weekly' as const },
  ];

  const roomEntries: ISitemapField[] = showcaseRooms.map((room) => ({
    loc: `https://livecodeshare.vercel.app/room/${room.id}`,
    lastmod: now,
    changefreq: room.changefreq,
    priority: room.priority,
  }));

  return getServerSideSitemap(roomEntries);
}
