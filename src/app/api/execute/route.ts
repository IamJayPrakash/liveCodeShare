import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { executeCode, SUPPORTED_EXECUTION_LANGUAGES } from '@/lib/codeExecution';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

const executeSchema = z.object({
  language: z
    .string()
    .trim()
    .toLowerCase()
    .refine(
      (val) =>
        (SUPPORTED_EXECUTION_LANGUAGES as readonly string[]).includes(val),
      'Unsupported language',
    ),
  code: z.string().max(100_000, 'Code exceeds 100KB limit'),
});

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'anonymous';
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = rateLimitBuckets.get(clientKey);

  if (!existing || existing.resetAt <= now) {
    rateLimitBuckets.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function resetExecuteRateLimitForTests() {
  rateLimitBuckets.clear();
}

export async function POST(request: NextRequest) {
  const noStoreHeaders = { 'Cache-Control': 'no-store' };

  try {
    const clientIp = getClientIp(request);
    const { allowed, retryAfterSec } = checkRateLimit(clientIp);
    if (!allowed) {
      return NextResponse.json(
        {
          ok: false,
          stdout: '',
          stderr: '',
          error: 'Too many execution requests. Please wait and try again.',
        },
        {
          status: 429,
          headers: {
            ...noStoreHeaders,
            'Retry-After': String(retryAfterSec),
          },
        },
      );
    }

    const body = await request.json();
    const parsed = executeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          stdout: '',
          stderr: '',
          error: parsed.error.issues[0]?.message || 'Invalid execution request',
        },
        { status: 400, headers: noStoreHeaders },
      );
    }

    const { language, code } = parsed.data;
    if (!code.trim()) {
      return NextResponse.json(
        {
          ok: false,
          stdout: '',
          stderr: '',
          error: 'No code to execute',
        },
        { status: 400, headers: noStoreHeaders },
      );
    }

    const result = await executeCode({ language, code });
    return NextResponse.json(result, { status: 200, headers: noStoreHeaders });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        stdout: '',
        stderr: '',
        error: 'Failed to execute code',
      },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
