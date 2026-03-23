import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products, getProductBySlug } from "@/lib/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | codewithmert.dev`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-24">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-zinc-900 to-black pt-32 pb-0 px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse at 60% 0%, rgba(99,102,241,0.3) 0%, transparent 60%)" }}
          />
          <div className="max-w-5xl mx-auto relative">
            <div className="mb-4">
              <Link href="/products" className="text-sm text-gray-400 hover:text-white transition-colors">
                ← Products
              </Link>
            </div>

            <div className="flex flex-col md:flex-row md:items-end gap-10">
              {/* Left: info */}
              <div className="flex-1 pb-12">
                <div className="flex items-center gap-4 mb-5">
                  <Image
                    src={product.iconImg}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="rounded-[14px]"
                  />
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white">{product.name}</h1>
                    <p className="text-gray-400 mt-1">{product.tagline}</p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full mb-6 ${
                    product.statusColor === "green"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${product.statusColor === "green" ? "bg-emerald-500" : "bg-amber-500"}`} />
                  {product.status}
                </span>

                <p className="text-gray-300 leading-relaxed max-w-xl">{product.longDescription}</p>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {product.tech.slice(0, 6).map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/8 text-gray-300 border border-white/10">
                      {t}
                    </span>
                  ))}
                  {product.tech.length > 6 && (
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/8 text-gray-400 border border-white/10">
                      +{product.tech.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              {/* Right: screenshots */}
              {product.screenshots.length > 0 && (
                <div className="flex items-end justify-center gap-4 shrink-0 pb-0">
                  {product.screenshots.map((s, i) => (
                    <div
                      key={i}
                      className={`relative ${
                        i === 0 ? "w-[140px]" : "w-[140px] translate-y-6 opacity-80"
                      }`}
                    >
                      <Image
                        src={s.dark}
                        alt={`${product.name} screenshot ${i + 1}`}
                        width={280}
                        height={606}
                        className="w-full h-auto rounded-[20px] shadow-2xl shadow-black/60"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 pt-16">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Features */}
            <div>
              <h2 className="text-xl font-bold text-black dark:text-white mb-5">Features</h2>
              <ul className="space-y-3">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <span className="text-black dark:text-white mt-0.5 shrink-0 opacity-30">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture + Tech */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-5">Architecture</h2>
                <div className="space-y-2">
                  {product.architecture.map((a, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 p-3.5 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6"
                    >
                      <span className="text-xs font-mono text-gray-400 w-20 shrink-0 mt-0.5">{a.layer}</span>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{a.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-black dark:text-white mb-5">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {product.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-sm rounded-full bg-gray-50 dark:bg-zinc-900 border border-black/8 dark:border-white/8 text-gray-700 dark:text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
