"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-16 space-y-3">
            <Link
              href="/"
              className="text-sm text-gray-500 hover:text-violet-400 transition-colors"
            >
              ← Back home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mt-4">
              Projects
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              Apps I&apos;ve built at the intersection of mobile and AI.
            </p>
          </div>

          {/* Projects */}
          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [activeTab, setActiveTab] = useState<
    "features" | "architecture" | "tech"
  >("features");

  return (
    <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
      {/* Card header */}
      <div className="p-8 border-b border-white/5">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{project.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-white">{project.name}</h2>
                <p className="text-violet-400 text-sm">{project.tagline}</p>
              </div>
              <span
                className={`ml-2 inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${
                  project.statusColor === "green"
                    ? "bg-green-500/10 text-green-400 border border-green-500/20"
                    : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    project.statusColor === "green"
                      ? "bg-green-400"
                      : "bg-yellow-400"
                  }`}
                />
                {project.status}
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-2xl">
              {project.longDescription}
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-2 shrink-0">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 hover:border-violet-500/50 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
            )}
            {project.links.appStore && (
              <a
                href={project.links.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors text-sm"
              >
                App Store
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Tabs + content */}
      <div className="p-8 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-5">
          {/* Tab buttons */}
          <div className="flex gap-1 p-1 bg-white/5 rounded-lg w-fit">
            {(["features", "architecture", "tech"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-md text-sm capitalize transition-all ${
                  activeTab === tab
                    ? "bg-violet-600 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === "features" && (
            <ul className="space-y-2.5">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm text-gray-300"
                >
                  <span className="text-violet-400 mt-0.5 shrink-0">▸</span>
                  {f}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "architecture" && (
            <div className="space-y-2">
              {project.architecture.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-3 rounded-lg bg-white/[0.03] border border-white/5"
                >
                  <span className="text-xs font-mono text-violet-400 w-20 shrink-0 mt-0.5">
                    {a.layer}
                  </span>
                  <span className="text-gray-300 text-sm">{a.detail}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "tech" && (
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-sm rounded-full bg-white/5 border border-white/10 text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Screenshot placeholder */}
        <div className="flex flex-col gap-3">
          <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-xl flex items-center justify-center min-h-[200px] relative overflow-hidden">
            <div className="text-center z-10">
              <div className="text-5xl mb-2">{project.icon}</div>
              <p className="text-gray-700 text-xs">Screenshots coming soon</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5" />
          </div>
          <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
            <p className="text-xs text-gray-600 mb-2 uppercase tracking-widest">
              Core Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-0.5 rounded bg-violet-500/10 text-violet-300"
                >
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
