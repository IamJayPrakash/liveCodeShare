import React from 'react';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { ShareRoomButton } from './ShareRoomButton';
import { ThemeToggle } from './theme/ThemeToggle';
import { RoomInfo } from './RoomInfo';
import { CommandPalette } from './CommandPalette';

interface HeaderProps {
  /** Optional Room ID if currently in a room */
  readonly roomId?: string;
  /** Number of active users in the room */
  readonly userCount: number;
}

/**
 * Global Header Component
 *
 * Persistent top navigation bar visible across the application.
 */
export function Header({ roomId, userCount }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md"
      role="banner"
    >
      <div className="container mx-auto flex h-14 items-center justify-between gap-2 px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="LiveCodeShare home page"
          >
            <div
              className="rounded-lg bg-primary px-2 py-1 shadow-xs transition-transform group-hover:scale-105"
              aria-hidden="true"
            >
              <code className="text-sm font-bold text-primary-foreground">&lt;/&gt;</code>
            </div>
            <span className="hidden font-bold tracking-tight text-foreground sm:inline-block">
              LiveCodeShare
            </span>
          </Link>

          {roomId && (
            <div className="ml-2 md:ml-4 flex items-center space-x-2">
              <div
                className="hidden rounded-full bg-secondary border border-border px-3 py-1 text-xs text-muted-foreground sm:block"
                role="status"
                aria-label={`Current room ID: ${roomId}`}
              >
                Room: <span className="font-mono font-semibold text-foreground">{roomId}</span>
              </div>

              {userCount > 0 && (
                <div
                  className="flex items-center space-x-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  role="status"
                  aria-label={`${userCount} ${userCount === 1 ? 'user' : 'users'} in room`}
                >
                  <Users size={12} className="relative top-px" aria-hidden="true" />
                  <span>{userCount}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <nav className="flex items-center gap-1.5 sm:gap-3 lg:gap-5 shrink-0" aria-label="Main navigation">
          {roomId && <ShareRoomButton roomId={roomId} />}
          {roomId && <RoomInfo roomId={roomId} userCount={userCount} />}
          {!roomId && (
            <>
              <Link
                href="/about"
                className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground transition-colors md:inline-block"
              >
                About
              </Link>
              <Link
                href="/faq"
                className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground transition-colors md:inline-block"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground transition-colors md:inline-block"
              >
                Contact
              </Link>
            </>
          )}
          <Link
            href="/help"
            className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground transition-colors sm:inline-block"
            aria-label="Learn how to use LiveCodeShare"
          >
            How to use?
          </Link>
          {!roomId && (
            <Link
              href="/room/demo"
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center rounded-full bg-primary text-primary-foreground px-3.5 py-1.5 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Open Editor
            </Link>
          )}
          <CommandPalette />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
