'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Info,
  Users,
  Clock,
  Shield,
  Copy,
  Check,
  Link2,
  Zap,
  Keyboard,
  Plus,
} from 'lucide-react';

interface RoomInfoProps {
  readonly roomId: string;
  readonly userCount: number;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function RoomInfo({ roomId, userCount }: RoomInfoProps) {
  const [copiedType, setCopiedType] = useState<'id' | 'url' | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const copyValue = (value: string, type: 'id' | 'url') => {
    navigator.clipboard
      ?.writeText(value)
      .then(() => {
        setCopiedType(type);
        window.setTimeout(() => setCopiedType(null), 1800);
      })
      .catch(() => {});
  };

  const handleCopyId = () => copyValue(roomId, 'id');
  const handleCopyUrl = () => {
    const url =
      typeof window !== 'undefined' ? `${window.location.origin}/room/${roomId}` : `/room/${roomId}`;
    copyValue(url, 'url');
  };

  const handleNewRoom = () => {
    const nextId = uuidv4().substring(0, 8);
    router.push(`/room/${nextId}`);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 shrink-0 gap-1.5 whitespace-nowrap rounded-full border-border bg-secondary/70 hover:bg-secondary px-2.5 sm:px-3 text-xs font-medium text-foreground"
          aria-label="Open room details drawer"
          title="Room Details"
        >
          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden md:inline">Details</span>
        </Button>
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-md p-0 gap-0 bg-card text-card-foreground border-l border-border">
        {/* Drawer Header */}
        <SheetHeader className="border-b border-border bg-muted/40 px-6 py-5 pr-12 text-left">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-foreground">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
                aria-hidden="true"
              />
              Live Sync Active
            </span>
          </div>
          <SheetTitle className="text-xl font-bold tracking-tight text-foreground">
            Room Details
          </SheetTitle>
          <SheetDescription className="text-xs sm:text-sm text-muted-foreground">
            Manage room access, monitor active peers, and view session guarantees.
          </SheetDescription>
        </SheetHeader>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Session Identity & One-Click Copy Bento Card */}
          <div className="rounded-2xl border border-border bg-muted/30 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Session Room ID
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card hover:bg-secondary px-2.5 py-1 text-xs font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Copy room ID"
              >
                {copiedType === 'id' ? (
                  <>
                    <Check size={12} className="text-emerald-500" aria-hidden="true" />
                    <span role="status" aria-live="polite">
                      Copied ID
                    </span>
                  </>
                ) : (
                  <>
                    <Copy size={12} aria-hidden="true" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-border bg-card px-3.5 py-2.5 font-mono text-sm font-semibold text-foreground break-all">
              {roomId}
            </div>

            <Button
              type="button"
              variant="secondary"
              onClick={handleCopyUrl}
              className="w-full justify-between rounded-xl border border-border bg-card hover:bg-secondary text-xs font-medium text-foreground h-9 px-3.5"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Link2 size={14} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">
                  {copiedType === 'url' ? 'Invite link copied to clipboard' : 'Copy full invite link'}
                </span>
              </span>
              {copiedType === 'url' ? (
                <Check size={14} className="text-emerald-500 shrink-0" aria-hidden="true" />
              ) : (
                <Copy size={13} className="text-muted-foreground shrink-0" aria-hidden="true" />
              )}
            </Button>
          </div>

          {/* 2-Column Live Telemetry Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Active Peers</span>
                <Users size={15} className="text-foreground" aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-extrabold tracking-tight text-foreground tabular-nums">
                  {userCount}
                </span>
                <span className="text-xs text-muted-foreground">
                  {userCount === 1 ? 'connected' : 'online'}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Session Timer</span>
                <Clock size={15} className="text-foreground" aria-hidden="true" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-extrabold tracking-tight text-foreground tabular-nums">
                  {formatDuration(elapsedSeconds)}
                </span>
                <span className="text-xs text-muted-foreground">elapsed</span>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts Reference */}
          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Keyboard size={14} className="text-foreground" aria-hidden="true" />
              <span>Editor Shortcuts</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-border/70">
                <span className="text-muted-foreground">Execute Code</span>
                <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                  Ctrl + Enter
                </kbd>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-border/70">
                <span className="text-muted-foreground">Download Snippet</span>
                <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                  Ctrl + S
                </kbd>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-muted-foreground">Quick Launcher</span>
                <kbd className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                  Ctrl + K
                </kbd>
              </div>
            </div>
          </div>

          {/* Security & Ephemeral Policy */}
          <div className="rounded-2xl border border-border bg-card p-4 space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="rounded-lg border border-border bg-secondary p-2 shrink-0">
                <Zap size={15} className="text-foreground" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-foreground">Real-Time Socket.IO Sync</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Keystrokes and language updates broadcast cleanly across room peers with 300ms
                  debouncing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-border/80">
              <div className="rounded-lg border border-border bg-secondary p-2 shrink-0">
                <Shield size={15} className="text-foreground" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-semibold text-foreground">Ephemeral Room Privacy</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Room state lives strictly in memory and auto-clears 10 seconds after the last peer
                  leaves.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <SheetFooter className="border-t border-border bg-muted/30 px-6 py-4 flex-row gap-2.5 sm:justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleNewRoom}
            className="flex-1 gap-1.5 rounded-xl border-border bg-card hover:bg-secondary text-foreground font-medium"
          >
            <Plus size={14} aria-hidden="true" />
            New Room
          </Button>
          <SheetClose asChild>
            <Button
              type="button"
              size="sm"
              className="flex-1 rounded-xl font-semibold"
            >
              Done
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
