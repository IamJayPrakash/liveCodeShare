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
import { SocketProvider } from '@/context/SocketContext';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { Toaster } from '@/components/ui/sonner';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { AdSense } from '@/components/AdSense';
import { CookieConsent } from '@/components/CookieConsent';
import { AgenticSupport } from '@/components/AgenticSupport';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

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
    <html lang="en" suppressHydrationWarning>
      <head>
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
        <SocketProvider>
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
        </SocketProvider>
        <Analytics />
        <SpeedInsights />
        <Toaster />
      </body>
    </html>
  );
}
