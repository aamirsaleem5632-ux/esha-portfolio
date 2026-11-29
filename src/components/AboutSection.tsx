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
    text: "Inspecting code, fixing real mobile and contrast issues, running tests, and steadily expanding into AI agents and backend workflows.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-y border-[#c5a56a]/30 bg-[#dde4d7]/45">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-2">
            <p className="font-script-accent text-2xl text-[#4a5840]">About Me</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a281e] leading-[1.1]">
              Turning curiosity into thoughtful digital products.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#3f5043] leading-relaxed text-sm sm:text-base">
            <p>
              I&apos;m an aspiring AI developer and Vibe Coder based in Pakistan, focused on building
              practical web applications and learning how intelligent tools and AI agents work under the
              hood.
            </p>
            <p>
              Through hands-on projects and guided AI-assisted engineering training at Saylani, I
              practice writing clear context specifications, breaking ideas into structured steps,
              testing real browser behavior, and refining responsive details before shipping to
              production.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-[#c5a56a]/40 bg-[#faf6ee] p-6 hover:border-[#4a5840]/60 hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-[#dde4d7] border border-[#c5a56a]/45 flex items-center justify-center text-[#35412d] mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#1a281e] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#3f5043] leading-relaxed">{pillar.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
