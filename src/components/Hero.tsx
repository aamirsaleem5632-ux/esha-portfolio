"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Terminal, Layers, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE, LEARNING_JOURNEY, PROJECTS } from "@/data/portfolio";

export function Hero() {
  const liveCount = PROJECTS.filter((p) => p.liveUrl).length;

  return (
    <section id="home" className="relative pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/25 bg-pink-500/10 px-3.5 py-1.5 text-xs font-mono text-pink-200">
            <Sparkles className="w-3.5 h-3.5 text-pink-300" />
            <span>{PROFILE.positioning}</span>
          </div>

          <div className="space-y-2.5">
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

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-400 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-pink-300 transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-pink-400/45 transition-colors"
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

        {/* Clean At-a-Glance Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono text-xs text-zinc-300">At a Glance</span>
              <span className="font-mono text-[11px] text-pink-300 bg-pink-500/10 border border-pink-400/20 px-2.5 py-0.5 rounded-full">
                Open to Learn &amp; Collaborate
              </span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/20 flex items-center justify-center text-pink-300 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Live Projects</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    {liveCount} Deployed Web Apps on Vercel &amp; Netlify
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/20 flex items-center justify-center text-pink-300 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Current Training</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    Saylani — {LEARNING_JOURNEY.program} ({LEARNING_JOURNEY.completedCount}/{LEARNING_JOURNEY.totalCount})
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-400/20 flex items-center justify-center text-pink-300 shrink-0">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-400">Focus Areas</p>
                  <p className="text-sm font-semibold text-zinc-100 mt-0.5">
                    AI Applications, Vibe Coding &amp; Modern Web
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
