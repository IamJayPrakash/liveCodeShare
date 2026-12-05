'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight, Terminal, Users, GraduationCap, Code } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';

interface WorkflowItem {
  id: 'interviews' | 'pairing' | 'teaching';
  label: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  highlights: string[];
  sampleCommand: string;
  sampleNote: string;
}

const WORKFLOWS: WorkflowItem[] = [
  {
    id: 'interviews',
    label: 'Technical Interviews',
    icon: <Terminal size={15} aria-hidden="true" />,
    title: 'Run live coding interviews without environment friction',
    description:
      'Skip local dependency headaches. Share a clean room URL with candidates, watch their problem-solving live, and execute solutions in 15 languages.',
    highlights: [
      'Instant room link with zero candidate sign-up',
      'Live stdout/stderr console with resizable split view',
      'Clean monochrome UI that keeps focus on the code',
    ],
    sampleCommand: 'Room ready: /room/int-84a2 • TypeScript + Node.js',
    sampleNote: 'Ideal for 45–60 minute algorithmic & practical pairing rounds.',
  },
  {
    id: 'pairing',
    label: 'Pair Programming',
    icon: <Users size={15} aria-hidden="true" />,
    title: 'Debug and prototype algorithms together in seconds',
    description:
      'Jump into a shared Monaco editor whenever a quick screen-share is too blurry or slow. Edit, test, and download snippets seamlessly.',
    highlights: [
      '300ms debounced WebSocket sync preserves smooth typing',
      'One-click copy or download with proper file extension',
      'Keyboard shortcuts for rapid Run / Copy / Save loops',
    ],
    sampleCommand: 'Room ready: /room/pair-91c7 • Rust / Go / Python',
    sampleNote: 'Great for quick architecture spikes and bug reproductions.',
  },
  {
    id: 'teaching',
    label: 'Live Workshops',
    icon: <GraduationCap size={15} aria-hidden="true" />,
    title: 'Demonstrate concepts and guide students in real time',
    description:
      'Walk classrooms or mentorship cohorts through working examples without asking everyone to install compilers or SDKs first.',
    highlights: [
      'Syntax highlighting for 50+ languages via Monaco',
      'Switch language templates live for multi-language demos',
      'Ephemeral rooms auto-clean after sessions finish',
    ],
    sampleCommand: 'Room ready: /room/class-101 • Python 3',
    sampleNote: 'Zero setup on Chromebooks, tablets, or lab machines.',
  },
];

export function ContentSection() {
  const [activeTab, setActiveTab] = useState<WorkflowItem['id']>('interviews');
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const current = WORKFLOWS.find((w) => w.id === activeTab) ?? WORKFLOWS[0];

  const launchWorkflowRoom = () => {
    const id = uuidv4().substring(0, 8);
    router.push(`/room/${id}`);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-28 bg-background border-b border-border overflow-hidden"
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl space-y-14">
        {/* Header + Made-in-Webflow Sliding Pill Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-6 max-w-3xl mx-auto"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Built for Modern Teams
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              One editor. Every collaborative workflow.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Collaborative coding workflows"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl sm:rounded-full bg-muted border border-border p-1.5"
          >
            {WORKFLOWS.map((tab) => {
              const isSelected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  id={`workflow-tab-${tab.id}`}
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="workflow-tabpanel"
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="workflow-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll-Parallax Split Showcase Panel */}
        <div
          id="workflow-tabpanel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${activeTab}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <motion.div style={{ y: leftY }} className="lg:col-span-7">
            <div className="rounded-2xl bg-card text-card-foreground border border-border p-5 sm:p-7 md:p-10 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="space-y-3">
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                      {current.title}
                    </h3>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                      {current.description}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {current.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-foreground">
                        <CheckCircle2
                          className="h-5 w-5 text-foreground shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm md:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Button
                      onClick={launchWorkflowRoom}
                      size="lg"
                      className="w-full sm:w-auto gap-2 font-semibold"
                    >
                      <Code size={16} aria-hidden="true" />
                      Launch {current.label} Room
                      <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div style={{ y: rightY }} className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-card text-card-foreground border border-border p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Session Blueprint
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="rounded-xl bg-zinc-950 text-zinc-100 border border-zinc-800 p-4 font-mono text-xs leading-relaxed">
                    <div className="text-zinc-400 mb-1">$ livecodeshare init</div>
                    <div className="text-white">{current.sampleCommand}</div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {current.sampleNote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="rounded-2xl bg-muted border border-border p-6 space-y-2">
              <h4 className="text-sm font-bold text-foreground">
                Why &ldquo;No-Setup&rdquo; Matters
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Standardize execution in the browser so every collaborator runs the exact same
                runtime without installing toolchains locally.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
