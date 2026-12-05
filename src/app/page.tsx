'use client';

import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code, Globe, Sparkles, Terminal, Users } from 'lucide-react';
import { Header } from '@/components/Header';
import { AppLayout } from '@/components/layout/AppLayout';
import { Footer } from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { HeroIdePreview } from '@/components/home/HeroIdePreview';
import { LanguageMarquee } from '@/components/home/LanguageMarquee';
import { MetricsStrip } from '@/components/home/MetricsStrip';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { FeatureSection } from '@/components/home/FeatureSection';
import { SpotlightComparisonSection } from '@/components/home/SpotlightComparisonSection';
import { ContentSection } from '@/components/home/ContentSection';
import { BlogSection } from '@/components/home/BlogSection';
import { FAQSection } from '@/components/home/FAQSection';
import { CallToActionSection } from '@/components/home/CallToActionSection';

export default function Home() {
  const [roomInput, setRoomInput] = useState('');
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const previewY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const previewScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const createNewRoom = () => {
    const roomId = uuidv4().substring(0, 8);
    router.push(`/room/${roomId}`);
  };

  const joinRoom = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (roomInput.trim()) {
      router.push(`/room/${roomInput.trim()}`);
    }
  };

  return (
    <AppLayout>
      <ScrollProgress />
      <ScrollToTopButton />
      <Header userCount={0} />

      <section
        ref={heroRef}
        className="relative overflow-hidden bg-background border-b border-border"
      >
        {/* Parallax architectural grid backdrop */}
        <motion.div
          aria-hidden="true"
          style={{ y: gridY }}
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-14 md:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline + Room Launchpad */}
            <div className="lg:col-span-6 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground shadow-2xs">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Free Online Code Share &bull; 15 Languages &bull; No Sign-up</span>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl xl:text-6xl leading-[1.08]">
                  Share code online.
                  <span className="block text-muted-foreground font-semibold mt-1">
                    Collaborate in real time.
                  </span>
                </h1>

                <p className="mx-auto lg:mx-0 max-w-[580px] text-base sm:text-lg text-muted-foreground leading-relaxed">
                  <strong className="font-semibold text-foreground">LiveCodeShare</strong> is a
                  free browser-based collaborative IDE built for developers worldwide. Spin up a
                  private room in one click, share your link, edit live with Monaco, and execute
                  code across 15 languages—zero setup or account required.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[460px] mx-auto lg:mx-0"
              >
                <Card className="bg-card text-card-foreground border border-border shadow-xl rounded-2xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg font-bold text-foreground">
                      Start Collaborating
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Create an instant room or join an existing session by ID
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-2">
                    <Button
                      className="w-full gap-2 py-6 text-base font-semibold shadow-sm"
                      onClick={createNewRoom}
                      size="lg"
                      aria-label="Create a new collaboration room"
                      data-agent-action="create-room"
                    >
                      <Code size={18} aria-hidden="true" />
                      Create a New Room
                      <ArrowRight size={16} className="ml-auto" aria-hidden="true" />
                    </Button>

                    <div
                      className="relative flex items-center py-1"
                      role="separator"
                      aria-hidden="true"
                    >
                      <div className="flex-grow border-t border-border" />
                      <span className="flex-shrink mx-3 text-muted-foreground text-[11px] font-semibold uppercase tracking-widest">
                        or join room
                      </span>
                      <div className="flex-grow border-t border-border" />
                    </div>

                    <form onSubmit={joinRoom} className="flex w-full items-center gap-2">
                      <label htmlFor="room-id-input" className="sr-only">
                        Room ID
                      </label>
                      <Input
                        id="room-id-input"
                        type="text"
                        placeholder="Enter room ID (e.g. a1b2c3d4)"
                        value={roomInput}
                        onChange={(e) => setRoomInput(e.target.value)}
                        className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground"
                        aria-label="Enter room ID to join"
                        aria-required="true"
                      />
                      <Button
                        type="submit"
                        variant="secondary"
                        className="h-10 px-5 font-semibold border border-border"
                        disabled={!roomInput.trim()}
                        aria-label="Join room"
                        data-agent-action="join-room"
                      >
                        Join
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <p className="mt-3.5 text-xs sm:text-[13px] text-muted-foreground leading-relaxed text-center lg:text-left px-1">
                  <span className="font-semibold text-foreground">Quick steps:</span> Click{' '}
                  <span className="font-medium text-foreground">Create a New Room</span> &rarr;
                  Editor opens &rarr; Share the Room ID or link &rarr; Others paste the ID or click
                  your link to join &amp; share code live.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-medium text-muted-foreground"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5">
                  <Globe size={13} className="text-foreground" aria-hidden="true" />
                  Share Worldwide via Link
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5">
                  <Terminal size={13} className="text-foreground" aria-hidden="true" />
                  Run 15 Languages Live
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5">
                  <Users size={13} className="text-foreground" aria-hidden="true" />
                  No Sign-up Required
                </span>
              </motion.div>
            </div>

            {/* Right Column: Interactive Live IDE Preview with Scroll Parallax */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: previewY, scale: previewScale }}
              className="lg:col-span-6"
            >
              <HeroIdePreview />
            </motion.div>
          </div>
        </div>
      </section>

      <LanguageMarquee />

      <MetricsStrip />

      <HowItWorksSection />

      <FeatureSection />

      <SpotlightComparisonSection />

      <ContentSection />

      <BlogSection />

      <AnimatedBackground title="LiveCodeShare" subtitle="Built for speed">
        <div className="py-4">
          <p className="text-center text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto">
            Distraction-free collaborative coding in crisp monochrome clarity.
          </p>
        </div>
      </AnimatedBackground>

      <FAQSection />
      <CallToActionSection />

      <Footer />
    </AppLayout>
  );
}
