import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 space-y-3">
            <Link href="/" className="text-sm text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              ← Back home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mt-4">Products</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Apps I&apos;ve built at the intersection of mobile and AI.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative block rounded-3xl overflow-hidden bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 hover:border-black/12 dark:hover:border-white/12 transition-all hover:shadow-lg dark:hover:shadow-black/40"
              >
                {/* Screenshot area */}
                <div className="relative h-72 bg-gradient-to-br from-zinc-800 to-zinc-950 dark:from-zinc-900 dark:to-black overflow-hidden flex items-end justify-center">
                  {product.screenshots.length > 0 ? (
                    <div className="flex items-end justify-center gap-4 px-8 pb-0">
                      {product.screenshots.slice(0, 2).map((s, i) => (
                        <div
                          key={i}
                          className={`relative shrink-0 ${
                            i === 0
                              ? "w-[120px] translate-y-4"
                              : "w-[120px] translate-y-8 opacity-80"
                          }`}
                        >
                          <Image
                            src={s.dark}
                            alt={`${product.name} screenshot ${i + 1}`}
                            width={240}
                            height={520}
                            className="w-full h-auto rounded-[14px] shadow-2xl"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image
                        src={product.iconImg}
                        alt={product.name}
                        width={80}
                        height={80}
                        className="rounded-[18px] opacity-40"
                      />
                    </div>
                  )}
                  {/* Bottom gradient fade */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 dark:from-zinc-900 to-transparent" />
                </div>

                {/* Info */}
                <div className="px-6 py-5">
                  <div className="flex items-center gap-3 mb-2">
                    <Link href={`/products/${product.slug}`} className="flex items-center gap-3 min-w-0">
                      <Image
                        src={product.iconImg}
                        alt={product.name}
                        width={36}
                        height={36}
                        className="rounded-[8px] shrink-0"
                      />
                      <div className="min-w-0">
                        <h2 className="font-bold text-black dark:text-white leading-tight truncate">{product.name}</h2>
                        <p className="text-xs text-gray-400 truncate">{product.tagline}</p>
                      </div>
                    </Link>
                    {product.links.website && (
                      <a
                        href={product.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto shrink-0 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-white text-black font-medium border border-black/10 shadow-sm hover:bg-gray-100 transition-colors"
                      >
                        Visit site
                        <span aria-hidden>↗</span>
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{product.description}</p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm text-black dark:text-white font-medium group-hover:opacity-60 transition-opacity"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
