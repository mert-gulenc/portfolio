import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/6 dark:border-white/6 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400 dark:text-gray-600">
        <p>© {new Date().getFullYear()} codewithmert.dev</p>
        <div className="flex gap-6">
          <a href="/#about" className="hover:text-black dark:hover:text-white transition-colors">About</a>
          <Link href="/products" className="hover:text-black dark:hover:text-white transition-colors">Products</Link>
          {/* Blog temporarily disabled — re-enable this link to bring the blog back */}
          {/* <Link href="/blog" className="hover:text-black dark:hover:text-white transition-colors">Blog</Link> */}
          <a href="/#contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
