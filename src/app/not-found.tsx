import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-24 bg-[#faf6ee] text-[#1a281e]">
      <div className="max-w-md w-full text-center space-y-6 rounded-2xl border border-[#c5a56a]/40 bg-[#f2ece1] p-8 shadow-sm">
        <div className="mx-auto w-12 h-12 rounded-xl bg-[#dde4d7] border border-[#c5a56a]/45 flex items-center justify-center text-[#35412d]">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-[#4a5840]">
            404 — Page Not Found
          </p>
          <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[#1a281e]">
            This page could not be found
          </h1>
          <p className="text-sm text-[#3f5043]">
            The page or project case study you&apos;re looking for may have moved or is unavailable.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4a5840] px-6 py-2.5 text-sm font-medium text-[#faf6ee] hover:bg-[#35412d] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
