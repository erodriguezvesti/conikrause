"use client";

import { motion } from "framer-motion";
import { welcome } from "../data";

type WelcomeProps = {
  onStart: () => void;
};

export function Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="flex-1 flex flex-col justify-center gap-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-col gap-5"
      >
        <div className="text-4xl">💌</div>
        <h1 className="font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-ink-900">
          {welcome.title}
        </h1>
        <p className="text-ink-500 text-base leading-relaxed">{welcome.body}</p>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        onClick={onStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-br from-rose-300 to-rose-500 text-white font-semibold shadow-lg shadow-rose-500/25 active:scale-[0.98] transition-transform"
      >
        {welcome.cta}
      </motion.button>
    </div>
  );
}
