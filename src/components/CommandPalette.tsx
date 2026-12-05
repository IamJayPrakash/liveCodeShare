'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import {
  Search,
  Plus,
  Terminal,
  BookOpen,
  HelpCircle,
  Info,
  Mail,
  ArrowRight,
  X,
  Command,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

const VALID_ROOM_ID = /^[a-zA-Z0-9_-]{1,64}$/;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const trimmed = query.trim();
    const base: CommandAction[] = [
      {
        id: 'create-room',
        label: 'Create New Collaboration Room',
        hint: 'Instant UUID room',
        icon: <Plus size={15} aria-hidden="true" />,
        run: () => {
          const roomId = uuidv4().substring(0, 8);
          setOpen(false);
          router.push(`/room/${roomId}`);
        },
      },
      {
        id: 'open-demo',
        label: 'Open Interactive Demo Room',
        hint: '/room/demo',
        icon: <Terminal size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push('/room/demo');
        },
      },
      {
        id: 'go-about',
        label: 'About LiveCodeShare',
        hint: '/about',
        icon: <Info size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push('/about');
        },
      },
      {
        id: 'go-help',
        label: 'How to Use & Shortcuts',
        hint: '/help',
        icon: <BookOpen size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push('/help');
        },
      },
      {
        id: 'go-faq',
        label: 'Frequently Asked Questions',
        hint: '/faq',
        icon: <HelpCircle size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push('/faq');
        },
      },
      {
        id: 'go-contact',
        label: 'Contact Support',
        hint: '/contact',
        icon: <Mail size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push('/contact');
        },
      },
    ];

    if (trimmed && VALID_ROOM_ID.test(trimmed)) {
      base.unshift({
        id: `join-${trimmed}`,
        label: `Join Room "${trimmed}"`,
        hint: `/room/${trimmed}`,
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => {
          setOpen(false);
          router.push(`/room/${trimmed}`);
        },
      });
    }

    if (!trimmed) return base;
    const lower = trimmed.toLowerCase();
    return base.filter(
      (item) =>
        item.id.startsWith('join-') ||
        item.label.toLowerCase().includes(lower) ||
        item.hint.toLowerCase().includes(lower),
    );
  }, [query, router]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (actions.length ? (prev + 1) % actions.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        actions.length ? (prev - 1 + actions.length) % actions.length : 0,
      );
    } else if (e.key === 'Enter' && actions.length > 0) {
      e.preventDefault();
      const target = actions[Math.min(selectedIndex, actions.length - 1)];
      target?.run();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setQuery('');
          setSelectedIndex(0);
          setOpen(true);
        }}
        aria-label="Open quick navigation and room launcher (Ctrl+K)"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full border border-border bg-secondary/70 hover:bg-secondary px-2.5 sm:px-3 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden lg:inline whitespace-nowrap">Quick Launch</span>
        <kbd className="hidden sm:inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded border border-border bg-background px-1.5 py-0.5 font-sans text-[10px] font-semibold leading-none text-foreground">
          <Command className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
          <span>K</span>
        </kbd>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/75 backdrop-blur-xs pt-20 sm:pt-28 px-4"
            onClick={() => setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="command-palette-title"
              className="w-full max-w-lg rounded-2xl border border-border bg-card text-card-foreground shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search size={16} className="text-muted-foreground shrink-0" aria-hidden="true" />
                <h2 id="command-palette-title" className="sr-only">
                  Quick Launch and Navigation
                </h2>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a room ID to join or jump to a page..."
                  aria-label="Type a room ID to join or search commands"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick launcher"
                  className="rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Commands">
                {actions.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    No matching pages. Enter letters, numbers, dashes, or underscores to join a
                    room.
                  </div>
                ) : (
                  actions.map((action, idx) => {
                    const isActive = idx === Math.min(selectedIndex, actions.length - 1);
                    return (
                      <button
                        key={action.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={action.run}
                        className={cn(
                          'w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                          isActive
                            ? 'bg-secondary text-foreground font-medium'
                            : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-foreground">{action.icon}</span>
                          <span>{action.label}</span>
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {action.hint}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-muted/50 px-4 py-2 text-[11px] text-muted-foreground">
                <span>Use ↑↓ arrows &amp; Enter to select</span>
                <span>Esc to close</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
