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
            <p className="text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500">
              Work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">
              Products
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl">
              Shipping apps at the intersection of mobile and AI.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden md:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
          >
            View all →
          </Link>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-5">
          {products.map((project, i) => (
            <ScrollReveal key={project.id} delay={(i + 1) as 1 | 2}>
              <Link
                href="/products"
                className="group block bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 rounded-2xl p-7 hover:border-black/15 dark:hover:border-white/15 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Image src={project.iconImg} alt={project.name} width={44} height={44} className="rounded-[10px]" />
                      <div>
                        <h3 className="text-lg font-bold text-black dark:text-white group-hover:opacity-70 transition-opacity">
                          {project.name}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 text-xs">{project.tagline}</p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full shrink-0 ${
                        project.statusColor === "green"
                          ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20"
                          : "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                          project.statusColor === "green" ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>

                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/6 dark:border-white/8 text-gray-600 dark:text-gray-400"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/6 dark:border-white/8 text-gray-400 dark:text-gray-600">
                        +{project.tech.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-sm text-gray-400 dark:text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors">
                    <span>View details</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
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
