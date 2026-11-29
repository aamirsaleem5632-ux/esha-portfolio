"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#journey", label: "Journey" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090d]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          href="/#home"
          className="inline-flex items-center gap-3 group shrink-0"
          aria-label={`${PROFILE.name} Home`}
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400/20 to-pink-600/10 border border-pink-400/35 flex items-center justify-center font-mono text-xs font-bold tracking-wider text-pink-300 group-hover:border-pink-400/70 transition-colors">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-pink-200 transition-colors">
            Esha Amir Choudhary
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-pink-200 hover:bg-white/[0.04] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-200 hover:border-pink-400/40 hover:text-pink-200 transition-colors"
            aria-label="GitHub Profile"
          >
            <GitHubIcon className="w-3.5 h-3.5 text-pink-300" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-200 hover:border-pink-400/40 hover:text-pink-200 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0d0d13]/95 backdrop-blur-xl px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-pink-200 hover:bg-white/[0.05] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
