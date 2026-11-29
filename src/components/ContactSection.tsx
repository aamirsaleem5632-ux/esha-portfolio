"use client";

import { useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowRight, Globe, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [touchMessage, setTouchMessage] = useState<string | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleGetInTouch = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setTouchMessage(`Opening mail app — ${PROFILE.email} is also copied to your clipboard.`);
    } catch {
      setTouchMessage(`Opening mail app for ${PROFILE.email}.`);
    }
    window.location.href = `mailto:${PROFILE.email}`;
  };

  return (
    <section
      id="contact"
      onMouseMove={handleMove}
      className="relative py-20 sm:py-24 bg-[#35412d] text-[#faf6ee] overflow-hidden"
    >
      {/* Subtle cursor-following champagne-gold glow */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(500px circle at ${spot.x}% ${spot.y}%, rgba(197, 165, 106, 0.16), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/50 bg-[#faf6ee]/10 px-4 py-1.5 text-xs font-mono text-[#dfd0ae]">
              <Sparkles className="w-3.5 h-3.5 text-[#c5a56a]" />
              <span>Let&apos;s Connect</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#faf6ee] leading-[1.1]">
              Let&apos;s Build Something Meaningful Together.
            </h2>

            <p className="text-sm sm:text-base text-[#dde4d7] leading-relaxed max-w-2xl">
              I&apos;m always interested in exploring AI and AI Agent projects, web development
              collaborations, Vibe Coding discussions, and learning opportunities with builders,
              instructors, and teams.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={handleGetInTouch}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#faf6ee] px-7 py-3.5 text-sm font-semibold text-[#1a281e] shadow-md hover:bg-[#dfd0ae] hover:-translate-y-0.5 transition-all"
              >
                <Mail className="w-4 h-4 text-[#4a5840]" />
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 text-[#4a5840] transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/65 bg-transparent px-6 py-3.5 text-sm font-medium text-[#faf6ee] hover:bg-[#faf6ee]/10 hover:-translate-y-0.5 transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#dfd0ae]" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#dfd0ae]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {touchMessage && (
              <p role="status" aria-live="polite" className="text-xs font-mono text-[#dfd0ae]">
                {touchMessage}
              </p>
            )}
          </div>

          {/* Verified Contact Details Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#c5a56a]/45 bg-[#283322]/90 p-6 space-y-4">
            <div className="border-b border-[#c5a56a]/25 pb-3.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#dfd0ae]">
                Direct Contact
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#faf6ee] mt-1">
                {PROFILE.name}
              </h3>
              <p className="text-xs text-[#dde4d7]/85 mt-0.5">{PROFILE.positioning}</p>
            </div>

            <div className="space-y-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#faf6ee]/5 p-3.5 hover:border-[#c5a56a]/70 hover:bg-[#faf6ee]/10 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                    {PROFILE.email}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#faf6ee]/5 p-3.5 hover:border-[#c5a56a]/70 hover:bg-[#faf6ee]/10 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GitHubIcon className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                    github.com/{PROFILE.githubHandle}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#faf6ee]/5 p-3.5 hover:border-[#c5a56a]/70 hover:bg-[#faf6ee]/10 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedInIcon className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                    LinkedIn Profile
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>

              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#c5a56a]/25 bg-[#faf6ee]/5 p-3.5 hover:border-[#c5a56a]/70 hover:bg-[#faf6ee]/10 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Globe className="w-4 h-4 text-[#dfd0ae] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#faf6ee] truncate">
                    esha-portfolio-orpin.vercel.app
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#dfd0ae] transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
