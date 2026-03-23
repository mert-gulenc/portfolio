import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import ScrollReveal from "./ScrollReveal";

export default function ProductsPreview() {
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="mb-12 flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">Products</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl">Apps at the intersection of mobile and AI.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          {products.map((project, i) => (
            <ScrollReveal key={project.id} delay={(i + 1) as 1 | 2}>
              <Link
                href={`/products/${project.id}`}
                className="group block items-center justify-between bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 rounded-4xl p-4 md:p-7 hover:border-black/15 dark:hover:border-white/15 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image src={project.iconImg} alt={project.name} width={44} height={44} className="rounded-[10px]" />
                      <div>
                        <h3 className="text-lg font-bold text-black dark:text-white">{project.name}</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">{project.tagline}</p>
                      </div>
                    </div>
                    {project.status === "Beta" ? (
                      <button
                        role="button"
                        className="text-sm px-4 py-2 rounded-full bg-black dark:bg-white text-white dark:text-black font-medium cursor-pointer"
                      >
                        Join Beta Test
                      </button>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full shrink-0 ${
                          project.statusColor === "green"
                            ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20"
                            : "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20"
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${project.statusColor === "green" ? "bg-emerald-500" : "bg-amber-500"}`} />
                        {project.status}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-6 md:hidden text-center">
          <Link href="/products" className="text-sm text-gray-500 hover:text-black dark:hover:text-white transition-colors">
            View all products →
          </Link>
        </div>
      </div>
    </section>
  );
}
