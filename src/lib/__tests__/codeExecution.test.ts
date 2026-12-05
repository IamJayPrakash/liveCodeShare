import { executeCode, isValidPistonUrl } from '@/lib/codeExecution';

describe('executeCode', () => {
  const originalEnv = process.env;
  const originalFetch = global.fetch;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.PISTON_API_URL;
    delete process.env.PISTON_API_KEY;
    global.fetch = jest.fn();
  });

  afterEach(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it('uses custom PISTON_API_URL and forwards PISTON_API_KEY when configured', async () => {
    process.env.PISTON_API_URL = 'https://piston.example.com/api/v2/execute';
    process.env.PISTON_API_KEY = 'secret-token';

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        run: { stdout: 'Hello Piston\n', stderr: '', code: 0 },
      }),
    });

    const result = await executeCode({ language: 'python', code: 'print("Hello Piston")' });

    expect(result).toEqual({
      ok: true,
      stdout: 'Hello Piston\n',
      stderr: '',
      provider: 'piston',
    });

    expect(global.fetch).toHaveBeenCalledWith(
      'https://piston.example.com/api/v2/execute',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
          Authorization: 'secret-token',
          'X-Api-Key': 'secret-token',
        }),
      }),
    );
  });

  it('surfaces HTTP error message from custom Piston endpoint', async () => {
    process.env.PISTON_API_URL = 'https://emkc.org/api/v2/piston/execute';

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ message: 'Public Piston API is now whitelist only' }),
    });

    const result = await executeCode({ language: 'javascript', code: 'console.log(1)' });

    expect(result).toEqual({
      ok: false,
      stdout: '',
      stderr: '',
      error: 'Public Piston API is now whitelist only',
      provider: 'piston',
    });
  });

  it('routes JavaScript to Wandbox when PISTON_API_URL is unset', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        status: '0',
        program_output: 'Hello JS\n',
        program_error: '',
        compiler_error: '',
      }),
    });

    const result = await executeCode({ language: 'javascript', code: 'console.log("Hello JS")' });

    expect(result).toEqual({
      ok: true,
      stdout: 'Hello JS\n',
      stderr: '',
      provider: 'wandbox',
    });
    expect(global.fetch).toHaveBeenCalledWith(
      'https://wandbox.org/api/compile.json',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('routes Python to Codapi and falls back to Wandbox on Codapi failure', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: false,
        status: 503,
        text: async () => 'Service unavailable',
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          status: '0',
          program_output: 'Fallback OK\n',
          program_error: '',
          compiler_error: '',
        }),
      });

    const result = await executeCode({ language: 'python', code: 'print("Fallback OK")' });

    expect(result).toEqual({
      ok: true,
      stdout: 'Fallback OK\n',
      stderr: '',
      provider: 'wandbox',
    });
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('falls back to Kotlin Playground when Codapi fails for Kotlin', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: false,
        status: 502,
        text: async () => 'Bad Gateway',
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          text: '<outStream>Hello Kotlin\n</outStream>',
          errors: { 'File.kt': [] },
          exception: null,
        }),
      });

    const result = await executeCode({
      language: 'kotlin',
      code: 'fun main() { println("Hello Kotlin") }',
    });

    expect(result).toEqual({
      ok: true,
      stdout: 'Hello Kotlin\n',
      stderr: '',
      provider: 'kotlin-playground',
    });
  });

  it('returns an explicit error for unsupported languages', async () => {
    const result = await executeCode({ language: 'brainfuck', code: '+++' });

    expect(result.ok).toBe(false);
    expect(result.error).toBe('Unsupported language: brainfuck');
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('validates custom PISTON_API_URL against unsafe protocols or non-HTTPS remote hosts', async () => {
    expect(isValidPistonUrl('https://piston.example.com/api/v2/execute')).toBe(true);
    expect(isValidPistonUrl('http://localhost:2000/api/v2/execute')).toBe(true);
    expect(isValidPistonUrl('http://127.0.0.1:2000/api/v2/execute')).toBe(true);
    expect(isValidPistonUrl('http://169.254.169.254/latest/meta-data/')).toBe(false);
    expect(isValidPistonUrl('file:///etc/passwd')).toBe(false);

    process.env.PISTON_API_URL = 'http://169.254.169.254/latest/meta-data/';
    const result = await executeCode({ language: 'python', code: 'print(1)' });

    expect(result.ok).toBe(false);
    expect(result.error).toBe('Invalid execution backend URL configuration');
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
