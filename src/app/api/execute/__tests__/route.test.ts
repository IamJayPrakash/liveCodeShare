/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/execute/route';
import { executeCode } from '@/lib/codeExecution';
import { resetExecuteRateLimitForTests } from '@/lib/executeRateLimit';

jest.mock('@/lib/codeExecution', () => ({
  ...jest.requireActual('@/lib/codeExecution'),
  executeCode: jest.fn(),
}));

describe('POST /api/execute', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    resetExecuteRateLimitForTests();
  });

  it('returns 400 when code is blank', async () => {
    const req = new NextRequest('http://localhost:3000/api/execute', {
      method: 'POST',
      body: JSON.stringify({ language: 'javascript', code: '   ' }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBe('No code to execute');
    expect(executeCode).not.toHaveBeenCalled();
  });

  it('returns 400 when language is missing', async () => {
    const req = new NextRequest('http://localhost:3000/api/execute', {
      method: 'POST',
      body: JSON.stringify({ language: '', code: 'console.log(1)' }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(executeCode).not.toHaveBeenCalled();
  });

  it('forwards valid request to executeCode and returns result', async () => {
    (executeCode as jest.Mock).mockResolvedValueOnce({
      ok: true,
      stdout: 'Hello, World!\n',
      stderr: '',
      provider: 'wandbox',
    });

    const req = new NextRequest('http://localhost:3000/api/execute', {
      method: 'POST',
      body: JSON.stringify({ language: 'javascript', code: 'console.log("Hello, World!")' }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(200);
    expect(json).toEqual({
      ok: true,
      stdout: 'Hello, World!\n',
      stderr: '',
      provider: 'wandbox',
    });
    expect(executeCode).toHaveBeenCalledWith({
      language: 'javascript',
      code: 'console.log("Hello, World!")',
    });
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });

  it('returns 400 when language is not on the supported allowlist', async () => {
    const req = new NextRequest('http://localhost:3000/api/execute', {
      method: 'POST',
      body: JSON.stringify({ language: 'bash', code: 'echo hi' }),
    });

    const res = await POST(req);
    const json = await res.json();

    expect(res.status).toBe(400);
    expect(json.ok).toBe(false);
    expect(json.error).toBe('Unsupported language');
    expect(executeCode).not.toHaveBeenCalled();
  });

  it('returns 429 with Retry-After header when rate limit is exceeded', async () => {
    (executeCode as jest.Mock).mockResolvedValue({
      ok: true,
      stdout: 'ok',
      stderr: '',
      provider: 'wandbox',
    });

    for (let i = 0; i < 30; i += 1) {
      const req = new NextRequest('http://localhost:3000/api/execute', {
        method: 'POST',
        headers: { 'x-forwarded-for': '203.0.113.10' },
        body: JSON.stringify({ language: 'javascript', code: 'console.log(1)' }),
      });
      const res = await POST(req);
      expect(res.status).toBe(200);
    }

    const blockedReq = new NextRequest('http://localhost:3000/api/execute', {
      method: 'POST',
      headers: { 'x-forwarded-for': '203.0.113.10' },
      body: JSON.stringify({ language: 'javascript', code: 'console.log(1)' }),
    });
    const blockedRes = await POST(blockedReq);
    const blockedJson = await blockedRes.json();

    expect(blockedRes.status).toBe(429);
    expect(blockedJson.ok).toBe(false);
    expect(blockedRes.headers.get('Retry-After')).toBeTruthy();
    expect(blockedRes.headers.get('Cache-Control')).toBe('no-store');
  });
});
