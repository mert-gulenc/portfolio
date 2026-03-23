export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>
          © {new Date().getFullYear()} codewithmert.dev — Built with Next.js &
          Tailwind
        </p>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-gray-400 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-gray-400 transition-colors">
            Projects
          </a>
          <a href="#blog" className="hover:text-gray-400 transition-colors">
            Blog
          </a>
          <a href="#contact" className="hover:text-gray-400 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
