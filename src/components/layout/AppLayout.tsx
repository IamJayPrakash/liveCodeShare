'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col">
        <div className="flex min-h-screen flex-1 flex-col">{children}</div>
      </div>
    </MotionConfig>
  );
};
