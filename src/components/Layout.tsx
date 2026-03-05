import { Link, useLocation } from "react-router-dom";
import { Sparkles, Menu, X, Github } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "All Tools", href: "/" },
    { name: "Pricing", href: "/#pricing" },
    { name: "About", href: "/#about" },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans selection:bg-orange-500/20">
      <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-orange-500 p-1.5 rounded-lg text-white group-hover:rotate-12 transition-transform">
                <Sparkles size={20} fill="currentColor" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                CreatorAI<span className="text-orange-500">.tools</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <Github size={20} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-zinc-600 dark:text-zinc-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-500 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <div className="bg-orange-500 p-1.5 rounded-lg text-white">
                  <Sparkles size={16} fill="currentColor" />
                </div>
                <span className="font-bold text-lg">
                  CreatorAI<span className="text-orange-500">.tools</span>
                </span>
              </Link>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xs">
                Supercharge your content creation with our suite of AI-powered tools designed for YouTubers and short-form creators.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-zinc-900 dark:text-white">Tools</h4>
              <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
                <li><Link to="/tools/youtube-title-generator" className="hover:text-orange-500">Title Generator</Link></li>
                <li><Link to="/tools/hook-generator" className="hover:text-orange-500">Hook Generator</Link></li>
                <li><Link to="/tools/script-generator" className="hover:text-orange-500">Script Writer</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-zinc-900 dark:text-white">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
                <li><Link to="#" className="hover:text-orange-500">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-orange-500">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} CreatorAI Tools. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
