/**
 * @jest-environment node
 */
import { GET as getRobotsTxt } from '@/app/robots.txt/route';
import sitemap from '@/app/sitemap';
import { GET as getServerSitemap } from '@/app/server-sitemap.xml/route';
import {
  defaultMetadata,
  generateMetadata,
  getHowToSchema,
  getOrganizationSchema,
  getSoftwareApplicationSchema,
  getWebsiteSchema,
} from '@/lib/metaData';

describe('SEO routes & metadata', () => {
  it('serves /robots.txt allowing root, llms docs, and /api/og while disallowing other /api routes', async () => {
    const res = getRobotsTxt();
    const body = await res.text();

    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/plain');
    expect(body).toContain('Allow: /');
    expect(body).toContain('Allow: /api/og');
    expect(body).toContain('Allow: /llms.txt');
    expect(body).toContain('Disallow: /api/');
    expect(body).toContain('Sitemap: https://livecodeshare.vercel.app/sitemap.xml');
    expect(body).toContain('Sitemap: https://livecodeshare.vercel.app/server-sitemap.xml');
  });

  it('includes core routes and /room/demo in sitemap()', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('https://livecodeshare.vercel.app');
    expect(urls).toContain('https://livecodeshare.vercel.app/room/demo');
    expect(urls).toContain('https://livecodeshare.vercel.app/about');
    expect(urls).toContain('https://livecodeshare.vercel.app/faq');
    expect(urls).toContain('https://livecodeshare.vercel.app/help');
    expect(urls).toContain('https://livecodeshare.vercel.app/contact');
    expect(urls).toContain('https://livecodeshare.vercel.app/terms');
    expect(urls).toContain('https://livecodeshare.vercel.app/privacy-policy');
  });

  it('serves dynamic showcase room entries from /server-sitemap.xml without duplicating /sitemap.xml pages', async () => {
    const res = await getServerSitemap();
    const xml = await res.text();

    expect(res.status).toBe(200);
    expect(xml).toContain('https://livecodeshare.vercel.app/room/demo');
    expect(xml).not.toContain('<loc>https://livecodeshare.vercel.app/about</loc>');
  });

  it('uses valid /api/og and existing icon URLs in metadata and structured schemas', () => {
    const meta = generateMetadata({
      title: 'About Us',
      description: 'Learn about LiveCodeShare',
      path: '/about',
    });

    expect(meta.alternates?.canonical).toBe('https://livecodeshare.vercel.app/about');
    expect(JSON.stringify(meta.openGraph?.images)).toContain('/api/og');
    expect(JSON.stringify(defaultMetadata.openGraph?.images)).toContain('/api/og');
    expect(JSON.stringify(getOrganizationSchema())).toContain('/android-chrome-512x512.png');
    expect(JSON.stringify(getSoftwareApplicationSchema())).toContain('/api/og');
    expect(JSON.stringify(getWebsiteSchema())).not.toContain('/search?q=');
    expect(JSON.stringify(getHowToSchema())).not.toContain('/images/step');
  });
});
