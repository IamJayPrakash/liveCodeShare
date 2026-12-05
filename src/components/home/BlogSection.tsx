'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X, ChevronRight, Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import { blogSummaries, BlogSummary } from '@/data/blogSummaries';
import { Button } from '@/components/ui/button';

/**
 * Defense-in-depth HTML sanitizer for static article markup:
 * strips executable tags, inline event handlers, and javascript: URIs.
 */
function sanitizeBlogHtml(html: string): string {
  return html
    .replace(/<(script|iframe|object|embed|style|link|meta)[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|iframe|object|embed|style|link|meta)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, '$1="#"');
}

export function BlogSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const selectedPost = blogSummaries.find((p) => p.id === selectedId);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  }, []);

  const handleClose = useCallback(() => {
    setSelectedId(null);
    lastTriggerRef.current?.focus();
  }, []);

  return (
    <section className="cv-auto py-20 bg-muted/40 relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Connect. Learn. <span className="text-muted-foreground">Evolve.</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our curated library of JavaScript interview questions, modern hooks
              cheatsheets, and coding trends.
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scrollByCard(-1)}
              className="rounded-full bg-card border-border"
              aria-label="Previous article"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scrollByCard(1)}
              className="rounded-full bg-card border-border"
              aria-label="Next article"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth py-4 pb-6"
        >
          {blogSummaries.map((post) => (
            <div className="w-[88%] sm:w-[48%] lg:w-[32%] shrink-0 snap-start" key={post.id}>
              <BlogCard
                post={post}
                onOpen={(trigger) => {
                  lastTriggerRef.current = trigger;
                  setSelectedId(post.id);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {selectedId && selectedPost && <BlogModal post={selectedPost} onClose={handleClose} />}
    </section>
  );
}

function BlogCard({
  post,
  onOpen,
}: {
  post: BlogSummary;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="h-full">
      <button
        type="button"
        onClick={(e) => onOpen(e.currentTarget)}
        aria-label={`Read article: ${post.title}`}
        className="group w-full text-left cursor-pointer rounded-2xl bg-card text-card-foreground border border-border overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300 flex flex-col h-full"
      >
        <div className={`h-44 w-full ${post.image} relative p-5 flex flex-col justify-between`}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/35" />
          <div className="relative z-10 flex justify-between items-start">
            <span className="px-3 py-1 text-xs font-semibold bg-black/80 text-white rounded-full border border-white/20">
              {post.tags[0]}
            </span>
          </div>
          <div className="relative z-10 text-white text-sm font-medium flex items-center gap-2">
            <Calendar size={14} aria-hidden="true" /> {post.date}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 bg-card w-full">
          <h3 className="text-xl font-bold mb-2.5 text-foreground group-hover:underline line-clamp-2">
            {post.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4 border-t border-border w-full">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock size={12} aria-hidden="true" /> {post.readTime}
            </span>
            <span className="flex items-center gap-1 text-foreground font-semibold group-hover:translate-x-1 transition-transform">
              Read more <ChevronRight size={14} aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

function BlogModal({ post, onClose }: { post: BlogSummary; onClose: () => void }) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [content, setContent] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    import('@/data/blogPosts').then((mod) => {
      if (cancelled) return;
      const found = mod.blogPosts.find((p) => p.id === post.id);
      setContent(found?.content || '');
    });
    return () => {
      cancelled = true;
    };
  }, [post.id]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in"
      />

      <div className="w-full max-w-4xl h-[85vh] bg-card text-card-foreground rounded-2xl shadow-2xl overflow-hidden relative z-50 flex flex-col border border-border animate-in fade-in zoom-in-95">
        <div className="h-12 bg-muted border-b border-border flex items-center px-4 justify-between shrink-0 z-40">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-zinc-500" />
            <span className="w-3 h-3 rounded-full bg-zinc-500" />
            <span className="w-3 h-3 rounded-full bg-zinc-500" />
          </div>
          <div className="text-xs font-mono text-muted-foreground flex-1 text-center font-medium">
            livecodeshare.app / blog / {post.id}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close article dialog"
            className="text-muted-foreground hover:text-foreground p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-card">
          <div
            className={`min-h-[240px] ${post.image} w-full relative p-6 md:p-8 flex flex-col justify-end`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25" />

            <div className="relative z-10 w-full max-w-3xl mx-auto">
              <h2
                id="blog-modal-title"
                className="text-2xl md:text-4xl font-bold mb-5 text-white drop-shadow-sm"
              >
                {post.title}
              </h2>

              <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium">
                <span className="px-3 py-1 bg-zinc-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <User size={14} aria-hidden="true" /> {post.author}
                </span>
                <span className="px-3 py-1 bg-zinc-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <Calendar size={14} aria-hidden="true" /> {post.date}
                </span>
                <span className="px-3 py-1 bg-zinc-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <Clock size={14} aria-hidden="true" /> {post.readTime}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-12 max-w-3xl mx-auto">
            {content ? (
              <div
                className="prose dark:prose-invert prose-lg max-w-none
                prose-headings:font-bold prose-headings:text-foreground prose-h3:text-2xl prose-h3:mt-8
                prose-p:text-muted-foreground prose-p:leading-8
                prose-a:text-foreground prose-a:underline
                prose-code:bg-muted prose-code:text-foreground prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
                prose-pre:bg-muted prose-pre:border prose-pre:border-border"
                dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(content) }}
              />
            ) : (
              <p className="text-sm text-muted-foreground py-8 text-center">Loading article...</p>
            )}

            <div className="my-12 p-8 border border-border rounded-2xl bg-muted/50 shadow-sm text-center">
              <p className="text-muted-foreground mb-2 font-medium">
                Ready to put this into practice?
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Start coding instantly with our live editor
              </h3>
              <Button size="lg" onClick={onClose} className="rounded-full px-8 h-11 shadow-sm">
                Launch Editor
                <ChevronRight size={18} className="ml-2" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
