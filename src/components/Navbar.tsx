"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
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
          ? "bg-[#faf6ee]/90 backdrop-blur-md border-b border-[#c5a56a]/30 shadow-[0_6px_24px_rgba(26,40,30,0.06)]"
          : "bg-[#faf6ee]/75 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          href="/#home"
          className="inline-flex items-center gap-3 group shrink-0"
          aria-label={`${PROFILE.name} Home`}
        >
          <span className="w-9 h-9 rounded-full bg-[#dde4d7] border border-[#c5a56a]/60 flex items-center justify-center font-editorial text-sm font-semibold tracking-wide text-[#1a281e] group-hover:bg-[#4a5840] group-hover:text-[#faf6ee] transition-colors">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline font-editorial text-lg font-semibold tracking-tight text-[#1a281e] group-hover:text-[#4a5840] transition-colors">
            {PROFILE.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-full text-xs font-medium tracking-wide text-[#3f5043] hover:text-[#1a281e] hover:bg-[#dde4d7]/60 transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a56a]/45 bg-[#f2ece1] px-3.5 py-2 text-xs font-medium text-[#1a281e] hover:border-[#4a5840] hover:bg-[#dde4d7]/70 transition-colors"
            aria-label="GitHub Profile"
          >
            <GitHubIcon className="w-3.5 h-3.5 text-[#4a5840]" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#c5a56a]/45 bg-[#f2ece1] text-[#4a5840] hover:border-[#4a5840] hover:bg-[#dde4d7]/70 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-[#c5a56a]/45 bg-[#f2ece1] text-[#1a281e] hover:bg-[#dde4d7] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#c5a56a]/30 bg-[#faf6ee]/98 backdrop-blur-md px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#1a281e] hover:bg-[#dde4d7]/60 transition-colors"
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
