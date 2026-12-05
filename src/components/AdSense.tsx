'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

const ALLOWED_PATHS = ['/', '/about', '/privacy-policy', '/terms', '/help', '/faq'];

export function AdSense() {
  const pathname = usePathname();
  const [engaged, setEngaged] = useState(false);

  const isAllowed = pathname ? ALLOWED_PATHS.includes(pathname) : false;

  useEffect(() => {
    if (!isAllowed || engaged) return;

    const activate = () => setEngaged(true);
    window.addEventListener('pointerdown', activate, { once: true, passive: true });
    window.addEventListener('keydown', activate, { once: true, passive: true });
    window.addEventListener('scroll', activate, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('keydown', activate);
      window.removeEventListener('scroll', activate);
    };
  }, [isAllowed, engaged]);

  if (!isAllowed || !engaged) {
    return null;
  }

  return (
    <Script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9129390699994968"
      crossOrigin="anonymous"
      strategy="lazyOnload"
    />
  );
}
