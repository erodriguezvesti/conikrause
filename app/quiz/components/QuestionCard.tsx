"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Question } from "../types";

type QuestionCardProps = {
  question: Question;
  initialAnswer?: string;
  isLast: boolean;
  onSubmit: (text: string) => void;
};

export function QuestionCard({
  question,
  initialAnswer = "",
  isLast,
  onSubmit,
}: QuestionCardProps) {
  const [value, setValue] = useState(initialAnswer);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setValue(initialAnswer);
  }, [question.id, initialAnswer]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 300)}px`;
  }, [value]);

  const canSubmit = value.trim().length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit(value.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6 pt-4">
      <motion.h2
        key={`title-${question.id}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="font-[family-name:var(--font-fraunces)] text-2xl leading-snug text-ink-900"
      >
        {question.title}
      </motion.h2>

      <motion.div
        key={`ta-${question.id}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.25 }}
        className="flex-1 flex flex-col gap-4"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Escribe tu respuesta..."
          rows={4}
          className="w-full min-h-[140px] px-5 py-4 bg-white border-2 border-rose-200 rounded-2xl text-ink-900 placeholder:text-rose-700/50 focus:outline-none focus:border-rose-500 transition-colors resize-none leading-relaxed"
        />
      </motion.div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full py-4 rounded-2xl bg-gradient-to-br from-rose-300 to-rose-500 text-white font-semibold shadow-lg shadow-rose-500/25 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-transform"
      >
        {isLast ? "Terminar" : "Siguiente"}
      </button>
    </form>
  );
}
