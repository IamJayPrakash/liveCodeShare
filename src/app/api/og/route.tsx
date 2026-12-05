// src/app/api/og/route.tsx
import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const title = searchParams.get('title') || 'LiveCodeShare';
  const description =
    searchParams.get('description') ||
    'Real-time collaborative code editor & online compiler across 15+ languages';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 25px 25px, #27272a 1.5%, transparent 0%), radial-gradient(circle at 75px 75px, #27272a 1.5%, transparent 0%)',
          backgroundSize: '100px 100px',
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            padding: '48px 80px',
            width: '100%',
            textAlign: 'center',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 36,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: 14,
                backgroundColor: '#ffffff',
                color: '#09090b',
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              &lt;/&gt;
            </div>
            <span
              style={{
                marginLeft: 18,
                fontSize: 48,
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              LiveCodeShare
            </span>
          </div>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: '#fafafa',
              lineHeight: 1.15,
              margin: 0,
              marginBottom: 20,
              maxWidth: 960,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 26,
              color: '#a1a1aa',
              margin: 0,
              lineHeight: 1.4,
              maxWidth: 860,
            }}
          >
            {description}
          </p>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
