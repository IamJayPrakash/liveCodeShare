import React from 'react';

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col">
      <div className="flex min-h-screen flex-1 flex-col">{children}</div>
    </div>
  );
};
