'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Monitor, Code2, Terminal, Link2, Timer, Sparkles } from 'lucide-react';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SpotlightCard } from '@/components/home/SpotlightCard';

export function FeatureSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 md:py-28 bg-muted/40 border-b border-border"
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 space-y-3"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Architecture &amp; Ergonomics
          </p>
          <h2
            id="features-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl"
          >
            Everything you need in one workspace
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            High-contrast monochrome surfaces, real-time WebSocket sync, and instant multi-language
            execution.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid with Uniform Padding, Borders & Pointer Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Card 1: Large Sync Bento (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <SpotlightCard>
              <CardHeader className="px-6 pb-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-secondary border border-border">
                    <Zap className="h-5 w-5 text-foreground" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary border border-border px-3 py-1 text-xs font-mono text-foreground">
                    <span
                      className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"
                      aria-hidden="true"
                    />
                    300ms debounce sync
                  </span>
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Instant Real-time Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                <p className="text-muted-foreground leading-relaxed">
                  Every edit and language switch propagates across connected room participants over
                  Socket.IO WebSockets—ideal for live pairing and technical interviews.
                </p>
                <div className="rounded-xl bg-muted border border-border px-3.5 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-2 text-foreground min-w-0 break-all sm:break-normal">
                    <Link2 size={14} className="shrink-0" aria-hidden="true" />
                    <span>livecodeshare.app/room/8f4c2a19</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex -space-x-1.5" aria-hidden="true">
                      <span className="h-5 w-5 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center border border-background">
                        M
                      </span>
                      <span className="h-5 w-5 rounded-full bg-zinc-600 text-white text-[10px] font-bold flex items-center justify-center border border-background">
                        A
                      </span>
                    </span>
                    <span className="rounded-md bg-card border border-border px-2.5 py-1 text-muted-foreground">
                      2 peers synced
                    </span>
                  </div>
                </div>
              </CardContent>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Execution Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <SpotlightCard>
              <CardHeader className="px-6 pb-0">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Code2 className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  15 Runnable Languages
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Compile and run JavaScript, TypeScript, Python, Java, C++, Go, Rust, Kotlin, and
                  more in one click.
                </p>
                <div className="rounded-xl bg-zinc-950 text-zinc-100 border border-zinc-800 px-3.5 py-3 font-mono text-xs space-y-1">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal size={12} aria-hidden="true" />
                      stdout
                    </span>
                    <span className="text-[10px] text-zinc-400">42ms</span>
                  </div>
                  <div className="text-emerald-400">&gt; Hello, World!</div>
                </div>
              </CardContent>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Monaco Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <SpotlightCard>
              <CardHeader className="px-6 pb-0">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Monitor className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Monaco Editor Engine
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Familiar VS Code editing ergonomics with IntelliSense, minimap, and keyboard
                  shortcuts built in.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <kbd className="rounded-lg bg-muted border border-border px-2.5 py-1.5 text-foreground">
                    Ctrl + ↵ Run
                  </kbd>
                  <kbd className="rounded-lg bg-muted border border-border px-2.5 py-1.5 text-foreground">
                    Ctrl + K Launch
                  </kbd>
                </div>
              </CardContent>
            </SpotlightCard>
          </motion.div>

          {/* Card 4: Ephemeral Security Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <SpotlightCard>
              <CardHeader className="px-6 pb-0">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Shield className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Private Ephemeral Rooms
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Only users with your unique room ID can join. Empty rooms automatically clear from
                  memory after 10 seconds.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted border border-border px-3 py-1.5 text-xs font-medium text-foreground w-fit">
                  <Timer size={13} className="shrink-0" aria-hidden="true" />
                  <span>10s auto-purge on exit</span>
                </div>
              </CardContent>
            </SpotlightCard>
          </motion.div>

          {/* Card 5: Browser Based Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <SpotlightCard>
              <CardHeader className="px-6 pb-0">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Globe className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Zero Setup Anywhere
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  No installs, extensions, or accounts. Open a link on desktop, tablet, or mobile
                  and start coding immediately.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted border border-border px-3 py-1.5 text-xs font-medium text-foreground w-fit">
                  <Sparkles size={13} className="shrink-0" aria-hidden="true" />
                  <span>WCAG AA • Light &amp; Dark</span>
                </div>
              </CardContent>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
