"use client";

import { motion } from "framer-motion";

type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (current / total) * 100));

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-medium text-rose-700">
        <span className="tracking-[0.2em] uppercase">
          Pregunta {current} de {total}
        </span>
      </div>
      <div className="w-full h-1.5 bg-rose-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-rose-300 to-rose-500"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
