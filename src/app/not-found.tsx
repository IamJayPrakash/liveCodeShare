import React from 'react';
import Link from 'next/link';
import { FileX, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppLayout } from '@/components/layout/AppLayout';

export default function NotFound() {
  return (
    <AppLayout>
      <div className="container flex flex-col items-center justify-center flex-1 py-16 md:py-24 px-4">
        <div className="text-center space-y-6 max-w-lg rounded-3xl border border-border bg-card text-card-foreground p-8 md:p-12 shadow-xl">
          <div className="mx-auto w-20 h-20 rounded-2xl border border-border bg-secondary flex items-center justify-center">
            <FileX size={42} className="text-foreground" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              404 • Not Found
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Room Not Found
            </h1>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              The coding room you&apos;re looking for doesn&apos;t exist or may have expired after
              inactivity.
            </p>
          </div>

          <div className="flex justify-center pt-2">
            <Button asChild size="lg" className="gap-2">
              <Link href="/">
                <Home size={16} aria-hidden="true" />
                Return Home
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
