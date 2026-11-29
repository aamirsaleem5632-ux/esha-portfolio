import Link from "next/link";
import { Mail, ExternalLink, Globe } from "lucide-react";
import { GitHubIcon, LinkedInIcon, VercelIcon, NetlifyIcon } from "@/components/Icons";
import { PROFILE, VERCEL_DEPLOYMENTS, NETLIFY_DEPLOYMENTS } from "@/data/portfolio";

const FOOTER_NAV = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#c5a56a]/35 bg-[#f2ece1] text-[#1a281e] pt-14 pb-20 lg:pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand, Identity & Socials */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/#home" className="inline-flex items-center gap-3 group">
              <span className="w-9 h-9 rounded-full bg-[#dde4d7] border border-[#c5a56a]/60 flex items-center justify-center font-editorial text-sm font-semibold text-[#1a281e] group-hover:bg-[#4a5840] group-hover:text-[#faf6ee] transition-colors">
                {PROFILE.monogram}
              </span>
              <div>
                <p className="font-editorial text-lg font-semibold text-[#1a281e]">
                  {PROFILE.name}
                </p>
                <p className="text-[11px] font-mono text-[#3f5043]">{PROFILE.positioning}</p>
              </div>
            </Link>

            <p className="text-xs text-[#3f5043] leading-relaxed max-w-xs">
              Exploring AI-powered applications, Vibe Coding, and modern web development from{" "}
              {PROFILE.location}.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Esha Amir Choudhary"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Portfolio"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://stateera.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vercel Projects"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <VercelIcon className="w-4 h-4" />
              </a>
              <a
                href="https://cyvnata.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Netlify Projects"
                className="w-9 h-9 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] flex items-center justify-center text-[#35412d] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
              >
                <NetlifyIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#4a5840]">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-[#3f5043]">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#1a281e] font-medium transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Live Projects — Vercel */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#4a5840]">
              <VercelIcon className="w-3 h-3" />
              <span>Vercel Projects</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#3f5043]">
              {VERCEL_DEPLOYMENTS.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#1a281e] transition-colors"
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
            <h3 className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#4a5840]">
              <NetlifyIcon className="w-3 h-3" />
              <span>Netlify Projects</span>
            </h3>
            <ul className="space-y-2 text-xs text-[#3f5043]">
              {NETLIFY_DEPLOYMENTS.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#1a281e] transition-colors"
                  >
                    <span>{site.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#c5a56a]/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#3f5043]">
          <p>© 2026 Esha Amir Choudhary. All rights reserved.</p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[#1a281e] font-medium transition-colors"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
