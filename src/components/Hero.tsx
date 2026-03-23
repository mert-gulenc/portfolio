"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const els = sectionRef.current?.querySelectorAll("[data-reveal]");
    els?.forEach((el, i) => {
      setTimeout(() => el.classList.add("revealed"), i * 120);
    });
  }, []);

  const isDark = !mounted || resolvedTheme === "dark";
  const img1 = isDark ? "/images/mcpy1.png" : "/images/mcpy1-light.png";
  const img2 = isDark ? "/images/mcpy2.png" : "/images/mcpy2-light.png";

  return (
    <section ref={sectionRef} id="about" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 gap-10">
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none" />

      {/* Text */}
      <div className="relative text-center max-w-3xl flex flex-col gap-y-6">
        <h1 data-reveal className="text-5xl font-bold leading-tight tracking-tight text-black dark:text-white">
          Reimagine <span className="text-gray-600 dark:text-gray-400">[</span>
          native
          <span className="text-gray-600 dark:text-gray-400">]</span>
          <br />
          app development
          <br />
          with Expo.
        </h1>

        <p data-reveal data-delay="1" className="text-lg md:text-xl text-gray-700 dark:text-gray-200 leading-relaxed max-w-xl mx-auto">
          Indie developer shipping React Native apps powered by AI — from multi-model chat to full MCP integrations on mobile.
        </p>
      </div>

      {/* Desktop: side by side | Mobile: stacked */}
      <div data-reveal data-delay="2" className="select-none w-full flex justify-center">
        {/* Desktop */}
        <div className="hidden md:flex items-end gap-8">
          <div className="w-[220px] drop-shadow-2xl rotate-3 mb-10">
            <Image src={img1} alt="MCPy app - MCP tool approval" width={390} height={844} className="w-full h-auto" priority />
          </div>
          <div className="w-[220px] drop-shadow-2xl -rotate-3">
            <Image src={img2} alt="MCPy app - model selection" width={390} height={844} className="w-full h-auto" priority />
          </div>
        </div>

        {/* Mobile: stacked */}
        <div className="flex md:hidden flex-col items-center gap-6 w-full px-5">
          <div className="w-full drop-shadow-2xl">
            <Image src={img1} alt="MCPy app - MCP tool approval" width={390} height={844} className="w-full h-auto" priority />
          </div>
          <div className="w-full drop-shadow-2xl">
            <Image src={img2} alt="MCPy app - model selection" width={390} height={844} className="w-full h-auto" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
