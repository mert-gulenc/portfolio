import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | codewithmert.dev`,
    description: post.excerpt,
  };
}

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

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const cover = getCoverStyle(post.tags);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-16">
        {/* Cover */}
        <div
          className="relative h-[280px] md:h-[360px] flex items-end"
          style={{ background: cover.gradient }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {cover.imgSrc ? (
              <img src={cover.imgSrc} alt="" className="w-24 h-24 object-contain opacity-40 select-none" />
            ) : (
              <span className="text-8xl opacity-30 select-none">{cover.icon}</span>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="relative max-w-3xl mx-auto w-full px-6 pb-10">
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {post.title}
            </h1>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 pt-10">
          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-10 pb-10 border-b border-black/6 dark:border-white/6">
            <Link href="/blog" className="hover:text-black dark:hover:text-white transition-colors">
              ← All posts
            </Link>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <article className="prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </article>

          <div className="mt-16 pt-8 border-t border-black/6 dark:border-white/6">
            <Link href="/blog" className="text-black dark:text-white hover:opacity-60 transition-opacity">
              ← Back to all posts
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
