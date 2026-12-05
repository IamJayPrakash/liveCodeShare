'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CallToActionSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-4xl">
        <div className="rounded-3xl bg-card text-card-foreground border border-border p-8 md:p-14 text-center shadow-lg">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
            Start Live Code Sharing Today
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Use LiveCodeShare for technical interviews, mentoring, and pair programming. Instant
            rooms with zero account setup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="h-12 px-8 text-base font-semibold"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Create an Instant Room
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold bg-background border-border"
              asChild
            >
              <Link href="/about" aria-label="Learn more about LiveCodeShare features">
                Learn more about features <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
