'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';

const SUPPORTED_LANGUAGES = [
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

const ROOM_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
  provideContext?: (context: { tools: WebMcpToolDefinition[] }) => void;
}

/**
 * Registers WebMCP tools in agentic browsers that expose `navigator.modelContext`.
 * Supports desktop and mobile agentic browsers; safely no-ops in standard browsers.
 */
export function AgenticSupport() {
  const router = useRouter();

  useEffect(() => {
    const nav = navigator as Navigator & { modelContext?: ModelContextLike };
    const modelContext = nav.modelContext;
    if (!modelContext?.registerTool && !modelContext?.provideContext) {
      return;
    }

    const tools: WebMcpToolDefinition[] = [
      {
        name: 'create_collaboration_room',
        description:
          'Create a new real-time collaborative coding room on LiveCodeShare and navigate to it.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => {
          const roomId = uuidv4().substring(0, 8);
          router.push(`/room/${roomId}`);
          return { roomId, url: `/room/${roomId}` };
        },
      },
      {
        name: 'join_collaboration_room',
        description: 'Join an existing LiveCodeShare collaboration room by room ID.',
        inputSchema: {
          type: 'object',
          properties: {
            roomId: {
              type: 'string',
              description: 'Alphanumeric/dash/underscore room identifier (1-64 chars).',
            },
          },
          required: ['roomId'],
        },
        execute: (input) => {
          const roomId = typeof input.roomId === 'string' ? input.roomId.trim() : '';
          if (!roomId || !ROOM_ID_PATTERN.test(roomId)) {
            return { error: 'Valid roomId (1-64 characters: letters, numbers, -, _) is required' };
          }
          router.push(`/room/${roomId}`);
          return { roomId, url: `/room/${roomId}` };
        },
      },
      {
        name: 'list_supported_languages',
        description: 'List all 15 programming languages supported for live code execution.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => ({ languages: [...SUPPORTED_LANGUAGES] }),
      },
      {
        name: 'execute_code',
        description: 'Compile and execute code via LiveCodeShare in any supported language.',
        inputSchema: {
          type: 'object',
          properties: {
            language: {
              type: 'string',
              enum: [...SUPPORTED_LANGUAGES],
              description: 'Programming language ID.',
            },
            code: {
              type: 'string',
              description: 'Source code to execute.',
            },
          },
          required: ['language', 'code'],
        },
        execute: async (input) => {
          const language = typeof input.language === 'string' ? input.language.trim() : '';
          const code = typeof input.code === 'string' ? input.code : '';
          if (!language || !code.trim()) {
            return { ok: false, error: 'Both language and non-empty code are required' };
          }
          const res = await fetch('/api/execute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, code }),
          });
          return res.json();
        },
      },
      {
        name: 'get_platform_info',
        description:
          'Get LiveCodeShare routes, LLMs documentation endpoints, and capabilities for agents.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => ({
          name: 'LiveCodeShare',
          docs: { llmsTxt: '/llms.txt', llmsFullTxt: '/llms-full.txt' },
          routes: ['/', '/room/demo', '/about', '/faq', '/help', '/contact'],
          languages: [...SUPPORTED_LANGUAGES],
        }),
      },
    ];

    const registeredNames: string[] = [];
    if (modelContext.registerTool) {
      for (const tool of tools) {
        try {
          modelContext.unregisterTool?.(tool.name);
        } catch {
          // Ignore if not previously registered
        }
        try {
          modelContext.registerTool(tool);
          registeredNames.push(tool.name);
        } catch {
          // Ignore duplicate or unsupported tool registration errors
        }
      }
    } else if (modelContext.provideContext) {
      try {
        modelContext.provideContext({ tools });
      } catch {
        // Ignore unsupported context provision errors
      }
    }

    return () => {
      if (!modelContext.unregisterTool) return;
      for (const name of registeredNames) {
        try {
          modelContext.unregisterTool(name);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [router]);

  return null;
}
