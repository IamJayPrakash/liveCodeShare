export type ExecutionProvider = 'piston' | 'codapi' | 'wandbox' | 'kotlin-playground';

export interface ExecuteCodeRequest {
  language: string;
  code: string;
}

export interface ExecuteCodeResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  error?: string;
  provider: ExecutionProvider;
}

export const SUPPORTED_EXECUTION_LANGUAGES = [
  'javascript',
  'typescript',
  'python',
  'java',
  'cpp',
  'c',
  'csharp',
  'go',
  'rust',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'scala',
  'r',
] as const;

export type SupportedExecutionLanguage = (typeof SUPPORTED_EXECUTION_LANGUAGES)[number];

const EXECUTION_TIMEOUT_MS = 15_000;

export function isValidPistonUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:') return true;
    if (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

const CODAPI_SANDBOX_MAP: Record<string, string> = {
  typescript: 'typescript',
  python: 'python',
  java: 'java',
  cpp: 'cpp',
  c: 'gcc',
  csharp: 'dotnet',
  go: 'go',
  rust: 'rust',
  php: 'php',
  ruby: 'ruby',
  swift: 'swift',
  kotlin: 'kotlin',
};

const WANDBOX_COMPILER_MAP: Record<string, string> = {
  javascript: 'nodejs-20.17.0',
  typescript: 'typescript-5.6.2',
  python: 'cpython-3.13.18',
  cpp: 'gcc-13.2.0',
  c: 'gcc-13.2.0-c',
  csharp: 'mono-6.12.0.199',
  go: 'go-1.27.4',
  rust: 'rust-1.100.0',
  php: 'php-8.3.12',
  ruby: 'ruby-4.0.2',
  swift: 'swift-6.0.1',
  scala: 'scala-3.5.1',
  r: 'r-4.4.1',
};

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = EXECUTION_TIMEOUT_MS,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function executeViaPiston(
  pistonUrl: string,
  language: string,
  code: string,
  apiKey?: string,
): Promise<ExecuteCodeResult> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (apiKey) {
    headers.Authorization = apiKey;
    headers['X-Api-Key'] = apiKey;
  }

  const response = await fetchWithTimeout(pistonUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      language,
      version: '*',
      files: [{ content: code }],
    }),
  });

  const data = (await response.json()) as {
    message?: string;
    compile?: { stdout?: string; stderr?: string; code?: number };
    run?: { stdout?: string; stderr?: string; code?: number };
  };

  if (!response.ok) {
    return {
      ok: false,
      stdout: '',
      stderr: '',
      error: data.message || `Piston request failed with status ${response.status}`,
      provider: 'piston',
    };
  }

  if (data.compile && data.compile.code !== 0) {
    return {
      ok: false,
      stdout: data.compile.stdout || '',
      stderr: data.compile.stderr || 'Compilation failed',
      error: data.compile.stderr || 'Compilation failed',
      provider: 'piston',
    };
  }

  if (data.run) {
    const exitCode = data.run.code ?? 0;
    const stdout = data.run.stdout || '';
    const stderr = data.run.stderr || '';
    return {
      ok: exitCode === 0,
      stdout,
      stderr,
      ...(exitCode !== 0 ? { error: stderr || `Exited with status ${exitCode}` } : {}),
      provider: 'piston',
    };
  }

  return {
    ok: false,
    stdout: '',
    stderr: '',
    error: data.message || 'Invalid response from Piston API',
    provider: 'piston',
  };
}

async function executeViaCodapi(
  sandbox: string,
  code: string,
): Promise<ExecuteCodeResult> {
  const response = await fetchWithTimeout('https://api.codapi.org/v1/exec', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sandbox,
      command: 'run',
      files: { '': code },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(errText || `Codapi request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    ok?: boolean;
    stdout?: string;
    stderr?: string;
  };

  const ok = Boolean(data.ok);
  const stdout = data.stdout || '';
  const stderr = data.stderr || '';

  return {
    ok,
    stdout,
    stderr,
    ...(!ok ? { error: stderr || 'Execution failed' } : {}),
    provider: 'codapi',
  };
}

async function executeViaWandbox(
  compiler: string,
  code: string,
): Promise<ExecuteCodeResult> {
  const response = await fetchWithTimeout('https://wandbox.org/api/compile.json', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      compiler,
      code,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(errText || `Wandbox request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    status?: string;
    compiler_output?: string;
    compiler_error?: string;
    program_output?: string;
    program_error?: string;
  };

  const statusOk = data.status === '0';
  const stdout = data.program_output || '';
  const stderr = [data.compiler_error, data.program_error].filter(Boolean).join('\n').trim();

  return {
    ok: statusOk,
    stdout,
    stderr,
    ...(!statusOk ? { error: stderr || `Execution failed (status ${data.status ?? 'unknown'})` } : {}),
    provider: 'wandbox',
  };
}

async function executeViaKotlinPlayground(code: string): Promise<ExecuteCodeResult> {
  const response = await fetchWithTimeout('https://api.kotlinlang.org/api/2.0.20/compiler/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      args: '',
      confType: 'java',
      files: [{ name: 'File.kt', text: code }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Kotlin Playground request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    text?: string;
    exception?: { message?: string } | null;
    errors?: Record<string, Array<{ message: string; severity: string }>>;
  };

  const errorMessages = Object.values(data.errors || {})
    .flat()
    .filter((e) => e.severity === 'ERROR')
    .map((e) => e.message);

  if (errorMessages.length > 0 || data.exception) {
    const err = [...errorMessages, data.exception?.message].filter(Boolean).join('\n');
    return {
      ok: false,
      stdout: '',
      stderr: err,
      error: err || 'Kotlin execution failed',
      provider: 'kotlin-playground',
    };
  }

  const cleanedOutput = (data.text || '').replace(/<\/?outStream>/g, '');
  return {
    ok: true,
    stdout: cleanedOutput,
    stderr: '',
    provider: 'kotlin-playground',
  };
}

/**
 * Executes source code using a configured Piston instance (if `PISTON_API_URL` is set)
 * or falls back to free public execution sandboxes (Codapi / Wandbox / Kotlin Playground).
 */
export async function executeCode({
  language,
  code,
}: ExecuteCodeRequest): Promise<ExecuteCodeResult> {
  const normalizedLang = language.trim().toLowerCase();

  const customPistonUrl = process.env.PISTON_API_URL?.trim();
  if (customPistonUrl) {
    if (!isValidPistonUrl(customPistonUrl)) {
      return {
        ok: false,
        stdout: '',
        stderr: '',
        error: 'Invalid execution backend URL configuration',
        provider: 'piston',
      };
    }
    return executeViaPiston(
      customPistonUrl,
      normalizedLang,
      code,
      process.env.PISTON_API_KEY?.trim(),
    );
  }

  const codapiSandbox = CODAPI_SANDBOX_MAP[normalizedLang];
  const wandboxCompiler = WANDBOX_COMPILER_MAP[normalizedLang];

  if (!codapiSandbox && !wandboxCompiler) {
    return {
      ok: false,
      stdout: '',
      stderr: '',
      error: `Unsupported language: ${language}`,
      provider: 'codapi',
    };
  }

  if (codapiSandbox) {
    try {
      return await executeViaCodapi(codapiSandbox, code);
    } catch (codapiError) {
      if (normalizedLang === 'kotlin') {
        try {
          return await executeViaKotlinPlayground(code);
        } catch {
          // Fall through to report original error
        }
      }
      if (wandboxCompiler) {
        return await executeViaWandbox(wandboxCompiler, code);
      }
      const message = codapiError instanceof Error ? codapiError.message : 'Execution failed';
      return {
        ok: false,
        stdout: '',
        stderr: '',
        error: message,
        provider: 'codapi',
      };
    }
  }

  try {
    return await executeViaWandbox(wandboxCompiler, code);
  } catch (wandboxError) {
    const message = wandboxError instanceof Error ? wandboxError.message : 'Execution failed';
    return {
      ok: false,
      stdout: '',
      stderr: '',
      error: message,
      provider: 'wandbox',
    };
  }
}
