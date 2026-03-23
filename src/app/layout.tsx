import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Mert | AI-Powered Mobile Apps",
  description: "I build AI-powered native mobile apps with React Native & Expo",
  openGraph: {
    title: "Mert | AI-Powered Mobile Apps",
    description: "I build AI-powered native mobile apps with React Native & Expo",
    url: "https://codewithmert.dev",
    siteName: "codewithmert.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
