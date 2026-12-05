'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { ArrowRight, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function HeroRoomLauncher() {
  const [roomInput, setRoomInput] = useState('');
  const router = useRouter();

  const createNewRoom = () => {
    const roomId = uuidv4().substring(0, 8);
    router.push(`/room/${roomId}`);
  };

  const joinRoom = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (roomInput.trim()) {
      router.push(`/room/${roomInput.trim()}`);
    }
  };

  return (
    <Card className="bg-card text-card-foreground border border-border shadow-xl rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold text-foreground">Start Collaborating</CardTitle>
        <CardDescription className="text-muted-foreground">
          Create an instant room or join an existing session by ID
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        <Button
          className="w-full gap-2 py-6 text-base font-semibold shadow-sm"
          onClick={createNewRoom}
          size="lg"
          aria-label="Create a new collaboration room"
          data-agent-action="create-room"
        >
          <Code size={18} aria-hidden="true" />
          Create a New Room
          <ArrowRight size={16} className="ml-auto" aria-hidden="true" />
        </Button>

        <div className="relative flex items-center py-1" role="separator" aria-hidden="true">
          <div className="flex-grow border-t border-border" />
          <span className="flex-shrink mx-3 text-muted-foreground text-[11px] font-semibold uppercase tracking-widest">
            or join room
          </span>
          <div className="flex-grow border-t border-border" />
        </div>

        <form onSubmit={joinRoom} className="flex w-full items-center gap-2">
          <label htmlFor="room-id-input" className="sr-only">
            Room ID
          </label>
          <Input
            id="room-id-input"
            type="text"
            placeholder="Enter room ID (e.g. a1b2c3d4)"
            value={roomInput}
            onChange={(e) => setRoomInput(e.target.value)}
            className="flex-1 bg-background border-border text-foreground placeholder:text-muted-foreground"
            aria-label="Enter room ID to join"
            aria-required="true"
          />
          <Button
            type="submit"
            variant="secondary"
            className="h-10 px-5 font-semibold border border-border"
            disabled={!roomInput.trim()}
            aria-label="Join room"
            data-agent-action="join-room"
          >
            Join
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
