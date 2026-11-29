"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Terminal, Layers, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE, LEARNING_JOURNEY, PROJECTS } from "@/data/portfolio";

export function Hero() {
  const liveCount = PROJECTS.filter((p) => p.liveUrl).length;

  return (
    <section id="home" className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      {/* Ambient pink & charcoal radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-pink-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-24 w-72 h-72 rounded-full bg-rose-400/10 blur-[110px]"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-pink-400/25 bg-pink-500/10 px-3.5 py-1.5 text-xs font-mono text-pink-200">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            <span>{PROFILE.positioning}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              {PROFILE.name}
            </h1>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-pink-400" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(244,114,182,0.28)] hover:brightness-110 transition-all"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-pink-400/45 hover:bg-pink-500/[0.06] transition-all"
            >
              <span>Contact Me</span>
            </Link>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-zinc-300 hover:text-pink-200 hover:border-pink-400/30 transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-pink-300" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Interactive Visual Summary Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-white/10 bg-[#111118]/90 p-6 shadow-2xl backdrop-blur-md">
            <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-pink-400/60 to-transparent" />

            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse" />
                <span className="font-mono text-xs text-zinc-300">builder-profile.ts</span>
              </div>
              <span className="font-mono text-[11px] text-pink-300/90 bg-pink-500/10 border border-pink-400/20 px-2 py-0.5 rounded-md">
                Active Learner
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Verified Live Deployments</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    {liveCount} Live Web Apps on Vercel &amp; Netlify
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Current Program</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    {LEARNING_JOURNEY.program} ({LEARNING_JOURNEY.completedCount}/{LEARNING_JOURNEY.totalCount} topics)
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Core Approach</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    Context Engineering, Vibe Coding &amp; Hands-On QA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
