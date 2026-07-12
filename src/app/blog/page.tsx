import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Blog | codewithmert.dev",
  description: "Thoughts on React Native, Expo, and AI-powered mobile apps",
};

function getCoverStyle(tags: string[]) {
  const t = tags.map((x) => x.toLowerCase()).join(" ");
  if (t.includes("react navigation"))
    return { gradient: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)", imgSrc: "/images/react-navigation-logo.svg" };
  if (t.includes("ai") || t.includes("llm") || t.includes("streaming"))
    return { gradient: "linear-gradient(135deg, #1e3a8a 0%, #0ea5e9 100%)", icon: "⚡" };
  if (t.includes("expo") || t.includes("routing"))
    return { gradient: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)", icon: "📱" };
  if (t.includes("react native"))
    return { gradient: "linear-gradient(135deg, #7c2d12 0%, #ea580c 100%)", icon: "⚛️" };
  return { gradient: "linear-gradient(135deg, #1f2937 0%, #374151 100%)", icon: "📝" };
}

export default function BlogPage() {
  // Blog temporarily disabled — remove the next line to bring the blog back
  notFound();

  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="mb-16 space-y-2">
            <Link href="/" className="text-sm text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              ← Back home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mt-4">Blog</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              React Native, Expo & AI — thoughts from the trenches.
            </p>
          </ScrollReveal>

          {posts.length === 0 ? (
            <div className="text-center py-20 text-gray-400 border border-black/6 dark:border-white/6 rounded-2xl">
              <p className="text-4xl mb-3">✍️</p>
              <p>Posts coming soon...</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post, i) => {
                const cover = getCoverStyle(post.tags);
                return (
                  <ScrollReveal key={post.slug} delay={Math.min((i % 3) + 1, 3) as 1 | 2 | 3}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group block rounded-2xl overflow-hidden border border-black/8 dark:border-white/8 bg-white dark:bg-zinc-900 hover:border-black/15 dark:hover:border-white/15 hover:scale-[1.02] transition-all duration-300"
                    >
                      <div className="h-[160px] relative overflow-hidden" style={{ background: cover.gradient }}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          {cover.imgSrc ? (
                            <img src={cover.imgSrc} alt="" className="w-14 h-14 object-contain drop-shadow-lg select-none opacity-90" />
                          ) : (
                            <span className="text-5xl drop-shadow-lg select-none">{cover.icon}</span>
                          )}
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/5" />
                        {post.tags[0] && (
                          <div className="absolute top-3 left-3">
                            <span className="text-xs px-2.5 py-1 rounded-full bg-black/25 text-white/90 backdrop-blur-sm">
                              {post.tags[0]}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-5 space-y-2">
                        <h2 className="text-sm font-semibold text-black dark:text-white leading-snug group-hover:opacity-70 transition-opacity">
                          {post.title}
                        </h2>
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
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
