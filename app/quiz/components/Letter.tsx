"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { letter, person, surprise } from "../data";
import type { AnswersMap } from "../types";
import { AnswersRecap } from "./AnswersRecap";
import { LetterReveal } from "./LetterReveal";

type LetterProps = {
  answers: AnswersMap;
};

export function Letter({ answers }: LetterProps) {
  const [opened, setOpened] = useState(false);
  const [surpriseStarted, setSurpriseStarted] = useState(false);
  const [ticketsRevealed, setTicketsRevealed] = useState(false);
  const [ticketsFullscreen, setTicketsFullscreen] = useState(false);
  const [showRecap, setShowRecap] = useState(false);

  const blockCount = letter.length;
  const signatureDelay = 0.1 * blockCount + 0.3;
  const ctaDelay = signatureDelay + 0.4;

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
          <article className="bg-white rounded-3xl p-6 shadow-xl shadow-rose-500/10 flex flex-col gap-5">
            <div className="text-rose-500 text-xs tracking-[0.25em] uppercase text-center">
              Para {person.name}
            </div>

            <div className="flex flex-col gap-5 text-ink-900">
              {letter.map((block, i) => {
                const delay = 0.1 * i + 0.2;
                if (block.type === "paragraph") {
                  return (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay }}
                      className="font-[family-name:var(--font-fraunces)] text-lg leading-relaxed"
                    >
                      {block.text}
                    </motion.p>
                  );
                }
                return (
                  <motion.figure
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay }}
                    className="flex flex-col gap-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={block.src}
                      alt={block.alt}
                      width={block.width}
                      height={block.height}
                      loading="lazy"
                      className="w-full h-auto rounded-xl border border-rose-100 shadow-sm"
                    />
                    {block.caption && (
                      <figcaption className="text-ink-500 text-xs italic text-center font-[family-name:var(--font-fraunces)]">
                        {block.caption}
                      </figcaption>
                    )}
                  </motion.figure>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: signatureDelay }}
              className="text-right font-[family-name:var(--font-fraunces)] italic text-ink-500 text-base pt-2"
            >
              — {person.author}, {person.signature}
            </motion.div>
          </article>

          {!surpriseStarted && (
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: ctaDelay }}
              onClick={() => setSurpriseStarted(true)}
              className="w-full py-4 rounded-2xl bg-gradient-to-br from-rose-300 to-rose-500 text-white font-semibold shadow-lg shadow-rose-500/30 active:scale-[0.98] transition-transform"
            >
              {surprise.cta}
            </motion.button>
          )}

          {surpriseStarted && !ticketsRevealed && (
            <PlaneAnimation onComplete={() => setTicketsRevealed(true)} />
          )}

          {ticketsRevealed && (
            <motion.figure
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="bg-white rounded-3xl p-4 shadow-xl shadow-rose-500/15 flex flex-col gap-3"
            >
              <div className="text-rose-500 text-xs tracking-[0.25em] uppercase text-center pt-2">
                Tu regalo
              </div>
              <button
                type="button"
                onClick={() => setTicketsFullscreen(true)}
                className="group relative rounded-2xl overflow-hidden active:scale-[0.99] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                aria-label="Ver pasajes en pantalla completa"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={surprise.tickets.src}
                  alt={surprise.tickets.alt}
                  width={surprise.tickets.width}
                  height={surprise.tickets.height}
                  className="w-full h-auto"
                />
                <span className="absolute bottom-2 right-2 bg-black/55 text-white text-[10px] px-2 py-1 rounded-full tracking-wider uppercase opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity">
                  Toca para ampliar
                </span>
              </button>
              <figcaption className="text-ink-900 text-base font-[family-name:var(--font-fraunces)] italic text-center pb-1">
                {surprise.tickets.caption}
              </figcaption>
            </motion.figure>
          )}

          <AnimatePresence>
            {ticketsFullscreen && (
              <TicketsLightbox onClose={() => setTicketsFullscreen(false)} />
            )}
          </AnimatePresence>

          {ticketsRevealed && !showRecap && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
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

function TicketsLightbox({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pasajes en pantalla completa"
      className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Cerrar"
      >
        ×
      </button>
      <motion.img
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        src={surprise.tickets.src}
        alt={surprise.tickets.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-full w-auto h-auto rounded-xl shadow-2xl"
      />
    </motion.div>
  );
}

function PlaneAnimation({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-rose-50/80 backdrop-blur-sm" />
      <motion.div
        initial={{ x: "-40vw", y: "30vh", rotate: -18, scale: 0.9 }}
        animate={{ x: "50vw", y: "-40vh", rotate: -18, scale: 1.1 }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        onAnimationComplete={onComplete}
        className="relative text-7xl drop-shadow-lg"
        aria-hidden
      >
        ✈️
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.8, times: [0, 0.25, 0.75, 1] }}
        className="absolute bottom-24 text-rose-500 font-[family-name:var(--font-fraunces)] italic text-lg"
      >
        Preparando algo para ti...
      </motion.p>
    </motion.div>
  );
}
