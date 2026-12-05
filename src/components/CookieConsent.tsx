'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consented = localStorage.getItem('cookie-consent');
    if (!consented) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-5xl rounded-2xl bg-card text-card-foreground border border-border p-4 md:px-6 shadow-2xl animate-in fade-in"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-sm text-muted-foreground flex-1 leading-relaxed">
          <p>
            We use cookies to improve your experience and remember theme preferences. By continuing
            to use this site, you agree to our{' '}
            <Link
              href="/privacy-policy"
              prefetch={false}
              className="font-medium text-primary hover:underline"
            >
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms" prefetch={false} className="font-medium text-primary hover:underline">
              Terms of Service
            </Link>
            .
          </p>
        </div>
        <button
          onClick={accept}
          className="shrink-0 min-w-[120px] bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-semibold shadow-xs transition-colors cursor-pointer"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}
