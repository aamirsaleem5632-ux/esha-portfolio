import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#09090d] text-[#f4f4f7]">
      <div className="max-w-md w-full text-center space-y-6 rounded-2xl border border-white/10 bg-[#111118] p-8 shadow-2xl">
        <div className="mx-auto w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-400/30 flex items-center justify-center text-pink-300">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-pink-400">404 — Page Not Found</p>
          <h1 className="text-2xl font-bold tracking-tight">This route doesn&apos;t exist</h1>
          <p className="text-sm text-zinc-400">
            The page or project case study you&apos;re looking for may have moved or is unavailable.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-pink-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-pink-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
