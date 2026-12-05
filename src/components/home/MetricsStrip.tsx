'use client';

import React, { useEffect, useRef, useState } from 'react';

interface MetricItem {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
}

const METRICS: MetricItem[] = [
  {
    target: 300,
    prefix: '<',
    suffix: 'ms',
    label: 'WebSocket Sync Debounce',
    sublabel: 'Real-time broadcast latency',
  },
  {
    target: 15,
    label: 'Executable Languages',
    sublabel: 'JS, TS, Python, Go, Rust & more',
  },
  {
    target: 50,
    suffix: '+',
    label: 'Monaco Syntax Grammars',
    sublabel: 'IntelliSense & VS Code keybindings',
  },
  {
    target: 0,
    label: 'Sign-ups Required',
    sublabel: 'Open any URL and code immediately',
  },
];

function AnimatedNumber({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number>(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (target === 0 || hasAnimatedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 600;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function MetricsStrip() {
  return (
    <section
      aria-label="Platform performance metrics"
      className="bg-background border-b border-border"
    >
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {METRICS.map((item) => (
            <div key={item.label} className="py-7 px-4 sm:px-6 text-center lg:text-left">
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-mono">
                <AnimatedNumber target={item.target} prefix={item.prefix} suffix={item.suffix} />
              </div>
              <div className="mt-1.5 text-sm font-semibold text-foreground">{item.label}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{item.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
