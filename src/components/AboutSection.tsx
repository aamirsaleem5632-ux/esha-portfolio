"use client";

import { motion } from "framer-motion";
import { Compass, Code2, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "AI-Assisted Building",
    text: "Using Context Engineering, AGENT.md specifications, and modern AI coding tools to move from idea to working product cleanly.",
  },
  {
    icon: Code2,
    title: "Practical Web Delivery",
    text: "Shipping responsive Next.js, React, and vanilla web applications with real routing, form validation, and live deployments.",
  },
  {
    icon: Compass,
    title: "Continuous Learning",
    text: "Inspecting code, fixing real mobile and contrast bugs, running tests, and steadily expanding into AI agents and backend workflows.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-white/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-pink-400">About Me</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Turning curiosity into shipped digital products.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-zinc-300 leading-relaxed text-sm sm:text-base">
            <p>
              I&apos;m an aspiring AI developer and Vibe Coder based in Pakistan, focused on building
              practical web applications and learning how intelligent tools and AI agents work under the
              hood.
            </p>
            <p>
              Rather than treating AI as magic, I focus on structured workflows—writing clear context
              specifications, breaking problems down into manageable steps, testing real browser behavior,
              and fixing layout or logic issues before shipping to production.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-[#111118] p-6 hover:border-pink-400/35 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{pillar.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{pillar.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
