'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { Code } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function InstantRoomButton() {
  const router = useRouter();

  const launchInstantRoom = () => {
    const id = uuidv4().substring(0, 8);
    router.push(`/room/${id}`);
  };

  return (
    <Button
      size="lg"
      onClick={launchInstantRoom}
      className="w-full sm:w-auto h-12 px-8 text-base font-semibold bg-white text-zinc-950 hover:bg-zinc-200 border border-white transition-transform active:scale-[0.98]"
    >
      <Code size={17} className="mr-2" aria-hidden="true" />
      Create an Instant Room
    </Button>
  );
}
