"use client";

import Link from "next/link";
import { useRef } from "react";
import ScrollReveal from "./ScrollReveal";

interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
}

interface CoverStyle {
  gradient: string;
  icon?: string;
  imgSrc?: string;
}

function getCoverStyle(tags: string[]): CoverStyle {
  const t = tags.map((x) => x.toLowerCase()).join(" ");
  if (t.includes("react navigation"))
    return {
      gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
      imgSrc: "/images/react-navigation-logo.svg",
    };
  if (t.includes("ai") || t.includes("llm") || t.includes("streaming"))
    return { gradient: "linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 60%, #38bdf8 100%)", icon: "⚡" };
  if (t.includes("expo") || t.includes("routing"))
    return { gradient: "linear-gradient(135deg, #064e3b 0%, #10b981 60%, #6ee7b7 100%)", icon: "📱" };
  if (t.includes("react native"))
    return { gradient: "linear-gradient(135deg, #7c2d12 0%, #ea580c 60%, #fb923c 100%)", icon: "⚛️" };
  if (t.includes("mcp"))
    return { gradient: "linear-gradient(135deg, #1e1b4b 0%, #4f46e5 60%, #818cf8 100%)", icon: "🔌" };
  return { gradient: "linear-gradient(135deg, #1f2937 0%, #374151 60%, #6b7280 100%)", icon: "📝" };
}

export default function BlogScrollClient({ posts }: { posts: Post[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "right" ? 320 : -320, behavior: "smooth" });
  };

  return (
    <section id="blog" className="py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal className="flex items-end justify-between mb-10">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500">Writing</p>
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">Blog</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-sm">
              React Native, Expo & AI — in the wild.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white hover:border-black/20 dark:hover:border-white/20 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <Link
              href="/blog"
              className="hidden md:inline-flex text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors ml-2"
            >
              All posts →
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {posts.length === 0 ? (
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center py-20 text-gray-400 border border-black/6 dark:border-white/6 rounded-2xl">
            <p className="text-4xl mb-3">✍️</p>
            <p>Posts coming soon...</p>
          </div>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="blog-scroll flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
          style={{ paddingLeft: "max(24px, calc((100vw - 1152px) / 2))", paddingRight: "24px" }}
        >
          {posts.map((post, i) => {
            const cover = getCoverStyle(post.tags);
            return (
              <ScrollReveal
                key={post.slug}
                delay={Math.min(i + 1, 4) as 1 | 2 | 3 | 4}
                className="shrink-0 snap-start"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block w-[260px] md:w-[290px] rounded-2xl overflow-hidden border border-black/8 dark:border-white/8 bg-white dark:bg-zinc-900 hover:scale-[1.02] transition-transform duration-300"
                >
                  {/* Cover */}
                  <div className="h-[180px] relative overflow-hidden" style={{ background: cover.gradient }}>
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
                    <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-white/5" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      {cover.imgSrc ? (
                        <img src={cover.imgSrc} alt="" className="w-16 h-16 object-contain drop-shadow-lg select-none opacity-90" />
                      ) : (
                        <span className="text-6xl drop-shadow-lg select-none">{cover.icon}</span>
                      )}
                    </div>
                    {post.tags[0] && (
                      <div className="absolute top-3 left-3">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-black/25 text-white/90 backdrop-blur-sm">
                          {post.tags[0]}
                        </span>
                      </div>
                    )}
                  </div>
                  {/* Body */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-sm font-semibold text-black dark:text-white leading-snug group-hover:opacity-60 transition-opacity line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-1 text-[11px] text-gray-400 dark:text-gray-600">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}

          {/* All posts card */}
          <ScrollReveal delay={4} className="shrink-0 snap-start self-center">
            <Link
              href="/blog"
              className="group flex flex-col items-center justify-center w-[150px] h-[280px] rounded-2xl border border-black/8 dark:border-white/8 hover:border-black/20 dark:hover:border-white/20 transition-colors text-center px-4 gap-3"
            >
              <div className="w-12 h-12 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center group-hover:border-black/20 dark:group-hover:border-white/20 transition-colors">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors font-medium">
                All posts
              </span>
            </Link>
          </ScrollReveal>
        </div>
      )}
    </section>
  );
}
