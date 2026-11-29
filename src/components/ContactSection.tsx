"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Globe,
  Sparkles,
  Bot,
  Code2,
  BookOpen,
  Lightbulb,
  Handshake,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, VercelIcon, NetlifyIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

const COLLABORATION_TOPICS = [
  { icon: Bot, label: "AI and AI Agent projects" },
  { icon: Code2, label: "Web development collaborations" },
  { icon: Sparkles, label: "Vibe Coding and AI-assisted development" },
  { icon: BookOpen, label: "Learning and knowledge-sharing opportunities" },
  { icon: Lightbulb, label: "Technical discussions and creative project ideas" },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-t border-white/10 bg-[#09090d] overflow-hidden"
    >
      {/* Soft blurred glowing orange & electric blue ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-500/12 blur-[130px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#12121a] via-[#0e0e14] to-[#11131c] p-7 sm:p-12 shadow-[0_24px_80px_rgba(0,0,0,0.55)] relative overflow-hidden"
        >
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-orange-400/75 via-pink-400/55 to-sky-400/75" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Closing Headline, Supporting Copy & Get in Touch CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3.5 py-1.5 text-xs font-mono text-orange-300">
                <Handshake className="w-3.5 h-3.5 text-orange-400" />
                <span>Closing Call to Action</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                Let&apos;s Build Something{" "}
                <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">
                  Meaningful Together.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                I&apos;m always interested in exploring new ideas, building intelligent digital
                experiences, learning new technologies, and connecting with people who share a
                passion for innovation.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {COLLABORATION_TOPICS.map((topic) => {
                  const Icon = topic.icon;
                  return (
                    <li
                      key={topic.label}
                      className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200"
                    >
                      <Icon className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{topic.label}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_rgba(251,146,60,0.35)] hover:brightness-110 hover:-translate-y-0.5 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/10 px-5 py-3.5 text-sm font-semibold text-sky-200 hover:bg-sky-500/20 hover:border-sky-400/60 hover:-translate-y-0.5 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-300" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-sky-300" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Verified Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#09090d]/85 p-6 space-y-5"
            >
              <div className="border-b border-white/10 pb-4">
                <p className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                  Verified Contact Details
                </p>
                <h3 className="text-lg font-semibold text-white mt-1">{PROFILE.name}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">{PROFILE.positioning}</p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 hover:border-orange-400/45 hover:bg-orange-500/[0.05] transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-orange-500/15 border border-orange-400/30 flex items-center justify-center text-orange-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-zinc-400">Email</p>
                      <p className="text-xs sm:text-sm font-medium text-zinc-100 truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-orange-300 shrink-0" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 hover:border-sky-400/45 hover:bg-sky-500/[0.05] transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
                      <GitHubIcon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-zinc-400">GitHub</p>
                      <p className="text-xs sm:text-sm font-medium text-zinc-100 truncate">
                        github.com/{PROFILE.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-300 shrink-0" />
                </a>

                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 hover:border-pink-400/45 hover:bg-pink-500/[0.05] transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-pink-500/15 border border-pink-400/30 flex items-center justify-center text-pink-300 shrink-0">
                      <Globe className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-zinc-400">Portfolio</p>
                      <p className="text-xs sm:text-sm font-medium text-zinc-100 truncate">
                        esha-portfolio-orpin.vercel.app
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-pink-300 shrink-0" />
                </a>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-zinc-400">Verified Platforms</span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-sky-400/50 hover:-translate-y-0.5 transition-all"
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
                    aria-label="Vercel Portfolio Deployment"
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-white hover:border-orange-400/50 hover:-translate-y-0.5 transition-all"
                  >
                    <VercelIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://cyvnata.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Netlify Deployment (CYVNATA)"
                    className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.03] flex items-center justify-center text-zinc-300 hover:text-[#00C7B7] hover:border-[#00C7B7]/50 hover:-translate-y-0.5 transition-all"
                  >
                    <NetlifyIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
