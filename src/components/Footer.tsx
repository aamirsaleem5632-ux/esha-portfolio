import Link from "next/link";
import { GitHubIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090d] pt-10 pb-20 lg:pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-lg bg-pink-500/10 border border-pink-400/30 flex items-center justify-center font-mono text-[10px] font-bold text-pink-300">
            {PROFILE.monogram}
          </span>
          <span>
            © 2026 {PROFILE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </span>
        </div>

        <div className="flex items-center gap-5">
          <Link href="/#projects" className="hover:text-pink-200 transition-colors">
            Projects
          </Link>
          <Link href="/#journey" className="hover:text-pink-200 transition-colors">
            Learning Journey
          </Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-pink-200 transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
