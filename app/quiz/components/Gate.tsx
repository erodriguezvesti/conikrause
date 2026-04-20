"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { gate, person } from "../data";
import { matchesGateAnswer } from "../normalizeAnswer";

type GateProps = {
  attemptsUsed: number;
  onAttempt: (success: boolean) => void;
  onForceUnlock: () => void;
};

export function Gate({ attemptsUsed, onAttempt, onForceUnlock }: GateProps) {
  const [value, setValue] = useState("");
  const [shaking, setShaking] = useState(false);
  const [exhausted, setExhausted] = useState(false);

  const remaining = Math.max(0, gate.maxAttempts - attemptsUsed);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim() || exhausted) return;

    const success = matchesGateAnswer(value, gate.answers);
    if (success) {
      onAttempt(true);
      return;
    }

    const willBeUsed = attemptsUsed + 1;
    onAttempt(false);
    setShaking(true);
    setTimeout(() => setShaking(false), 450);

    if (willBeUsed >= gate.maxAttempts) {
      setExhausted(true);
      setTimeout(() => {
        onForceUnlock();
      }, 2400);
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-8">
      <div>
        <p className="text-rose-500 text-xs tracking-[0.25em] uppercase mb-3">
          Para {person.name}
        </p>
        <h1 className="font-[family-name:var(--font-fraunces)] text-3xl text-ink-900 leading-snug">
          {gate.hint}
        </h1>
      </div>

      {exhausted ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-3"
        >
          <p className="text-ink-900 text-lg font-medium">Son nuestras hijas ❤️</p>
          <p className="text-ink-500 text-sm">Pasa igual, amor.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className={`w-full flex flex-col gap-4 ${shaking ? "shake" : ""}`}>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus
            placeholder="Escribe tu respuesta"
            className="w-full px-5 py-4 bg-white border-2 border-rose-200 rounded-2xl text-ink-900 placeholder:text-rose-700/50 focus:outline-none focus:border-rose-500 transition-colors text-center"
          />
          <button
            type="submit"
            disabled={!value.trim()}
            className="w-full py-4 rounded-2xl bg-gradient-to-br from-rose-300 to-rose-500 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition-transform"
          >
            Entrar
          </button>
          {attemptsUsed > 0 && (
            <p className="text-rose-500 text-sm mt-1">
              Te quedan {remaining} {remaining === 1 ? "intento" : "intentos"}, mi amor.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
