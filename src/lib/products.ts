export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: "Live" | "In Development" | "Beta";
  statusColor: "green" | "yellow" | "blue";
  icon: string;
  iconImg: string;
  color: string;
  screenshots: { dark: string; light: string }[];
  tech: string[];
  features: string[];
  architecture: { layer: string; detail: string }[];
  links: {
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
    tagline: "Multi-provider AI Chat App",
    description:
      "A production-grade AI chat app for iOS & Android. Supports 9 AI providers, smart model routing, image generation, web search, and reasoning — all in a polished mobile-first UI.",
    longDescription:
      "Hooly is a feature-rich mobile AI assistant built with React Native & Expo. It connects to OpenRouter's multi-provider API to give users access to GPT-5, Claude Sonnet, Gemini 2.5, DeepSeek, Grok, Llama, Mistral, and more — from a single app. The smart router automatically picks the best model for the task (chat, reasoning, image gen, web search). Built on Supabase for auth, storage, and real-time sync, with a Deno edge function powering the streaming chat proxy.",
    status: "In Development",
    statusColor: "green",
    icon: "💬",
    iconImg: "/images/hooly-icon.png",
    color: "violet",
    screenshots: [],
    tech: [
      "React Native 0.83",
      "Expo 55",
      "TypeScript",
      "OpenRouter API",
      "Supabase",
      "MobX",
      "React Query",
      "Zustand",
      "Reanimated 4",
      "SSE Streaming",
      "Deno Edge Functions",
      "Flash List",
    ],
    features: [
      "9 AI providers: OpenAI, Anthropic, Google, DeepSeek, xAI, Meta, Mistral, Moonshot, Auto",
      "Smart model routing — auto-selects model by intent & complexity",
      "Plugin system: image generation, web search, reasoning/thinking",
      "Real-time SSE streaming with typing indicators",
      "Image attachments with HEIC→JPEG conversion & Supabase Storage",
      "Markdown rendering with syntax highlighting",
      "Drawer navigation with conversation search",
      "Archive, pin, rename & delete conversations",
      "Custom system prompts per conversation",
      "Glass morphism UI with animated mesh gradient backgrounds",
    ],
    architecture: [
      { layer: "UI", detail: "React Native + React Navigation (Drawer + Stack + Bottom Tabs)" },
      { layer: "State", detail: "MobX (persistent settings) + React Query (server state) + Zustand (transient)" },
      { layer: "Backend", detail: "Supabase (PostgreSQL + Auth + Storage + Realtime)" },
      { layer: "AI Layer", detail: "OpenRouter API via Supabase Deno Edge Function (chat-proxy)" },
      { layer: "Streaming", detail: "Server-Sent Events (SSE) with 16ms throttled cache updates" },
      { layer: "Media", detail: "expo-image-picker + expo-image-manipulator → Supabase Storage" },
    ],
    links: {},
  },
  {
    id: "mcpy",
    slug: "mcpy",
    name: "MCPy",
    tagline: "MCP Client for Mobile",
    description:
      "The first mobile MCP (Model Context Protocol) client. Connect Claude and other AI models to external tools and data sources — directly from your iPhone.",
    longDescription:
      "MCPy brings the power of Model Context Protocol to mobile. MCP lets AI models call external tools (Slack, Figma, databases, APIs) with user approval. MCPy implements the full MCP spec on iOS via React Native, including OAuth 2.0/PKCE authentication, tool discovery, and an approval workflow that pauses the AI stream until the user approves each tool call. Powered by OpenRouter for multi-model support and Supabase for backend.",
    status: "Beta",
    statusColor: "yellow",
    icon: "⚡",
    iconImg: "/images/mcpy-icon.png",
    color: "indigo",
    screenshots: [
      { dark: "/images/mcpy1.png", light: "/images/mcpy1-light.png" },
      { dark: "/images/mcpy2.png", light: "/images/mcpy2-light.png" },
    ],
    tech: [
      "React Native 0.83",
      "Expo 55",
      "TypeScript",
      "MCP Protocol (JSONRPC 2.0)",
      "OpenRouter API",
      "Supabase",
      "MobX",
      "React Query",
      "Reanimated 4",
      "OAuth 2.0 / PKCE",
      "SSE Streaming",
      "@expo/ui",
    ],
    features: [
      "Full MCP protocol implementation on mobile (JSONRPC 2.0 over HTTP/SSE)",
      "9 AI providers via OpenRouter (GPT-5, Claude, Gemini, DeepSeek, Grok…)",
      "Smart model router: auto-picks model by intent & complexity",
      "OAuth 2.0 + PKCE auth flow for MCP servers (Slack, Figma, etc.)",
      "Tool approval workflow — stream pauses, user approves/cancels each tool call",
      "Dynamic tool discovery & per-server tool enable/disable",
      "Extended thinking / reasoning content display",
      "Image attachments via Supabase Storage",
      "Conversation archive, search, and management",
      "Glass morphism UI with animated backgrounds (@expo/ui + expo-glass-effect)",
    ],
    architecture: [
      { layer: "UI", detail: "React Native + Expo Router + @expo/ui (SwiftUI-style components)" },
      { layer: "State", detail: "MobX (persistent) + React Query (server) + Zustand (attachments)" },
      { layer: "Backend", detail: "Supabase (PostgreSQL + Auth + Storage + Realtime)" },
      { layer: "AI Layer", detail: "OpenRouter API via Supabase Edge Function (2089-line chat-proxy)" },
      { layer: "MCP", detail: "JSONRPC 2.0, OAuth 2.0/PKCE, tool approval gate in SSE stream" },
      { layer: "Streaming", detail: "SSE with ref-based accumulation, 16ms throttle (~60 FPS renders)" },
    ],
    links: {},
  },
];

export function getProductBySlug(slug: string): Project | undefined {
  return products.find((p) => p.slug === slug);
}
