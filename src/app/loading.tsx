import React from 'react';
import { Code } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';

export default function Loading() {
  return (
    <AppLayout>
      <div className="container flex flex-col items-center justify-center flex-1 py-12 md:py-24">
        <div className="text-center space-y-8">
          <div className="inline-flex animate-pulse">
            <Code size={48} className="text-primary" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight">Loading LiveCodeShare...</h1>
            <p className="text-muted-foreground">Preparing your collaborative coding environment</p>
          </div>

          <div className="w-16 h-1 bg-muted rounded-full mx-auto overflow-hidden">
            <div className="h-full w-1/2 bg-primary animate-pulse rounded-full" />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
