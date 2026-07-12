export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: "Live" | "In Development" | "Beta";
  statusColor: "green" | "yellow" | "blue";
  iconImg: string;
  screenshots: { dark: string; light: string }[];
  tech: string[];
  features: string[];
  architecture: { layer: string; detail: string }[];
  links: {
    website?: string;
    github?: string;
    appStore?: string;
    playStore?: string;
  };
}

export const products: Project[] = [
  {
    id: "hooly",
    slug: "hooly",
    name: "Hooly AI",
    tagline: "AI Image Generation & Editing",
    description:
      "A production-grade AI image studio for iOS & Android. Generate images from text, edit and enhance photos, upscale, remove backgrounds, erase objects, and relight — powered by fal.ai's Flux models and gpt-image, all in a polished native UI.",
    longDescription:
      "Hooly is a mobile AI image studio built with React Native & Expo. It turns text prompts into images and packs a full AI editing toolkit — upscale, reframe, background removal, object erase, and lighting control — across four generation models (Flux 2 Pro, Flux Kontext, Nano Banana 2, and GPT Image 2). An async pipeline runs on Supabase Edge Functions that enqueue jobs to fal.ai and reconcile results via signed HMAC webhooks, with per-model cost tracking and storage quotas. The home screen is fully server-driven with A/B variant testing and user segmentation.",
    status: "In Development",
    statusColor: "green",
    iconImg: "/images/hooly-icon.png",
    screenshots: [],
    tech: [
      "React Native 0.85",
      "Expo SDK 56",
      "React 19 + Compiler",
      "TypeScript",
      "fal.ai (Flux)",
      "OpenAI gpt-image",
      "Supabase",
      "Deno Edge Functions",
      "React Query",
      "Reanimated 4",
      "@expo/ui",
      "FlashList",
      "Bun",
    ],
    features: [
      "Text-to-image across 4 models: Flux 2 Pro, Flux Kontext, Nano Banana 2, GPT Image 2",
      "AI editing toolkit: upscale, reframe, background removal, object erase & relight",
      "Reference-image editing with aspect-ratio, resolution & quality controls",
      "Curated templates & presets to kick-start generations",
      "Personal gallery with favorites, archive, batch actions, search & share",
      "Async generation pipeline via fal.ai with signed HMAC webhooks",
      "Per-model cost tracking, billing reconciliation & storage quotas",
      "Server-driven home with A/B variant testing & user segmentation",
      "Apple & Google sign-in via Supabase Auth",
      "Native iOS UI with @expo/ui (SwiftUI) and a native tab bar",
    ],
    architecture: [
      { layer: "UI", detail: "React Native + Expo Router (native tabs) + @expo/ui (SwiftUI components)" },
      { layer: "State", detail: "React Query (persisted to AsyncStorage) + module-level singleton stores" },
      { layer: "Backend", detail: "Supabase (PostgreSQL + Auth + Storage + Edge Functions)" },
      { layer: "Generation", detail: "fal.ai (Flux / gpt-image) via async queue + signed HMAC webhooks" },
      { layer: "Billing", detail: "Per-model pricing, usage rows & pg_cron cost reconciliation" },
      { layer: "Home", detail: "Server-driven section tree with A/B variants & user segments" },
    ],
    links: { website: "https://hooly.ai" },
  },
  {
    id: "mcpy",
    slug: "mcpy",
    name: "MCPy",
    tagline: "AI Chat with MCP Connectors",
    description:
      "A multi-model AI assistant for iOS with Model Context Protocol connectors. Chat across 14+ models, connect Gmail, Drive, Calendar & custom MCP tools, with a persistent memory system — all in a native mobile UI.",
    longDescription:
      "MCPy unifies 14+ AI models (Claude, GPT-5, Gemini, Grok, DeepSeek, Mistral, Kimi…) behind a single chat interface and brings Model Context Protocol to the phone. Users connect MCP servers — Gmail, Google Drive, Google Calendar, Slack, Figma, or custom — via an OAuth 2.0/PKCE flow, then the AI calls those tools with granular per-tool control. A persistent memory system recalls user context across conversations, while extended-thinking, tool-call, and memory events are visualized inline. Backed by Supabase, monetized with RevenueCat, and localized in 7 languages.",
    status: "Beta",
    statusColor: "yellow",
    iconImg: "/images/mcpy-icon.png",
    screenshots: [
      { dark: "/images/mcpy1.png", light: "/images/mcpy1-light.png" },
      { dark: "/images/mcpy2.png", light: "/images/mcpy2-light.png" },
    ],
    tech: [
      "React Native 0.83",
      "Expo SDK 55",
      "TypeScript",
      "MCP (JSON-RPC 2.0)",
      "OAuth 2.0 / PKCE",
      "OpenRouter API",
      "Supabase",
      "MobX",
      "React Query",
      "Zustand",
      "Reanimated 4",
      "@expo/ui",
      "RevenueCat",
      "i18next",
      "SSE Streaming",
    ],
    features: [
      "14+ AI models with free & premium tiers (Claude, GPT-5, Gemini, Grok, DeepSeek, Mistral, Kimi…)",
      "Full MCP client on mobile (JSON-RPC 2.0 over HTTP/SSE)",
      "Connect Gmail, Google Drive, Google Calendar, Slack, Figma & custom MCP servers",
      "OAuth 2.0 + PKCE auth flow with per-tool enable/disable",
      "Inline tool-call visualization and extended-thinking display",
      "Persistent memory system — AI recalls preferences & projects across chats",
      "Real-time streaming chat with context-window management",
      "Voice input & text-to-speech, plus image attachments",
      "Subscriptions via RevenueCat (Free / Premium / Premium+)",
      "Localized in 7 languages with system theme & language detection",
    ],
    architecture: [
      { layer: "UI", detail: "React Native + Expo Router + @expo/ui (SwiftUI-style) + glass effect" },
      { layer: "State", detail: "MobX (persisted) + React Query (server) + Zustand (transient)" },
      { layer: "Backend", detail: "Supabase (PostgreSQL + Auth + Edge Functions + Realtime)" },
      { layer: "MCP", detail: "JSON-RPC 2.0, OAuth 2.0/PKCE, per-tool approval & granular control" },
      { layer: "Streaming", detail: "SSE with ref-based accumulation, throttled ~20 FPS renders" },
      { layer: "Monetization", detail: "RevenueCat subscriptions with usage & cost tracking" },
    ],
    links: { website: "https://usemcpy.com" },
  },
];

export function getProductBySlug(slug: string): Project | undefined {
  return products.find((p) => p.slug === slug);
}
