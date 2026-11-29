"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MouseEffects() {
  const [visible, setVisible] = useState(false);
  const [isPointerHover, setIsPointerHover] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest("a, button, [role='button'], input, textarea"));
      setIsPointerHover(interactive);
    };

    const onLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        scale: isPointerHover ? 1.55 : 1,
        opacity: 1,
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed top-0 left-0 z-[60] w-7 h-7 rounded-full border border-[#c5a56a]/65 bg-[#c5a56a]/10 mix-blend-multiply hidden md:block"
    />
  );
}
