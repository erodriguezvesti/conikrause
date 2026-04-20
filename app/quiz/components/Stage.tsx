"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

type StageProps = {
  stageKey: string;
  children: ReactNode;
};

export function Stage({ stageKey, children }: StageProps) {
  return (
    <div className="relative w-full max-w-md mx-auto px-6 py-8 min-h-[100dvh] flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={stageKey}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
