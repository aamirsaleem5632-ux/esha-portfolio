"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock, GraduationCap, BookMarked } from "lucide-react";
import { EDUCATION, LEARNING_JOURNEY } from "@/data/portfolio";

export function JourneySection() {
  return (
    <>
      {/* Learning Journey Section */}
      <section id="journey" className="py-20 sm:py-24 border-t border-white/8 bg-[#0c0c12]/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-pink-400">
                Learning Journey
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {LEARNING_JOURNEY.program}
              </h2>
              <p className="text-sm sm:text-base text-zinc-400">
                Structured hands-on training at <strong className="text-zinc-200">{LEARNING_JOURNEY.organization}</strong>{" "}
                with instructor <strong className="text-zinc-200">{LEARNING_JOURNEY.instructor}</strong>.
              </p>
            </div>

            <div className="rounded-2xl border border-pink-400/25 bg-pink-500/10 px-5 py-3.5 shrink-0">
              <p className="text-[11px] font-mono uppercase tracking-wider text-pink-300">
                Current Course Progress
              </p>
              <p className="text-xl font-bold text-white mt-0.5">
                {LEARNING_JOURNEY.completedCount} of {LEARNING_JOURNEY.totalCount} Topics Completed
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Completed Topics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-pink-400" />
                  <h3 className="text-base font-semibold text-white">Completed Modules</h3>
                </div>
                <span className="text-xs font-mono text-pink-300">10 / 16</span>
              </div>

              <ol className="space-y-2.5">
                {LEARNING_JOURNEY.completedTopics.map((topic, index) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 rounded-xl border border-white/6 bg-white/[0.02] px-3.5 py-2.5 text-sm text-zinc-200"
                  >
                    <span className="font-mono text-xs text-pink-400 mt-0.5 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ol>
            </motion.div>

            {/* Upcoming / Pending Topics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#111118] p-6 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-zinc-400" />
                  <h3 className="text-base font-semibold text-white">Upcoming &amp; Pending Topics</h3>
                </div>
                <span className="text-xs font-mono text-zinc-400">In Progress</span>
              </div>

              <ul className="space-y-2.5">
                {LEARNING_JOURNEY.upcomingTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 rounded-xl border border-white/6 bg-white/[0.015] px-3.5 py-2.5 text-sm text-zinc-400"
                  >
                    <BookMarked className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-zinc-500 pt-2 border-t border-white/8">
                Note: This timeline reflects verified progress through 10 of 16 modules; remaining
                agent-orchestration and capstone modules are still ahead.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 sm:py-20 border-t border-white/8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-xs font-mono uppercase tracking-widest text-pink-400">Education</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Academic Foundation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((item) => (
              <div
                key={item.level}
                className="rounded-2xl border border-white/10 bg-[#111118] p-6 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-pink-500/10 border border-pink-400/25 flex items-center justify-center text-pink-300 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-semibold text-white">{item.level}</h3>
                    <span className="rounded-full border border-pink-400/30 bg-pink-500/10 px-2.5 py-0.5 text-[11px] font-mono text-pink-200">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
