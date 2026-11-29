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
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full border border-pink-400/35 bg-[#111118]/90 backdrop-blur-md text-pink-300 shadow-lg flex items-center justify-center hover:bg-pink-500/20 hover:border-pink-400/70 transition-all"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
