"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { letter, person } from "../data";
import type { AnswersMap } from "../types";
import { AnswersRecap } from "./AnswersRecap";
import { LetterReveal } from "./LetterReveal";

type LetterProps = {
  answers: AnswersMap;
};

export function Letter({ answers }: LetterProps) {
  const [opened, setOpened] = useState(false);
  const [showRecap, setShowRecap] = useState(false);

  const paragraphs = useMemo(
    () =>
      letter
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    []
  );

  return (
    <AnimatePresence mode="wait">
      {!opened ? (
        <motion.div
          key="envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 flex"
        >
          <LetterReveal onOpen={() => setOpened(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="open"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col gap-6 py-4"
        >
          <div className="bg-white rounded-3xl p-6 shadow-xl shadow-rose-500/10 flex flex-col gap-4">
            <div className="text-rose-500 text-xs tracking-[0.25em] uppercase text-center">
              Para {person.name}
            </div>
            <div className="flex flex-col gap-4 font-[family-name:var(--font-fraunces)] text-ink-900 text-lg leading-relaxed">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 * i + 0.2 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 * paragraphs.length + 0.4 }}
              className="text-right font-[family-name:var(--font-fraunces)] italic text-ink-500 text-base pt-2"
            >
              — {person.author}, {person.signature}
            </motion.div>
          </div>

          {!showRecap && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 * paragraphs.length + 0.8 }}
              onClick={() => setShowRecap(true)}
              className="self-center text-rose-500 text-sm underline underline-offset-4 decoration-rose-300 hover:decoration-rose-500 transition-colors py-2"
            >
              Ver mis respuestas
            </motion.button>
          )}

          {showRecap && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <AnswersRecap answers={answers} />
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
