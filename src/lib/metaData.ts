// src/lib/metadata.ts
import { Metadata } from 'next';

// Base URL for the site
export const siteUrl = 'https://livecodeshare.vercel.app';

// Default metadata values
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'LiveCodeShare - Code Share Online | Live Code Sharing Tool',
    template: '%s | LiveCodeShare',
  },
  description:
    'The ultimate online code share platform for developers. LiveCodeShare provides real-time live code sharing, pair programming, and instant code collaboration. No signup required.',
  keywords: [
    'online js compiler',
    'online c compiler',
    'online c++ compiler',
    'online python compiler',
    'online java compiler',
    'online coding',
    'web-based code compiler',
    'online programming',
    'livecodeshare',
    'live code sharing',
    'real-time code collaboration',
    'pair programming tool',
    'collaborative coding platform',
    'live code editor',
    'online IDE',
    'real-time code editor',
    'remote coding interview tool',
    'coding interviews',
    'syntax highlighting editor',
    'monaco editor',
    'next.js projects',
    'socket.io project',
    'live coding sessions',
    'developer collaboration',
    'instant code sharing',
    'remote team coding',
    'online code playground',
    'developer productivity tool',
    'collaborative programming editor',
    'share code online',
    'web-based code editor',
    'free online IDE',
    'team coding app',
    'live pair programming',
    'remote coding assessments',
    'best online code editor',
    'real-time programming platform',
    'javascript online editor',
    'python online editor',
    'html css online editor',
    'collaborative ide free',
    'online code collaboration tool',
  ],
  authors: [{ name: 'Jay Prakash', url: 'https://github.com/IamJayPrakash' }],
  creator: 'Jay Prakash',
  publisher: 'LiveCodeShare',
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    google: '1mlwv5pCe6_Ncql6DKNDstpFNiDWNEt8FPKblJ0fAI0',
    other: {
      'google-adsense-account': 'ca-pub-9129390699994968',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'LiveCodeShare',
    title: 'LiveCodeShare - Real-Time Collaborative Code Editor & Online IDE',
    description:
      'Share, edit, and collaborate on code in real-time with LiveCodeShare. Built for developers, teams, educators, and interviewers. Fast, free, and powerful.',
    images: [
      {
        url: `${siteUrl}/api/og`,
        width: 1200,
        height: 630,
        alt: 'LiveCodeShare - Real-Time Collaborative Code Editor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LiveCodeShare - Real-Time Collaborative Code Editor',
    description:
      'Collaborate on code instantly with syntax highlighting, live rooms, and customizable themes. Perfect for developers, interviews, and educators.',
    site: '@IamJayPrakash',
    creator: '@IamJayPrakash',
    images: [`${siteUrl}/api/og`],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
    other: [
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        url: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        url: '/favicon-16x16.png',
      },
    ],
  },
  manifest: `${siteUrl}/site.webmanifest`,

  category: 'Developer Tools',
  applicationName: 'LiveCodeShare',
  generator: 'Next.js, TypeScript, Tailwind CSS',
};

// --- generateMetadata function (same but cleaner) ---
export function generateMetadata({
  title,
  description,
  path,
  ogImage,
}: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
}): Metadata {
  const fullUrl = path ? `${siteUrl}${path}` : siteUrl;
  const fallbackParams = new URLSearchParams({
    title: title || 'LiveCodeShare',
    description:
      description ||
      'Real-time collaborative code editor & online compiler across 15+ languages',
  });
  const imageUrl = ogImage || `${siteUrl}/api/og?${fallbackParams.toString()}`;

  return {
    ...defaultMetadata,
    title: title || defaultMetadata.title,
    description: description || defaultMetadata.description,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      url: fullUrl,
      title: title || defaultMetadata.openGraph?.title,
      description: description || defaultMetadata.openGraph?.description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title || 'LiveCodeShare',
        },
      ],
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title || defaultMetadata.twitter?.title,
      description: description || defaultMetadata.twitter?.description,
      images: [imageUrl],
    },
  };
}

// --- Add More Structured Schema (Rich SEO) ---
export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LiveCodeShare',
    alternateName: 'Live Code Sharing and Real-time Collaboration',
    url: siteUrl,
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LiveCodeShare',
    url: siteUrl,
    logo: `${siteUrl}/android-chrome-512x512.png`,
    sameAs: [
      'https://github.com/IamJayPrakash',
      'https://linkedin.com/in/jayprakash-dev',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@livecodeshare.vercel.app',
      contactType: 'Customer Support',
    },
  };
}

// Software Application Schema (Rich Result)
export function getSoftwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'LiveCodeShare',
    operatingSystem: 'Web',
    applicationCategory: 'https://schema.org/DeveloperApplication',
    url: siteUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Real-time collaborative editing',
      'Syntax highlighting for multiple languages',
      'Instant room creation',
      'No signup required',
    ],
    screenshot: `${siteUrl}/api/og`,
  };
}

// HowTo Schema (for Help Page)
export function getHowToSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to use LiveCodeShare',
    description: 'Learn how to create a room, invite collaborators, and start coding in real-time.',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Create a Room',
        text: 'Click on the "Create Room" button from the homepage to start a new collaborative coding session.',
        url: `${siteUrl}/help#create-room`,
      },
      {
        '@type': 'HowToStep',
        name: 'Invite Collaborators',
        text: 'Copy the room URL and share it with friends or colleagues to join you in real-time.',
        url: `${siteUrl}/help#invite`,
      },
      {
        '@type': 'HowToStep',
        name: 'Collaborate Live',
        text: 'Write, edit, and review code together in real-time. Changes are synced instantly.',
        url: `${siteUrl}/help#collaborate`,
      },
    ],
    totalTime: 'PT2M', // 2 Minutes
  };
}
