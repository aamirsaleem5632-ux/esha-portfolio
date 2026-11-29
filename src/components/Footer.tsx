import Link from "next/link";
import { Mail, ExternalLink, Globe } from "lucide-react";
import { GitHubIcon, LinkedInIcon, VercelIcon, NetlifyIcon } from "@/components/Icons";
import { PROFILE, VERCEL_DEPLOYMENTS, NETLIFY_DEPLOYMENTS } from "@/data/portfolio";

const FOOTER_NAV = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Portfolio", href: "/#projects" },
  { label: "Services", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07070b] pt-14 pb-20 lg:pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand, Identity & Socials */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/#home" className="inline-flex items-center gap-3 group">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400/20 via-pink-500/15 to-sky-400/20 border border-white/15 flex items-center justify-center font-mono text-xs font-bold text-white group-hover:border-orange-400/50 transition-colors">
                {PROFILE.monogram}
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                <p className="text-[11px] font-mono text-zinc-400">{PROFILE.positioning}</p>
              </div>
            </Link>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
              Exploring AI-powered applications, Vibe Coding, and modern web development through
              hands-on projects from {PROFILE.location}.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Esha Amir Choudhary"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-orange-300 hover:border-orange-400/45 hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-sky-300 hover:border-sky-400/45 hover:-translate-y-0.5 transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 hover:-translate-y-0.5 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Portfolio"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-pink-300 hover:border-pink-400/45 hover:-translate-y-0.5 transition-all"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://stateera.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vercel Projects"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-orange-400/45 hover:-translate-y-0.5 transition-all"
              >
                <VercelIcon className="w-4 h-4" />
              </a>
              <a
                href="https://cyvnata.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Netlify Projects"
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-[#00C7B7] hover:border-[#00C7B7]/45 hover:-translate-y-0.5 transition-all"
              >
                <NetlifyIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-orange-300">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Live Projects — Vercel */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-sky-300">
              <VercelIcon className="w-3 h-3" />
              <span>Vercel Projects</span>
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              {VERCEL_DEPLOYMENTS.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-sky-200 transition-colors"
                  >
                    <span>{site.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Live Projects — Netlify */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-pink-300">
              <NetlifyIcon className="w-3 h-3" />
              <span>Netlify Projects</span>
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              {NETLIFY_DEPLOYMENTS.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-pink-200 transition-colors"
                  >
                    <span>{site.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© 2026 Esha Amir Choudhary. All rights reserved.</p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-zinc-400 hover:text-orange-300 transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
