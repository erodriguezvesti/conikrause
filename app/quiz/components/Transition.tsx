"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

type TransitionProps = {
  onComplete: () => void;
  durationMs?: number;
};

export function Transition({ onComplete, durationMs = 2200 }: TransitionProps) {
  useEffect(() => {
    const t = setTimeout(onComplete, durationMs);
    return () => clearTimeout(t);
  }, [onComplete, durationMs]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="font-[family-name:var(--font-fraunces)] text-2xl text-ink-900"
      >
        Preparando tu carta
      </motion.div>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block w-2.5 h-2.5 rounded-full bg-rose-500"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
