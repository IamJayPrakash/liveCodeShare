'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Code2,
  Share2,
  Users,
  Check,
  Copy,
  MousePointerClick,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface WalkthroughStep {
  id: number;
  title: string;
  caption: string;
  durationLabel: string;
}

const WALKTHROUGH_STEPS: WalkthroughStep[] = [
  {
    id: 0,
    title: '1. Click "Create a New Room"',
    caption: 'Click the button from the homepage to generate an instant private room ID.',
    durationLabel: '0:01',
  },
  {
    id: 1,
    title: '2. Editor Opens Immediately',
    caption: 'Your live Monaco editor workspace opens right away with 15+ languages ready.',
    durationLabel: '0:04',
  },
  {
    id: 2,
    title: '3. Share the Room ID or Link',
    caption: 'Copy your room ID (e.g. 8f4c2a19) or full URL in one click and send it over.',
    durationLabel: '0:08',
  },
  {
    id: 3,
    title: '4. Paste ID or Click Link to Join',
    caption: 'Collaborators open your link or paste the room ID to join and edit live online.',
    durationLabel: '0:12',
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();

  const shouldAutoPlay = isPlaying && inView && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoPlay) return;
    const interval = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WALKTHROUGH_STEPS.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [shouldAutoPlay]);

  const handleRestart = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  const launchRoom = () => {
    const id = uuidv4().substring(0, 8);
    router.push(`/room/${id}`);
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-20 md:py-28 bg-background border-b border-border"
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              4-Step Live Walkthrough
            </p>
            <h2
              id="how-it-works-heading"
              className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground"
            >
              From click to live collaboration in seconds
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Click Create a New Room, open your editor, share the Room ID or link, and teammates
              paste the ID or open your link to start coding together immediately.
            </p>
          </div>
          <Button
            size="lg"
            onClick={launchRoom}
            data-agent-action="try-room-now"
            className="shrink-0 w-fit gap-2 rounded-full font-semibold"
          >
            <Plus size={16} aria-hidden="true" />
            Try It Now
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4 Interactive Steps + Generated Architectural Visual */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2.5" role="tablist" aria-label="Walkthrough steps">
              {WALKTHROUGH_STEPS.map((step) => {
                const isSelected = activeStep === step.id;
                return (
                    <button
                    key={step.id}
                    id={`walkthrough-tab-${step.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="walkthrough-stage"
                    onClick={() => {
                      setActiveStep(step.id);
                      setIsPlaying(false);
                    }}
                    className={cn(
                      'w-full text-left rounded-2xl border p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected
                        ? 'bg-card border-foreground/40 shadow-sm'
                        : 'bg-muted/35 border-border hover:bg-card hover:border-border',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-foreground">{step.title}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {step.durationLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {step.caption}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Bespoke Monochrome Architecture Visual */}
            <div className="rounded-2xl border border-border bg-zinc-950 overflow-hidden shadow-sm">
              <Image
                src="/images/collab-walkthrough.jpg"
                alt="Illustration of LiveCodeShare isometric editor showing Create Room button, shared /room/8f4c2a19 URL connected to Maya and Alex cursors, and live terminal output"
                width={1280}
                height={720}
                sizes="(max-width: 1024px) 100vw, 460px"
                className="w-full h-auto object-cover"
              />
              <div className="px-4 py-2.5 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
                <span>LiveCodeShare Room Architecture</span>
                <span className="font-mono text-zinc-300">/room/8f4c2a19</span>
              </div>
            </div>
          </div>

          {/* Right Column: Playable Animated Walkthrough Player */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden">
              {/* Player Window Header */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-zinc-900/90 border-b border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-300">
                    interactive-walkthrough.mp4
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause walkthrough animation' : 'Play walkthrough animation'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 text-xs font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {isPlaying ? (
                      <>
                        <Pause size={12} aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play size={12} aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    aria-label="Restart walkthrough from step 1"
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    <span className="hidden sm:inline">Replay</span>
                  </button>
                </div>
              </div>

              {/* Animated Stage */}
              <div
                id="walkthrough-stage"
                role="tabpanel"
                aria-labelledby={`walkthrough-tab-${activeStep}`}
                className="p-4 sm:p-6 md:p-8 min-h-[320px] sm:min-h-[380px] flex flex-col justify-between bg-grid-pattern"
              >
                <AnimatePresence mode="wait">
                  {activeStep === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="my-auto flex flex-col items-center text-center space-y-6"
                    >
                      <div className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-zinc-300">
                        Step 1 of 4 • Instant Session Creation
                      </div>
                      <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 shadow-xl space-y-4">
                        <p className="text-sm font-semibold text-white">Start Collaborating</p>
                        <div className="relative">
                          <div className="w-full rounded-xl bg-white text-zinc-950 py-3 px-4 font-semibold text-sm flex items-center justify-center gap-2 shadow-md">
                            <Plus size={16} aria-hidden="true" />
                            <span>Create a New Room</span>
                          </div>
                          <motion.div
                            aria-hidden="true"
                            animate={prefersReducedMotion ? undefined : { x: [18, 0], y: [14, 0] }}
                            transition={{ duration: 0.9, repeat: Infinity, repeatType: 'reverse' }}
                            className="absolute -bottom-3 right-6 rounded-full bg-red-500 text-white p-1.5 shadow-lg border border-white/40"
                          >
                            <MousePointerClick size={14} />
                          </motion.div>
                        </div>
                        <p className="text-xs text-zinc-400 font-mono">
                          Generating unique room token #8f4c2a19...
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="my-auto space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-zinc-300">
                          Step 2 of 4 • Monaco Editor Opens
                        </span>
                        <span className="font-mono text-xs text-emerald-400">Connected</span>
                      </div>
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/95 p-4 sm:p-5 font-mono text-xs sm:text-sm space-y-2 shadow-xl overflow-x-auto">
                        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2.5 text-zinc-400">
                          <span className="inline-flex items-center gap-2 text-zinc-200 truncate min-w-0">
                            <Code2 size={14} className="shrink-0" aria-hidden="true" />
                            <span className="truncate">room-8f4c2a19.js</span>
                          </span>
                          <span className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300 shrink-0">
                            JavaScript
                          </span>
                        </div>
                        <div className="text-zinc-200 pt-1 whitespace-pre">
                          <div>1 &nbsp; function greetTeam(room) &#123;</div>
                          <div>2 &nbsp;&nbsp;&nbsp; return `Live in room #$&#123;room&#125;`;</div>
                          <div>3 &nbsp; &#125;</div>
                          <div className="text-emerald-400">
                            4 &nbsp; console.log(greetTeam(&quot;8f4c2a19&quot;));
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="my-auto flex flex-col items-center text-center space-y-5"
                    >
                      <div className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-zinc-300">
                        Step 3 of 4 • Share Room ID or URL
                      </div>
                      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-5 space-y-4 shadow-xl">
                        <div className="flex items-center justify-between text-xs text-zinc-400">
                          <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
                            <Share2 size={14} aria-hidden="true" />
                            Invite Collaborators
                          </span>
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                            <Check size={13} aria-hidden="true" />
                            Copied!
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-xs text-white min-w-0">
                          <span className="truncate min-w-0 flex-1 text-left">
                            https://livecodeshare.vercel.app/room/8f4c2a19
                          </span>
                          <Copy size={13} className="shrink-0 text-zinc-400" aria-hidden="true" />
                        </div>
                        <p className="text-xs text-zinc-400">
                          Send the full link or just Room ID <code className="text-white">8f4c2a19</code> to your team.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="my-auto space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-mono text-zinc-300">
                          Step 4 of 4 • Teammates Join &amp; Code Live
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                          <Users size={12} aria-hidden="true" />2 live peers
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-2.5">
                          <div className="text-[11px] font-mono text-zinc-400">Teammate pastes ID</div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-white">
                              8f4c2a19
                            </div>
                            <span className="rounded-lg bg-white text-zinc-950 px-3 py-1.5 text-xs font-semibold">
                              Join
                            </span>
                          </div>
                        </div>
                        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-2">
                          <div className="text-[11px] font-mono text-zinc-400">Real-Time Output</div>
                          <div className="font-mono text-xs text-emerald-400">
                            &gt; Live in room #8f4c2a19
                          </div>
                          <div className="text-[11px] text-zinc-400">Synced with Maya &amp; Alex</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Timeline Progress Bar */}
                <div className="pt-6 space-y-2">
                  <div className="grid grid-cols-4 gap-2">
                    {WALKTHROUGH_STEPS.map((step) => {
                      const active = step.id === activeStep;
                      const passed = step.id < activeStep;
                      return (
                        <button
                          key={step.id}
                          type="button"
                          onClick={() => {
                            setActiveStep(step.id);
                            setIsPlaying(false);
                          }}
                          aria-label={`Jump to ${step.title}`}
                          className="group py-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                        >
                          <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                            <div
                              className={cn(
                                'h-full rounded-full transition-all duration-300',
                                active
                                  ? 'w-full bg-red-500'
                                  : passed
                                    ? 'w-full bg-zinc-400'
                                    : 'w-0 bg-zinc-600 group-hover:w-1/2',
                              )}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
