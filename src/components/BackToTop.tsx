"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full border border-[#c5a56a]/70 bg-[#faf6ee]/95 backdrop-blur-sm text-[#1a281e] shadow-md flex items-center justify-center hover:bg-[#4a5840] hover:text-[#faf6ee] hover:-translate-y-0.5 transition-all"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
