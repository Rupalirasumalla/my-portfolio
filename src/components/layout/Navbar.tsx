
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed left-0 top-0 z-50 w-full px-4 py-5 md:px-10"
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#EDE3C8]/15 bg-[#1B2A3D]/95 px-5 py-4 shadow-2xl shadow-black/20 backdrop-blur-2xl md:px-8">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-bold tracking-tight text-[#EDE3C8] transition-colors hover:text-[#B97885]"
        >
          PORTFOLIO<span className="text-[#B97885]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-[#EDE3C8]/75 transition-colors duration-300 hover:text-[#B97885]"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#B97885] transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-[#5C1F2E] bg-[#5C1F2E] px-6 py-3 text-sm font-bold text-[#EDE3C8] shadow-lg shadow-[#5C1F2E]/20 transition-all duration-300 hover:scale-105 hover:border-[#EDE3C8] hover:bg-[#EDE3C8] hover:text-[#1B2A3D] sm:flex"
        >
          Let's Talk
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full border border-[#EDE3C8]/20 p-2 text-[#EDE3C8] transition-all hover:border-[#5C1F2E] hover:bg-[#5C1F2E] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-[calc(100%+12px)] overflow-hidden rounded-3xl border border-[#EDE3C8]/15 bg-[#1B2A3D]/[0.98] p-5 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col gap-2">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#EDE3C8]/75 transition-colors hover:bg-[#5C1F2E]/50 hover:text-[#EDE3C8]"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#5C1F2E] px-5 py-3 font-bold text-[#EDE3C8] transition-all hover:bg-[#EDE3C8] hover:text-[#1B2A3D]"
                >
                  Let's Talk
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
