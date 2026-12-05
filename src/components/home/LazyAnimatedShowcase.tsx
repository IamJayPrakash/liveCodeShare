'use client';

import React, { useEffect, useRef, useState } from 'react';

type ShowcaseComponent = React.ComponentType<{
  children?: React.ReactNode;
  title: string;
  subtitle: string;
  headingLevel?: 'h1' | 'h2';
}>;

export function LazyAnimatedShowcase() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [LoadedShowcase, setLoadedShowcase] = useState<ShowcaseComponent | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        import('@/components/AnimatedBackground').then((mod) => {
          if (!cancelled) {
            setLoadedShowcase(() => mod.default);
          }
        });
      },
      { rootMargin: '120px' },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={hostRef} className="cv-auto">
      {LoadedShowcase ? (
        <LoadedShowcase title="LiveCodeShare" subtitle="Built for speed">
          <div className="py-4">
            <p className="text-center text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto">
              Distraction-free collaborative coding in crisp monochrome clarity.
            </p>
          </div>
        </LoadedShowcase>
      ) : (
        <section
          aria-label="LiveCodeShare highlights"
          className="relative w-full h-[280px] sm:h-[340px] md:h-[420px] bg-black border-y border-zinc-800 flex items-center justify-center px-4"
        >
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              LiveCodeShare <span className="text-zinc-400 font-light">Built for speed</span>
            </h2>
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto">
              Distraction-free collaborative coding in crisp monochrome clarity.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
