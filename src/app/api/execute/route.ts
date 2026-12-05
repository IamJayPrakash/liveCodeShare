import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { executeCode } from '@/lib/codeExecution';

const executeSchema = z.object({
  language: z.string().trim().min(1, 'Language is required'),
  code: z.string().max(100_000, 'Code exceeds 100KB limit'),
});

export async function POST(request: NextRequest) {
  try {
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
        { status: 400 },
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
        { status: 400 },
      );
    }

    const result = await executeCode({ language, code });
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to execute code';
    return NextResponse.json(
      {
        ok: false,
        stdout: '',
        stderr: '',
        error: message,
      },
      { status: 500 },
    );
  }
}
