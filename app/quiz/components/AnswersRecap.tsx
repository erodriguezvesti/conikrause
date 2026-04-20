"use client";

import { motion } from "framer-motion";
import { questions } from "../data";
import type { AnswersMap } from "../types";

type AnswersRecapProps = {
  answers: AnswersMap;
};

export function AnswersRecap({ answers }: AnswersRecapProps) {
  return (
    <div className="flex-1 flex flex-col gap-6 py-4">
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="font-[family-name:var(--font-fraunces)] text-2xl text-ink-900 text-center"
      >
        Tus respuestas
      </motion.h2>

      <div className="flex flex-col gap-5">
        {questions.map((q, i) => {
          const answer = answers[q.id];
          if (!answer) return null;
          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="bg-white rounded-2xl p-5 shadow-md shadow-rose-500/5 flex flex-col gap-2"
            >
              <div className="text-rose-500 text-xs tracking-[0.15em] uppercase">
                Pregunta {q.id}
              </div>
              <div className="text-ink-900 font-medium text-sm">{q.title}</div>
              <div className="font-[family-name:var(--font-fraunces)] text-ink-900 text-base leading-relaxed whitespace-pre-wrap">
                {answer}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
