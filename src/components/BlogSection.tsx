import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export default function BlogSection() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section id="blog" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 flex items-end justify-between">
          <div className="space-y-3">
            <p className="text-violet-400 text-sm font-medium tracking-widest uppercase">
              Writing
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Blog</h2>
            <p className="text-gray-400 text-lg max-w-xl">
              Thoughts on React Native, Expo, and building AI-powered mobile
              apps.
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden md:flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors text-sm"
          >
            All posts →
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20 text-gray-600 border border-white/5 rounded-2xl">
            <p className="text-4xl mb-4">✍️</p>
            <p>Posts coming soon...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-white/[0.05] transition-all"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-violet-300 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 md:hidden text-center">
          <Link
            href="/blog"
            className="text-violet-400 hover:text-violet-300 transition-colors text-sm"
          >
            All posts →
          </Link>
        </div>
      </div>
    </section>
  );
}
