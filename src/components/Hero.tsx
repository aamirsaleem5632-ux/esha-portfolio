"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function Hero() {
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const liveCount = PROJECTS.filter((p) => p.liveUrl).length;

  const handleSectionMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleSectionMove}
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 overflow-hidden"
    >
      {/* Subtle cursor-following ambient spotlight */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(197, 165, 106, 0.14), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c5a56a]/50 bg-[#f2ece1] px-4 py-1.5 text-xs font-medium tracking-wide text-[#35412d]">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a56a]" />
            <span>{PROFILE.positioning}</span>
          </div>

          <div className="space-y-2">
            <p className="font-script-accent text-2xl text-[#4a5840]">Hello, I&apos;m</p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1a281e] leading-[1.04]">
              {PROFILE.name}
            </h1>
            <p className="inline-flex items-center gap-1.5 text-xs font-mono text-[#3f5043] pt-1">
              <MapPin className="w-3.5 h-3.5 text-[#4a5840]" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#3f5043] leading-relaxed max-w-xl">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#4a5840] px-7 py-3.5 text-sm font-medium text-[#faf6ee] shadow-[0_8px_24px_rgba(74,88,64,0.22)] hover:bg-[#35412d] hover:-translate-y-0.5 transition-all"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 text-[#dfd0ae] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#c5a56a]/70 bg-[#faf6ee] px-7 py-3.5 text-sm font-medium text-[#1a281e] hover:bg-[#dde4d7]/60 hover:border-[#4a5840] hover:-translate-y-0.5 transition-all"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4 text-[#4a5840] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Editorial Portrait / Atelier Monogram Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="relative rounded-[28px] border border-[#c5a56a]/55 bg-[#dde4d7]/65 p-5 sm:p-6 shadow-[0_20px_50px_rgba(26,40,30,0.08)] transition-transform duration-200 ease-out"
          >
            <div className="rounded-[20px] border border-[#c5a56a]/45 bg-[#faf6ee] p-7 sm:p-8 text-center space-y-6">
              <div className="mx-auto w-28 h-28 rounded-full border-2 border-[#c5a56a]/70 bg-gradient-to-br from-[#dde4d7] to-[#f2ece1] flex items-center justify-center shadow-inner">
                <span className="font-editorial text-4xl font-semibold tracking-wider text-[#1a281e]">
                  {PROFILE.monogram}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-script-accent text-xl text-[#4a5840]">
                  AI-Assisted Developer
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#1a281e]">
                  {PROFILE.name}
                </h2>
                <p className="text-xs text-[#3f5043] leading-relaxed">
                  Vibe Coding · Context Engineering · Modern Web
                </p>
              </div>

              <div className="pt-4 border-t border-[#c5a56a]/30 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl bg-[#f2ece1]/80 px-3.5 py-2.5 border border-[#c5a56a]/25">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#4a5840]">
                    Live Sites
                  </p>
                  <p className="text-sm font-semibold text-[#1a281e] mt-0.5">
                    {liveCount} Deployed
                  </p>
                </div>
                <div className="rounded-xl bg-[#f2ece1]/80 px-3.5 py-2.5 border border-[#c5a56a]/25">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#4a5840]">
                    Based In
                  </p>
                  <p className="text-sm font-semibold text-[#1a281e] mt-0.5">
                    {PROFILE.location}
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
