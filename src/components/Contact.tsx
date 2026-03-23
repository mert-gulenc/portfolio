"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/mert-gulenc",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  // {
  //   name: "X / Twitter",
  //   href: "https://x.com/codewithmert",
  //   icon: (
  //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  //       <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "LinkedIn",
  //   href: "https://linkedin.com/in/codewithmert",
  //   icon: (
  //     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
  //       <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  //     </svg>
  //   ),
  // },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:hello@codewithmert.dev?subject=Hello from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`;
    window.open(mailtoLink);
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-black/6 dark:border-white/6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="mb-16 space-y-2">
          <p className="text-xs font-medium tracking-widest uppercase text-gray-400 dark:text-gray-500">
            Say hello
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white">
            Get in Touch
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl">
            Have a project idea or want to chat about AI & mobile?
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal delay={1}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-black/8 dark:border-white/8 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-black/20 dark:focus:border-white/20 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-black/8 dark:border-white/8 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-black/20 dark:focus:border-white/20 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 dark:text-gray-400 mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-black/8 dark:border-white/8 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:border-black/20 dark:focus:border-white/20 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-medium hover:opacity-80 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                {status === "sent" ? "Message sent ✓" : "Send Message"}
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={2} className="space-y-6">
            <div className="space-y-3">
              <div className="p-5 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 space-y-1">
                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">Email</p>
                <a
                  href="mailto:hello@codewithmert.dev"
                  className="text-black dark:text-white hover:opacity-60 transition-opacity"
                >
                  hello@codewithmert.dev
                </a>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 space-y-1">
                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">Location</p>
                <p className="text-black dark:text-white">Istanbul, Turkey 🇹🇷</p>
              </div>
              <div className="p-5 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 space-y-1">
                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">Availability</p>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open to freelance & consulting
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    className="p-3 rounded-xl bg-gray-50 dark:bg-zinc-900 border border-black/6 dark:border-white/6 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:border-black/15 dark:hover:border-white/15 transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
