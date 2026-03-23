"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import ScrollReveal from "@/components/ScrollReveal";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="mb-16 space-y-2">
            <Link href="/" className="text-sm text-gray-400 hover:text-black dark:hover:text-white transition-colors">
              ← Back home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mt-4">Products</h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl">
              Apps I&apos;ve built at the intersection of mobile and AI.
            </p>
          </ScrollReveal>

          <div className="space-y-6">
            {products.map((project, i) => (
              <ScrollReveal key={project.id} delay={(i + 1) as 1 | 2}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ProjectCard({ project }: { project: (typeof products)[number] }) {
  const [activeTab, setActiveTab] = useState<"features" | "architecture" | "tech">("features");

  return (
    <div className="bg-gray-50 dark:bg-zinc-900 border border-black/8 dark:border-white/8 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-8 border-b border-black/6 dark:border-white/6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <Image src={project.iconImg} alt={project.name} width={52} height={52} className="rounded-[12px]" />
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white">{project.name}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{project.tagline}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${
                  project.statusColor === "green"
                    ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20"
                    : "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${project.statusColor === "green" ? "bg-emerald-500" : "bg-amber-500"}`} />
                {project.status}
              </span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl">
              {project.longDescription}
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs + content */}
      <div className="p-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-5">
          <div className="flex gap-1 p-1 bg-black/[0.04] dark:bg-white/[0.05] rounded-lg w-fit">
            {(["features", "architecture", "tech"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-md text-sm capitalize transition-all ${
                  activeTab === tab
                    ? "bg-black dark:bg-white text-white dark:text-black"
                    : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "features" && (
            <ul className="space-y-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                  <span className="text-black dark:text-white mt-0.5 shrink-0 opacity-40">▸</span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "architecture" && (
            <div className="space-y-2">
              {project.architecture.map((a, i) => (
                <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-black/[0.03] dark:bg-white/[0.03] border border-black/6 dark:border-white/5">
                  <span className="text-xs font-mono text-gray-400 dark:text-gray-500 w-20 shrink-0 mt-0.5">{a.layer}</span>
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{a.detail}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "tech" && (
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1.5 text-sm rounded-full bg-black/[0.04] dark:bg-white/[0.06] border border-black/6 dark:border-white/8 text-gray-700 dark:text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Screenshot placeholder */}
        <div className="flex flex-col gap-3">
          <div className="flex-1 bg-white dark:bg-zinc-800 border border-black/6 dark:border-white/6 rounded-xl flex items-center justify-center min-h-[200px] relative overflow-hidden">
            <div className="text-center z-10">
              <Image src={project.iconImg} alt={project.name} width={72} height={72} className="rounded-[16px] mb-2" />
              <p className="text-gray-400 dark:text-gray-600 text-xs">Screenshots coming soon</p>
            </div>
          </div>
          <div className="p-3 bg-white dark:bg-zinc-800 border border-black/6 dark:border-white/6 rounded-xl">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-2 uppercase tracking-widest">Core Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.08] text-gray-600 dark:text-gray-300">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
