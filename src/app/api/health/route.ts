import { NextResponse } from 'next/server';

export async function GET() {
  const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';
  const headers = { 'Cache-Control': 'no-store' };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const response = await fetch(socketUrl, {
      signal: controller.signal,
      method: 'GET',
    });

    clearTimeout(timeoutId);

    if (response.ok || response.status === 404) {
      return NextResponse.json(
        {
          status: 'healthy',
          message: 'Socket server is reachable',
        },
        { headers },
      );
    }

    return NextResponse.json(
      {
        status: 'unhealthy',
        message: 'Socket server returned unexpected status',
      },
      { status: 503, headers },
    );
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === 'AbortError';

    return NextResponse.json(
      {
        status: 'unhealthy',
        message: isTimeout ? 'Socket server timeout' : 'Socket server unavailable',
        isStarting: true,
      },
      { status: 503, headers },
    );
  }
}
