import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Blog | codewithmert.dev",
  description: "Thoughts on React Native, Expo, and AI-powered mobile apps",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-16 space-y-3">
            <Link
              href="/"
              className="text-sm text-gray-500 hover:text-violet-400 transition-colors"
            >
              ← Back home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-4">
              Blog
            </h1>
            <p className="text-gray-400 text-lg">
              Thoughts on React Native, Expo, and building AI-powered mobile
              apps.
            </p>
          </div>

          {/* Posts */}
          {posts.length === 0 ? (
            <div className="text-center py-20 text-gray-600 border border-white/5 rounded-2xl">
              <p className="text-4xl mb-4">✍️</p>
              <p>Posts coming soon...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-violet-500/30 hover:bg-white/[0.05] transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-lg font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <span className="text-gray-600 text-xl group-hover:text-violet-400 transition-colors mt-1">
                      →
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-4 text-xs text-gray-600">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
