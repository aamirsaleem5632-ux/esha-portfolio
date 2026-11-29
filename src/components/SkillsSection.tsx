"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#faf6ee]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-2 mb-12">
          <p className="font-script-accent text-2xl text-[#4a5840]">Skills &amp; Craft</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a281e]">
            Capabilities grounded in real projects.
          </h2>
          <p className="text-sm sm:text-base text-[#3f5043]">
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
              className="rounded-2xl border border-[#c5a56a]/40 bg-[#f2ece1]/70 p-6 space-y-5 hover:border-[#4a5840]/55 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                  {group.title}
                </h3>
                <span className="rounded-full border border-[#c5a56a]/50 bg-[#faf6ee] px-3 py-1 text-[11px] font-mono text-[#35412d]">
                  {group.tier}
                </span>
              </div>

              <p className="text-sm text-[#3f5043] leading-relaxed">{group.description}</p>

              <ul className="space-y-2.5 pt-1">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-xl border border-[#c5a56a]/25 bg-[#faf6ee] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-sm font-medium text-[#1a281e]">{item.name}</span>
                    <span className="text-xs text-[#3f5043]">{item.note}</span>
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
