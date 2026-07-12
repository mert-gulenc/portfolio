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
              <div className="items-center justify-between bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 rounded-4xl p-4 md:p-7 hover:border-black/15 dark:hover:border-white/15 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <Link href={`/products/${project.id}`} className="group flex items-center gap-3 min-w-0">
                    <Image src={project.iconImg} alt={project.name} width={44} height={44} className="rounded-[10px] shrink-0" />
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-black dark:text-white truncate group-hover:opacity-70 transition-opacity">{project.name}</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-xs truncate">{project.tagline}</p>
                    </div>
                  </Link>
                  {project.links.website && (
                    <a
                      href={project.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full bg-white text-black font-medium border border-black/10 shadow-sm hover:bg-gray-100 transition-colors"
                    >
                      Visit site
                      <span aria-hidden>↗</span>
                    </a>
                  )}
                </div>
              </div>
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
