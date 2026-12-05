'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { blogPosts, BlogPost } from '@/data/blogPosts';
import { Button } from '@/components/ui/button';

export function BlogSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedPost = blogPosts.find((p) => p.id === selectedId);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  useEffect(() => {
    if (!emblaApi) return;

    const interval = setInterval(() => {
      if (!selectedId) {
        emblaApi.scrollNext();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [emblaApi, selectedId]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-20 bg-muted/40 relative overflow-hidden">
      <div className="container px-4 mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-foreground"
            >
              Connect. Learn. <span className="text-primary">Evolve.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground"
            >
              Explore our curated library of JavaScript interview questions, modern hooks
              cheatsheets, and coding trends.
            </motion.p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full bg-card border-border"
              aria-label="Previous article"
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full bg-card border-border"
              aria-label="Next article"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex -ml-6 py-4">
            {blogPosts.map((post, index) => (
              <div
                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-6 min-w-0"
                key={post.id}
              >
                <BlogCard post={post} index={index} onClick={() => setSelectedId(post.id)} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedPost && (
          <BlogModal post={selectedPost} onClose={() => setSelectedId(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function BlogCard({
  post,
  index,
  onClick,
}: {
  post: BlogPost;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      layoutId={`card-${post.id}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group cursor-pointer rounded-2xl bg-card text-card-foreground border border-border overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col h-full"
    >
      <motion.div
        layoutId={`image-${post.id}`}
        className={`h-44 w-full ${post.image} relative p-5 flex flex-col justify-between`}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-slate-950/30" />
        <div className="relative z-10 flex justify-between items-start">
          <span className="px-3 py-1 text-xs font-semibold bg-slate-950/75 text-white rounded-full border border-white/20">
            {post.tags[0]}
          </span>
        </div>
        <div className="relative z-10 text-white text-sm font-medium flex items-center gap-2">
          <Calendar size={14} /> {post.date}
        </div>
      </motion.div>

      <div className="p-6 flex flex-col flex-1 bg-card">
        <motion.h3
          layoutId={`title-${post.id}`}
          className="text-xl font-bold mb-2.5 text-foreground group-hover:text-primary transition-colors line-clamp-2"
        >
          {post.title}
        </motion.h3>
        <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4 border-t border-border">
          <span className="flex items-center gap-1.5 font-medium">
            <Clock size={12} /> {post.readTime}
          </span>
          <span className="flex items-center gap-1 text-primary font-semibold group-hover:translate-x-1 transition-transform">
            Read more <ChevronRight size={14} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function BlogModal({ post, onClose }: { post: BlogPost; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
      />

      <motion.div
        layoutId={`card-${post.id}`}
        className="w-full max-w-4xl h-[85vh] bg-card text-card-foreground rounded-2xl shadow-2xl overflow-hidden relative z-50 flex flex-col border border-border"
      >
        <div className="h-12 bg-muted border-b border-border flex items-center px-4 justify-between shrink-0 z-40">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              aria-label="Close article"
              className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-xs cursor-pointer group flex items-center justify-center"
            >
              <X
                size={9}
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </button>
            <div className="w-3.5 h-3.5 rounded-full bg-amber-400 shadow-xs" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-xs" />
          </div>
          <div className="text-xs font-mono text-muted-foreground flex-1 text-center font-medium">
            livecodeshare.app / blog / {post.id}
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-muted-foreground hover:text-foreground p-1 rounded-md cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-card">
          <motion.div
            layoutId={`image-${post.id}`}
            className={`min-h-[240px] ${post.image} w-full relative p-6 md:p-8 flex flex-col justify-end`}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-slate-950/20" />

            <div className="relative z-10 w-full max-w-3xl mx-auto">
              <motion.h2
                layoutId={`title-${post.id}`}
                className="text-2xl md:text-4xl font-bold mb-5 text-white drop-shadow-sm"
              >
                {post.title}
              </motion.h2>

              <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium">
                <span className="px-3 py-1 bg-slate-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <User size={14} /> {post.author}
                </span>
                <span className="px-3 py-1 bg-slate-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <Calendar size={14} /> {post.date}
                </span>
                <span className="px-3 py-1 bg-slate-900/90 text-white rounded-full border border-white/20 flex items-center gap-1.5 shadow-sm">
                  <Clock size={14} /> {post.readTime}
                </span>
              </div>
            </div>
          </motion.div>

          <div className="p-6 md:p-12 max-w-3xl mx-auto">
            <div
              className="prose dark:prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-foreground prose-h3:text-2xl prose-h3:mt-8
              prose-p:text-muted-foreground prose-p:leading-8
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-code:bg-muted prose-code:text-foreground prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-muted prose-pre:border prose-pre:border-border"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="my-12 p-8 border border-border rounded-2xl bg-muted/50 shadow-sm text-center">
              <p className="text-muted-foreground mb-2 font-medium">
                Ready to put this into practice?
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Start coding instantly with our live editor
              </h3>
              <Button size="lg" onClick={onClose} className="rounded-full px-8 h-11 shadow-sm">
                Launch Editor
                <ChevronRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
