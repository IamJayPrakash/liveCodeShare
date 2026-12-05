'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal, Check, X, Sparkles, Radio, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProcessStep {
  num: string;
  title: string;
  detail: string;
  metric: string;
}

const STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Generate an Instant Room',
    detail:
      'Open LiveCodeShare and spin up a clean room URL in one click. No sign-ups, tokens, or browser extensions.',
    metric: '< 50ms cold start',
  },
  {
    num: '02',
    title: 'Edit in Native Monaco',
    detail:
      'Both participants edit crisp DOM text with IntelliSense and syntax highlighting instead of watching blurry video compression.',
    metric: '300ms WebSocket sync',
  },
  {
    num: '03',
    title: 'Execute & Validate Live',
    detail:
      'Press Ctrl+Enter to compile and inspect stdout/stderr side-by-side across 15 programming languages.',
    metric: '15 sandboxed runtimes',
  },
];

export function SpotlightComparisonSection() {
  const [splitPercent, setSplitPercent] = useState<number>(58);
  const [activeStep, setActiveStep] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef<boolean>(false);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(90, Math.max(10, Math.round(raw)));
    setSplitPercent(clamped);
  };

  return (
    <section
      aria-labelledby="comparison-heading"
      className="py-20 md:py-28 bg-background border-b border-border"
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Narrative Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <Sparkles size={13} aria-hidden="true" />
                Live Comparison
              </p>
              <h2
                id="comparison-heading"
                className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-tight"
              >
                Why teams replace screen sharing with shared rooms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Drag the divider—or use arrow keys on the handle—to compare compressed call
                screen-sharing against real-time DOM editing.
              </p>
            </motion.div>

            {/* Interactive Step List */}
            <div className="space-y-2.5" role="list" aria-label="Three-step collaboration flow">
              {STEPS.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={cn(
                      'w-full text-left rounded-xl border p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isActive
                        ? 'bg-card border-foreground/40 shadow-sm'
                        : 'bg-muted/40 border-border hover:bg-card hover:border-border',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-secondary text-foreground border border-border">
                          {step.num}
                        </span>
                        <span className="font-semibold text-sm text-foreground">{step.title}</span>
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline">
                        {step.metric}
                      </span>
                    </div>
                    {isActive && (
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2 pl-9">
                        {step.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Before / After Comparison Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                isDraggingRef.current = true;
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDraggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={() => {
                isDraggingRef.current = false;
              }}
              onPointerLeave={() => {
                isDraggingRef.current = false;
              }}
              className="relative h-[360px] sm:h-[420px] w-full rounded-2xl border border-border bg-zinc-950 shadow-2xl overflow-hidden select-none touch-none"
            >
              {/* Layer A (Full Width Underneath): Crisp LiveCodeShare Editor */}
              <div className="absolute inset-0 flex flex-col bg-zinc-950 text-zinc-100 p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3 mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-zinc-950 px-2.5 py-0.5 text-[11px] font-bold shrink-0">
                      <Check size={12} aria-hidden="true" />
                      LiveCodeShare Sync
                    </span>
                    <span className="font-mono text-xs text-zinc-400 truncate hidden sm:inline">
                      solution.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 shrink-0">
                    <Radio size={12} aria-hidden="true" />
                    <span className="hidden sm:inline">2 cursors active</span>
                    <span className="sm:hidden">2 live</span>
                  </span>
                </div>

                <div className="font-mono text-[11px] sm:text-xs md:text-sm space-y-1.5 leading-5 sm:leading-6 text-zinc-100 flex-1 overflow-hidden whitespace-nowrap">
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">1</span>
                    <span className="text-zinc-300">export function</span>{' '}
                    <span className="text-white font-semibold">binarySearch</span>
                    <span>(arr: number[], target: number) &#123;</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">2</span>
                    <span className="pl-4 text-zinc-200">let left = 0, right = arr.length - 1;</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">3</span>
                    <span className="pl-4 text-zinc-200">while (left &lt;= right) &#123;</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">4</span>
                    <span className="pl-8 text-zinc-200">
                      const mid = Math.floor((left + right) / 2);
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">5</span>
                    <span className="pl-8 text-zinc-200">
                      if (arr[mid] === target) return mid;
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">6</span>
                    <span className="pl-8 text-zinc-200">
                      if (arr[mid] &lt; target) left = mid + 1;
                    </span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">7</span>
                    <span className="pl-8 text-zinc-200">else right = mid - 1;</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">8</span>
                    <span className="pl-4 text-zinc-200">&#125;</span>
                  </div>
                  <div>
                    <span className="text-zinc-400 mr-4 select-none">9</span>
                    <span className="pl-4 text-zinc-200">return -1;</span>
                  </div>
                </div>

                <div className="mt-auto rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-2 text-emerald-400">
                    <Play size={12} aria-hidden="true" />
                    &gt; Index found: 3 (34ms)
                  </span>
                  <span className="text-zinc-400">Editable by all peers</span>
                </div>
              </div>

              {/* Layer B (Clipped Left): Blurry Legacy Screen-Share Comparison */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex flex-col bg-zinc-900 text-zinc-400 p-4 sm:p-6 pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3 mb-3 sm:mb-4">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700 px-2.5 py-0.5 text-[11px] font-bold">
                      <X size={12} />
                      Video Screen-Share
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
                    480p stream • Read-only
                  </span>
                </div>

                <div className="font-mono text-[11px] sm:text-xs md:text-sm space-y-1.5 leading-5 sm:leading-6 text-zinc-500 blur-[1.4px] opacity-80 flex-1 overflow-hidden whitespace-nowrap">
                  <div>1 export function binarySearch(arr: number[], target: number) &#123;</div>
                  <div>2 &nbsp;&nbsp;let left = 0, right = arr.length - 1;</div>
                  <div>3 &nbsp;&nbsp;while (left &lt;= right) &#123;</div>
                  <div>4 &nbsp;&nbsp;&nbsp;&nbsp;const mid = Math.floor((left + right) / 2);</div>
                  <div>5 &nbsp;&nbsp;&nbsp;&nbsp;if (arr[mid] === target) return mid;</div>
                  <div>6 &nbsp;&nbsp;&nbsp;&nbsp;if (arr[mid] &lt; target) left = mid + 1;</div>
                  <div>7 &nbsp;&nbsp;&nbsp;&nbsp;else right = mid - 1;</div>
                  <div>8 &nbsp;&nbsp;&#125;</div>
                  <div>9 &nbsp;&nbsp;return -1;</div>
                </div>

                <div className="mt-auto rounded-xl bg-zinc-950/90 border border-zinc-800 px-3.5 py-2.5 flex items-center justify-between font-mono text-xs text-zinc-500">
                  <span>&quot;Can you zoom in? The text is blurry.&quot;</span>
                  <span>No live execution</span>
                </div>
              </div>

              {/* Vertical Divider Line + Grab Handle */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.65)] pointer-events-none"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg border border-zinc-300">
                  <MoveHorizontal size={16} />
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground px-1">
              <span>Screen Share ({splitPercent}%)</span>
              <input
                type="range"
                min={10}
                max={90}
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                aria-label="Slide to compare screen sharing versus LiveCodeShare collaborative editing"
                className="w-full sm:w-44 accent-foreground cursor-ew-resize"
              />
              <span>LiveCodeShare ({100 - splitPercent}%)</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
