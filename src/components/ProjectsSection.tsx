"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

const FEATURED_SLUGS = [
  "stateera",
  "threatguard-ai",
  "optifinance",
  "draftroom",
  "campuscare",
  "safargo",
];

function FeaturedProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4, ry: px * 4 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      className="group rounded-2xl border border-[#c5a56a]/45 bg-[#faf6ee] overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(26,40,30,0.05)] hover:border-[#4a5840]/65 hover:shadow-[0_16px_40px_rgba(26,40,30,0.1)] transition-all"
    >
      {/* Real Website Preview Screenshot */}
      <div
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2ece1] border-b border-[#c5a56a]/30 transition-transform duration-200 ease-out"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} live website screenshot`}
            width={1280}
            height={800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-full border border-[#c5a56a]/60 bg-[#faf6ee]/95 backdrop-blur-sm px-3 py-1 text-[11px] font-mono text-[#1a281e]">
            {project.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#1a281e] group-hover:text-[#4a5840] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-[#4a5840] mt-0.5">{project.tagline}</p>
            </div>
          </div>

          <p className="text-sm text-[#3f5043] leading-relaxed">{project.summary}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#c5a56a]/35 bg-[#f2ece1] px-2.5 py-0.5 text-[11px] font-mono text-[#35412d]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#c5a56a]/25 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-1.5 rounded-full bg-[#4a5840] px-4 py-2 text-xs font-medium text-[#faf6ee] hover:bg-[#35412d] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#dfd0ae]" />
                <span>Live Demo</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a56a]/50 bg-[#f2ece1] px-3.5 py-2 text-xs font-medium text-[#1a281e] hover:border-[#4a5840] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-[#4a5840]" />
                <span>Source Code</span>
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#35412d] hover:text-[#1a281e] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#c5a56a]" />
            <span>Case Study</span>
            <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/link:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const featuredProjects = PROJECTS.filter((p) => FEATURED_SLUGS.includes(p.slug));
  const moreLiveApps = PROJECTS.filter((p) => !FEATURED_SLUGS.includes(p.slug) && p.liveUrl);
  const prototypes = PROJECTS.filter((p) => !p.liveUrl);

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-[#c5a56a]/30 bg-[#f2ece1]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-script-accent text-2xl text-[#4a5840]">Selected Works</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-tight text-[#1a281e]">
              Featured Projects &amp; Live Builds
            </h2>
            <p className="text-sm sm:text-base text-[#3f5043]">
              Six live applications built with Next.js, React, TypeScript, and AI-assisted workflows.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/65 bg-[#faf6ee] px-5 py-2.5 text-xs font-semibold text-[#1a281e] hover:bg-[#4a5840] hover:text-[#faf6ee] hover:border-[#4a5840] transition-colors shrink-0"
          >
            <span>{showAll ? "Show Less" : "View All"}</span>
            <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${showAll ? "rotate-90" : ""}`} />
          </button>
        </div>

        {/* 6 Featured Projects with Real Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {featuredProjects.map((project, idx) => (
            <FeaturedProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* Clean Directory of Additional Live Web Apps & Prototypes (shown on View All) */}
        {showAll && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-[#c5a56a]/30">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1a281e]">
              Additional Live Web Applications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {moreLiveApps.map((app) => (
                <div
                  key={app.slug}
                  className="rounded-xl border border-[#c5a56a]/35 bg-[#faf6ee] p-3.5 flex items-center gap-3.5 hover:border-[#4a5840]/60 transition-colors"
                >
                  {app.image && (
                    <Image
                      src={app.image}
                      alt={`${app.title} preview`}
                      width={128}
                      height={96}
                      className="w-16 h-12 rounded-lg object-cover object-top border border-[#c5a56a]/30 shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#1a281e] truncate">{app.title}</p>
                    <p className="text-[11px] text-[#3f5043] truncate">{app.tagline}</p>
                    <div className="flex items-center gap-3 mt-1.5">
                      {app.liveUrl && (
                        <a
                          href={app.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4a5840] hover:underline"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                      {app.repoUrl && (
                        <a
                          href={app.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-medium text-[#3f5043] hover:text-[#1a281e]"
                        >
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#1a281e]">
              Prototypes &amp; Explorations
            </h3>
            <div className="space-y-2.5">
              {prototypes.map((proto) => (
                <div
                  key={proto.slug}
                  className="rounded-xl border border-[#c5a56a]/30 bg-[#faf6ee] px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#1a281e] truncate">{proto.title}</p>
                    <p className="text-xs text-[#3f5043] truncate">{proto.tagline}</p>
                  </div>
                  {proto.repoUrl ? (
                    <a
                      href={proto.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#4a5840] hover:underline shrink-0"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>Repo</span>
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-[#3f5043] shrink-0">
                      {proto.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
          </div>
        )}
      </div>
    </section>
  );
}
