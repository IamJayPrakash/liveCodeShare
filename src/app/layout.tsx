import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import {
  defaultMetadata,
  getWebsiteSchema,
  getOrganizationSchema,
  getSoftwareApplicationSchema,
} from '@/lib/metaData';

import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { AdSense } from '@/components/AdSense';
import { CookieConsent } from '@/components/CookieConsent';
import { AgenticSupport } from '@/components/AgenticSupport';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'], display: 'optional' });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'optional' });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('livecode-theme');if(t==='light'||(t==='system'&&window.matchMedia('(prefers-color-scheme:light)').matches)){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}}catch(e){}`,
          }}
        />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Full Documentation"
          href="/llms-full.txt"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebsiteSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getSoftwareApplicationSchema()),
          }}
        />
        <AdSense />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>
        <ThemeProvider defaultTheme="dark" storageKey="livecode-theme">
          <AgenticSupport />
          <ConnectionStatus />
          <div className="min-h-screen bg-background text-foreground font-sans antialiased">
            <main id="main-content" tabIndex={-1} className="flex min-h-screen flex-col outline-none">
              {children}
            </main>
            <CookieConsent />
          </div>
        </ThemeProvider>
        {process.env.VERCEL === '1' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
