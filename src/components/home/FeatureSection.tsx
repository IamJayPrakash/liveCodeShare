'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe, Monitor, Code2, Terminal, Link2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function FeatureSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-b border-border">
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
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Everything you need in one workspace
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            High-contrast surfaces, real-time WebSocket sync, and instant multi-language execution.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Card 1: Large Sync Bento (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4"
          >
            <Card className="h-full bg-card text-card-foreground border border-border shadow-sm hover:border-foreground/40 hover:shadow-md transition-all duration-300 rounded-2xl overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-secondary border border-border">
                    <Zap className="h-5 w-5 text-foreground" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary border border-border px-3 py-1 text-xs font-mono text-foreground">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    300ms debounce sync
                  </span>
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Instant Real-time Collaboration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <p className="text-muted-foreground leading-relaxed">
                  Every edit and language switch propagates across connected room participants over
                  Socket.IO WebSockets—ideal for live pairing and technical interviews.
                </p>
                <div className="rounded-xl bg-muted border border-border p-3.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <Link2 size={14} aria-hidden="true" />
                    livecodeshare.app/room/8f4c2a19
                  </span>
                  <span className="rounded-md bg-card border border-border px-2.5 py-1 text-muted-foreground">
                    3 participants active
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 2: Execution Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <Card className="h-full bg-card text-card-foreground border border-border shadow-sm hover:border-foreground/40 hover:shadow-md transition-all duration-300 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Code2 className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  15 Runnable Languages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Compile and run JavaScript, TypeScript, Python, Java, C++, Go, Rust, Kotlin, and
                  more in one click.
                </p>
                <div className="rounded-xl bg-zinc-950 text-zinc-100 border border-zinc-800 p-3 font-mono text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-400">
                    <Terminal size={12} aria-hidden="true" />
                    <span>stdout</span>
                  </div>
                  <div className="text-emerald-400">&gt; Hello, World!</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 3: Monaco Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <Card className="h-full bg-card text-card-foreground border border-border shadow-sm hover:border-foreground/40 hover:shadow-md transition-all duration-300 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Monitor className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Monaco Editor Engine
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Familiar VS Code editing ergonomics with IntelliSense, minimap, and keyboard
                  shortcuts built in.
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <kbd className="rounded-md bg-muted border border-border px-2 py-1 text-foreground">
                    Ctrl + ↵ Run
                  </kbd>
                  <kbd className="rounded-md bg-muted border border-border px-2 py-1 text-foreground">
                    Ctrl + S Save
                  </kbd>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 4: Ephemeral Security Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <Card className="h-full bg-card text-card-foreground border border-border shadow-sm hover:border-foreground/40 hover:shadow-md transition-all duration-300 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Shield className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Private Ephemeral Rooms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Only users with your unique room ID can join. Empty rooms automatically clear from
                  memory after 10 seconds.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted border border-border px-3 py-1.5 text-xs font-medium text-foreground">
                  <span>Zero permanent storage</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 5: Browser Based Bento (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2"
          >
            <Card className="h-full bg-card text-card-foreground border border-border shadow-sm hover:border-foreground/40 hover:shadow-md transition-all duration-300 rounded-2xl">
              <CardHeader className="pb-3">
                <div className="p-2.5 w-fit rounded-xl bg-secondary border border-border">
                  <Globe className="h-5 w-5 text-foreground" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground pt-3">
                  Zero Setup Anywhere
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  No installs, extensions, or accounts. Open a link on desktop, tablet, or mobile
                  and start coding immediately.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg bg-muted border border-border px-3 py-1.5 text-xs font-medium text-foreground">
                  <span>Light &amp; Dark Modes</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
