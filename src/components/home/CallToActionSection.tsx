import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InstantRoomButton } from '@/components/home/InstantRoomButton';

export function CallToActionSection() {
  return (
    <section className="cv-auto py-16 md:py-24 bg-background overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <div className="relative rounded-3xl bg-zinc-950 text-zinc-100 border border-zinc-800 p-8 md:p-16 text-center shadow-2xl overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-400/60 to-transparent"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-zinc-300 mb-6">
              <Sparkles size={13} aria-hidden="true" />
              <span>Ready in under 1 second</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl mb-4 leading-tight">
              Start Live Code Sharing Today
            </h2>
            <p className="text-base md:text-lg text-zinc-300 mb-9 leading-relaxed">
              Spin up an instant collaborative coding session for technical interviews, mentoring,
              or rapid debugging—zero setup required.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-center">
              <InstantRoomButton />
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-8 text-base font-semibold bg-zinc-900 text-zinc-100 border-zinc-700 hover:bg-zinc-800 hover:text-white"
                asChild
              >
                <Link href="/room/demo" aria-label="Try the interactive demo room">
                  Open Demo Room <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
