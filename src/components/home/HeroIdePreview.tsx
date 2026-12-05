'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Users, Check, Copy, Terminal } from 'lucide-react';

interface PreviewSnippet {
  id: string;
  label: string;
  filename: string;
  lines: string[];
  output: string;
  runtime: string;
}

const SNIPPETS: PreviewSnippet[] = [
  {
    id: 'javascript',
    label: 'JavaScript',
    filename: 'room-events.js',
    lines: [
      'const room = { id: "a1b2c3d4", peers: 3 };',
      '',
      'function formatStatus({ id, peers }) {',
      '  return `Room ${id} active (${peers} peers)`;',
      '}',
      '',
      'console.log(formatStatus(room));',
    ],
    output: '> Room a1b2c3d4 active (3 peers)',
    runtime: '29ms • Wandbox',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    filename: 'room-sync.ts',
    lines: [
      'type RoomUser = { id: string; role: "driver" | "navigator" };',
      '',
      'export function broadcastEdit(room: string, users: RoomUser[]) {',
      '  return `Synced ${users.length} devs in room #${room}`;',
      '}',
      '',
      'console.log(broadcastEdit("a1b2c3d4", [',
      '  { id: "maya", role: "driver" },',
      '  { id: "alex", role: "navigator" },',
      ']));',
    ],
    output: '> Synced 2 devs in room #a1b2c3d4',
    runtime: '42ms • Codapi',
  },
  {
    id: 'python',
    label: 'Python',
    filename: 'interview.py',
    lines: [
      'def two_sum(nums: list[int], target: int) -> list[int]:',
      '    seen: dict[int, int] = {}',
      '    for i, n in enumerate(nums):',
      '        if (need := target - n) in seen:',
      '            return [seen[need], i]',
      '        seen[n] = i',
      '    return []',
      '',
      'print("Result:", two_sum([2, 7, 11, 15], 9))',
    ],
    output: '> Result: [0, 1]',
    runtime: '38ms • Codapi',
  },
  {
    id: 'c',
    label: 'C',
    filename: 'main.c',
    lines: [
      '#include <stdio.h>',
      '',
      'int main(void) {',
      '    int languages = 15;',
      '    printf("Synced %d languages in C\\n", languages);',
      '    return 0;',
      '}',
    ],
    output: '> Synced 15 languages in C',
    runtime: '46ms • Codapi',
  },
  {
    id: 'cpp',
    label: 'C++',
    filename: 'main.cpp',
    lines: [
      '#include <iostream>',
      '#include <vector>',
      '',
      'int main() {',
      '    std::vector<int> scores = {95, 88, 99};',
      '    std::cout << "Connected to LiveCodeShare C++ ("',
      '              << scores.size() << " runs)\\n";',
      '    return 0;',
      '}',
    ],
    output: '> Connected to LiveCodeShare C++ (3 runs)',
    runtime: '54ms • Codapi',
  },
  {
    id: 'go',
    label: 'Go',
    filename: 'main.go',
    lines: [
      'package main',
      '',
      'import "fmt"',
      '',
      'func main() {',
      '    langs := []string{"JS", "TS", "Py", "C", "C++"}',
      '    fmt.Printf("LiveCodeShare ready (%d+ runtimes)\\n", len(langs))',
      '}',
    ],
    output: '> LiveCodeShare ready (5+ runtimes)',
    runtime: '115ms • Codapi',
  },
  {
    id: 'rust',
    label: 'Rust',
    filename: 'main.rs',
    lines: [
      'fn main() {',
      '    let room = "8f4c-live";',
      '    let latency_ms = 14;',
      '    println!("Connected to {room} in {latency_ms}ms");',
      '}',
    ],
    output: '> Connected to 8f4c-live in 14ms',
    runtime: '148ms • Codapi',
  },
];

export function HeroIdePreview() {
  const [activeId, setActiveId] = useState<string>('javascript');
  const [hasRun, setHasRun] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const active = SNIPPETS.find((s) => s.id === activeId) ?? SNIPPETS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(active.lines.join('\n')).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleRun = () => {
    setHasRun(false);
    setTimeout(() => setHasRun(true), 180);
  };

  return (
    <div className="w-full rounded-2xl bg-zinc-950 text-zinc-100 border border-zinc-800 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.45)] overflow-hidden">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-3 bg-zinc-900/90 border-b border-zinc-800">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0 rounded-full bg-zinc-600" aria-hidden="true" />
          <span className="ml-1.5 sm:ml-2 font-mono text-xs text-zinc-400 truncate">
            {active.filename}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-zinc-800 border border-zinc-700 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <Users size={11} aria-hidden="true" />
            <span>2 live</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-2.5 py-1 text-[11px] text-zinc-200 transition-colors cursor-pointer"
            aria-label="Copy preview snippet"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1 rounded-md bg-white hover:bg-zinc-200 px-2.5 py-1 text-[11px] font-semibold text-zinc-950 transition-colors cursor-pointer"
          >
            <Play size={11} aria-hidden="true" />
            <span>Run</span>
          </button>
        </div>
      </div>

      {/* Language Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Preview programming language"
        className="flex items-center gap-1 px-3 py-2 bg-zinc-950 border-b border-zinc-800 overflow-x-auto"
      >
        {SNIPPETS.map((snippet) => {
          const isActive = snippet.id === active.id;
          return (
            <button
              key={snippet.id}
              id={`hero-ide-tab-${snippet.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls="hero-ide-panel"
              type="button"
              onClick={() => {
                setActiveId(snippet.id);
                setHasRun(true);
              }}
              className={`relative px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                isActive
                  ? 'bg-zinc-800 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {snippet.label}
            </button>
          );
        })}
      </div>

      {/* Code Viewport with Simulated Collaborator Cursor */}
      <div
        id="hero-ide-panel"
        role="tabpanel"
        aria-labelledby={`hero-ide-tab-${active.id}`}
        className="p-4 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto min-h-[240px] relative"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {active.lines.map((line, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <span className="w-5 text-right select-none text-zinc-400 tabular-nums">
                  {idx + 1}
                </span>
                <span className="text-zinc-200 whitespace-pre">
                  {line || ' '}
                  {idx === 2 && (
                    <span className="inline-flex items-center ml-2 align-middle">
                      <span className="inline-block w-0.5 h-4 bg-white animate-pulse" />
                      <span className="ml-1 rounded px-1.5 py-0 text-[10px] font-sans font-semibold bg-white text-zinc-950">
                        Maya
                      </span>
                    </span>
                  )}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Output Console Strip */}
      <div className="bg-zinc-900/90 border-t border-zinc-800 px-4 py-3 font-mono text-xs">
        <div className="flex items-center justify-between text-zinc-400 mb-1.5">
          <span className="inline-flex items-center gap-1.5 font-sans font-medium text-[11px] uppercase tracking-wider text-zinc-400">
            <Terminal size={12} className="text-zinc-200" aria-hidden="true" />
            Output
          </span>
          <span className="text-[11px] text-emerald-400">{active.runtime}</span>
        </div>
        <div className="text-zinc-100 font-medium">
          {hasRun ? active.output : '> Running...'}
        </div>
      </div>
    </div>
  );
}
