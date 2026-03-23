"use client";

import { useEffect, useRef } from "react";

const techBadges = [
  "React Native",
  "Expo",
  "TypeScript",
  "AI / LLMs",
  "MCP",
  "Node.js",
];

export default function Hero() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity =
          cursorRef.current.style.opacity === "0" ? "1" : "0";
      }
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-4xl w-full text-center space-y-8">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for freelance projects
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
          <span className="text-white">I build </span>
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            AI‑powered
          </span>
          <br />
          <span className="text-white">native mobile apps</span>
          <span ref={cursorRef} className="text-violet-400 ml-1">
            _
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Indie developer focused on shipping React Native apps that leverage
          the latest AI capabilities — from LLM-powered chat to MCP
          integrations.
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap justify-center gap-3">
          {techBadges.map((badge) => (
            <span
              key={badge}
              className="px-3 py-1.5 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300 hover:border-violet-500/50 hover:text-violet-300 transition-colors cursor-default"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <a
            href="#projects"
            className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-medium transition-all hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-full border border-white/20 hover:border-violet-500/50 text-gray-300 hover:text-white font-medium transition-all hover:scale-105"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 text-xs">
          <span>scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}
