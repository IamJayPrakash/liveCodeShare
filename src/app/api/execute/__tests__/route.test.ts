/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server';
import { POST } from '@/app/api/execute/route';
import { executeCode } from '@/lib/codeExecution';

jest.mock('@/lib/codeExecution', () => ({
  executeCode: jest.fn(),
}));

describe('POST /api/execute', () => {
  beforeEach(() => {
    jest.clearAllMocks();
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
  });
});
