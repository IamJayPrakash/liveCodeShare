import React from 'react';
import { Globe, Sparkles, Terminal, Users } from 'lucide-react';
import { Header } from '@/components/Header';
import { AppLayout } from '@/components/layout/AppLayout';
import { Footer } from '@/components/Footer';
import { ScrollProgress } from '@/components/ScrollProgress';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { HeroRoomLauncher } from '@/components/home/HeroRoomLauncher';
import { HeroIdePreview } from '@/components/home/HeroIdePreview';
import { LanguageMarquee } from '@/components/home/LanguageMarquee';
import { MetricsStrip } from '@/components/home/MetricsStrip';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { FeatureSection } from '@/components/home/FeatureSection';
import { SpotlightComparisonSection } from '@/components/home/SpotlightComparisonSection';
import { ContentSection } from '@/components/home/ContentSection';
import { BlogSection } from '@/components/home/BlogSection';
import { LazyAnimatedShowcase } from '@/components/home/LazyAnimatedShowcase';
import { FAQSection } from '@/components/home/FAQSection';
import { CallToActionSection } from '@/components/home/CallToActionSection';

export default function Home() {
  return (
    <AppLayout>
      <ScrollProgress />
      <ScrollToTopButton />
      <Header userCount={0} />

      <section className="relative overflow-hidden bg-background border-b border-border">
        {/* Architectural grid backdrop */}
        <div
          aria-hidden="true"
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
              <div className="space-y-5 text-center lg:text-left">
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
              </div>

              <div className="w-full max-w-[460px] mx-auto lg:mx-0">
                <HeroRoomLauncher />

                <p className="mt-3.5 text-xs sm:text-[13px] text-muted-foreground leading-relaxed text-center lg:text-left px-1">
                  <span className="font-semibold text-foreground">Quick steps:</span> Click{' '}
                  <span className="font-medium text-foreground">Create a New Room</span> &rarr;
                  Editor opens &rarr; Share the Room ID or link &rarr; Others paste the ID or click
                  your link to join &amp; share code live.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-medium text-muted-foreground">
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
              </div>
            </div>

            {/* Right Column: Interactive Live IDE Preview */}
            <div className="lg:col-span-6">
              <HeroIdePreview />
            </div>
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

      <LazyAnimatedShowcase />

      <FAQSection />
      <CallToActionSection />

      <Footer />
    </AppLayout>
  );
}
