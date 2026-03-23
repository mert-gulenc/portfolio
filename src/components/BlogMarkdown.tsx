"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Dark theme — VS Code dark+
const darkTheme = {
  'code[class*="language-"]': { color: "#d4d4d4", fontSize: "0.875em", fontFamily: "'SF Mono', 'Fira Code', monospace" },
  'pre[class*="language-"]': { background: "#1e1e1e", padding: "1.25rem", borderRadius: "0.75rem", overflow: "auto", margin: "1.5rem 0", border: "1px solid rgba(255,255,255,0.06)" },
  comment: { color: "#6a9955" },
  prolog: { color: "#6a9955" },
  punctuation: { color: "#d4d4d4" },
  property: { color: "#9cdcfe" },
  tag: { color: "#569cd6" },
  boolean: { color: "#569cd6" },
  number: { color: "#b5cea8" },
  constant: { color: "#9cdcfe" },
  symbol: { color: "#9cdcfe" },
  selector: { color: "#d7ba7d" },
  "attr-name": { color: "#9cdcfe" },
  string: { color: "#ce9178" },
  char: { color: "#ce9178" },
  builtin: { color: "#dcdcaa" },
  operator: { color: "#d4d4d4" },
  entity: { color: "#569cd6" },
  url: { color: "#9cdcfe" },
  keyword: { color: "#569cd6" },
  function: { color: "#dcdcaa" },
  regex: { color: "#d16969" },
  important: { color: "#569cd6", fontWeight: "bold" },
  variable: { color: "#9cdcfe" },
  "class-name": { color: "#4ec9b0" },
  parameter: { color: "#9cdcfe" },
  "template-string": { color: "#ce9178" },
  "template-punctuation": { color: "#ce9178" },
  "attr-value": { color: "#ce9178" },
};

// Light theme — VS Code light
const lightTheme = {
  'code[class*="language-"]': { color: "#1f2937", fontSize: "0.875em", fontFamily: "'SF Mono', 'Fira Code', monospace" },
  'pre[class*="language-"]': { background: "#f5f5f5", padding: "1.25rem", borderRadius: "0.75rem", overflow: "auto", margin: "1.5rem 0", border: "1px solid rgba(0,0,0,0.06)" },
  comment: { color: "#6a737d" },
  prolog: { color: "#6a737d" },
  punctuation: { color: "#24292e" },
  property: { color: "#005cc5" },
  tag: { color: "#22863a" },
  boolean: { color: "#005cc5" },
  number: { color: "#005cc5" },
  constant: { color: "#005cc5" },
  symbol: { color: "#005cc5" },
  selector: { color: "#6f42c1" },
  "attr-name": { color: "#6f42c1" },
  string: { color: "#032f62" },
  char: { color: "#032f62" },
  builtin: { color: "#6f42c1" },
  operator: { color: "#d73a49" },
  keyword: { color: "#d73a49" },
  function: { color: "#6f42c1" },
  "class-name": { color: "#6f42c1" },
  variable: { color: "#e36209" },
  "attr-value": { color: "#032f62" },
};

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all
        bg-white/10 hover:bg-white/20 text-white/60 hover:text-white/90"
    >
      {copied ? (
        <>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}

export default function BlogMarkdown({ content }: { content: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");
          const inline = !match;

          if (inline) {
            return (
              <code
                className="px-1.5 py-0.5 rounded text-sm bg-black/[0.06] dark:bg-white/[0.1] text-black dark:text-gray-200"
                style={{ fontFamily: "'SF Mono', 'Fira Code', monospace" }}
                {...props}
              >
                {children}
              </code>
            );
          }

          const codeString = String(children).replace(/\n$/, "");

          return (
            <div className="relative group">
              <CopyButton code={codeString} />
              <SyntaxHighlighter
                language={match[1]}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                style={isDark ? (darkTheme as any) : (lightTheme as any)}
                PreTag="div"
                customStyle={{ borderRadius: "0.75rem", fontSize: "0.875rem" }}
              >
                {codeString}
              </SyntaxHighlighter>
            </div>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
