"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, BookOpen } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";

type FilterOption = "Featured" | ProjectCategory;

const FILTERS: FilterOption[] = ["Featured", "Full-Stack & AI", "Web Applications", "Learning Lab"];

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("Featured");

  const visibleProjects = PROJECTS.filter((project) => {
    if (filter === "Featured") return project.featured;
    return project.category === filter;
  });
  const displayedProjects = filter === "Featured" ? visibleProjects.slice(0, 6) : visibleProjects;

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-white/8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-pink-400">Projects</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Selected projects &amp; case studies.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400">
              Highlighting my top 6 live projects first. Use the tabs to browse all web apps or
              Learning Lab prototypes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? "bg-pink-400 text-zinc-950 font-semibold shadow-[0_0_20px_rgba(244,114,182,0.25)]"
                      : "border border-white/10 bg-[#111118] text-zinc-300 hover:border-pink-400/35 hover:text-pink-200"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
              className="group rounded-2xl border border-white/10 bg-[#111118] overflow-hidden flex flex-col hover:border-pink-400/40 transition-all hover:-translate-y-0.5"
            >
              {/* Visual Preview Banner */}
              <Link
                href={`/projects/${project.slug}`}
                className={`relative block h-40 bg-gradient-to-br ${project.gradient} p-5 border-b border-white/8 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-grid-subtle opacity-40" />
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-black/45 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono text-pink-200">
                      {project.status}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-300 bg-black/35 px-2.5 py-1 rounded-full border border-white/10">
                      {project.hosting}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-pink-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-300 line-clamp-1">{project.tagline}</p>
                    </div>
                    <span className="w-8 h-8 rounded-lg bg-black/40 border border-white/15 flex items-center justify-center text-zinc-200 group-hover:border-pink-400/60 group-hover:text-pink-200 transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <p className="text-sm text-zinc-300 leading-relaxed">{project.summary}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-pink-500/15 border border-pink-400/30 px-3 py-1.5 text-xs font-semibold text-pink-200 hover:bg-pink-500/25 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-pink-400/35 hover:text-pink-200 transition-colors"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-pink-300 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-pink-400" />
                    <span>Details</span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
