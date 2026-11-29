"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-white/8 bg-[#0c0c12]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-pink-400">
            Skills &amp; Technologies
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Honest capabilities grounded in real projects.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Technologies and workflows I have used directly across my repositories—distinguishing
            hands-on frontend delivery from AI-assisted workflows and areas I am actively exploring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-5 hover:border-pink-400/30 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <span className="rounded-full border border-pink-400/25 bg-pink-500/10 px-2.5 py-1 text-[11px] font-mono text-pink-200">
                  {group.tier}
                </span>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">{group.description}</p>

              <ul className="space-y-3 pt-1">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-xl border border-white/6 bg-white/[0.02] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-sm font-medium text-zinc-100">{item.name}</span>
                    <span className="text-xs text-zinc-400">{item.note}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
