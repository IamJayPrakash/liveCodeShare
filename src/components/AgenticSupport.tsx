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
];

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
}

/**
 * Registers WebMCP tools in agentic browsers that expose `navigator.modelContext`.
 * Safely no-ops in standard browsers.
 */
export function AgenticSupport() {
  const router = useRouter();

  useEffect(() => {
    const nav = navigator as Navigator & { modelContext?: ModelContextLike };
    const modelContext = nav.modelContext;
    if (!modelContext?.registerTool) {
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
              description: 'The room identifier to join.',
            },
          },
          required: ['roomId'],
        },
        execute: (input) => {
          const roomId = typeof input.roomId === 'string' ? input.roomId.trim() : '';
          if (!roomId) {
            return { error: 'roomId is required' };
          }
          router.push(`/room/${roomId}`);
          return { roomId, url: `/room/${roomId}` };
        },
      },
      {
        name: 'list_supported_languages',
        description: 'List all programming languages supported for live code execution.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => ({ languages: SUPPORTED_LANGUAGES }),
      },
    ];

    const registeredNames: string[] = [];
    for (const tool of tools) {
      try {
        modelContext.registerTool(tool);
        registeredNames.push(tool.name);
      } catch {
        // Ignore duplicate or unsupported tool registration errors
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
