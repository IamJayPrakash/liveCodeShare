'use client';

import React from 'react';

const LANGUAGES = [
  { name: 'JavaScript', ext: '.js' },
  { name: 'TypeScript', ext: '.ts' },
  { name: 'Python', ext: '.py' },
  { name: 'Java', ext: '.java' },
  { name: 'C++', ext: '.cpp' },
  { name: 'C', ext: '.c' },
  { name: 'C#', ext: '.cs' },
  { name: 'Go', ext: '.go' },
  { name: 'Rust', ext: '.rs' },
  { name: 'PHP', ext: '.php' },
  { name: 'Ruby', ext: '.rb' },
  { name: 'Swift', ext: '.swift' },
  { name: 'Kotlin', ext: '.kt' },
  { name: 'Scala', ext: '.scala' },
  { name: 'R', ext: '.r' },
];

export function LanguageMarquee() {
  const items = [...LANGUAGES, ...LANGUAGES];

  return (
    <section
      aria-label="Supported programming languages"
      className="py-7 bg-background border-b border-border overflow-hidden"
    >
      <div className="container mx-auto px-4 mb-3.5">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Compile &amp; Run 15 Languages Instantly in Browser
        </p>
      </div>
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee gap-3 py-1">
          {items.map((lang, idx) => (
            <div
              key={`${lang.name}-${idx}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-card text-card-foreground border border-border px-4 py-2 text-sm font-medium shadow-2xs shrink-0 hover:border-foreground/40 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
              <span>{lang.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{lang.ext}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
