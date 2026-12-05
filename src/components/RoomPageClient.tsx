'use client';

import React from 'react';
import CodeEditor from '@/components/CodeEditor';
import { Header } from '@/components/Header';
import { SocketProvider } from '@/context/SocketContext';
import { Toaster } from '@/components/ui/sonner';
import { useSocket } from '@/hooks/useSocket';
import { useRoomUserCount } from '@/hooks/useRoomUserCount';
import { Loader2 } from 'lucide-react';

interface RoomPageClientProps {
  roomId: string;
}

function RoomWorkspace({ roomId }: RoomPageClientProps) {
  const socket = useSocket();
  const { userCount } = useRoomUserCount();

  if (!socket) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center gap-4 bg-background z-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">Connecting to live session...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header roomId={roomId} userCount={userCount} />
      <div className="flex-1 relative w-full overflow-hidden">
        <h1 className="sr-only">LiveCodeShare Collaborative Room {roomId}</h1>
        <CodeEditor roomId={roomId} />
      </div>
    </div>
  );
}

export default function RoomPageClient({ roomId }: RoomPageClientProps) {
  return (
    <SocketProvider>
      <RoomWorkspace roomId={roomId} />
      <Toaster />
    </SocketProvider>
  );
}
