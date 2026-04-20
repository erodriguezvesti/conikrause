"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type LetterRevealProps = {
  onOpen: () => void;
};

export function LetterReveal({ onOpen }: LetterRevealProps) {
  const [opening, setOpening] = useState(false);

  function handleClick() {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 900);
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8">
      <motion.button
        onClick={handleClick}
        initial={{ opacity: 0, y: 40 }}
        animate={{
          opacity: 1,
          y: opening ? -20 : 0,
          scale: opening ? 1.05 : [1, 1.02, 1],
        }}
        transition={{
          opacity: { duration: 0.6 },
          y: { duration: 0.6, ease: "easeOut" },
          scale: opening
            ? { duration: 0.4 }
            : { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        disabled={opening}
        className="relative focus:outline-none"
        aria-label="Abrir carta"
      >
        {/* Cuerpo del sobre */}
        <div className="relative w-[220px] h-[140px] rounded-md overflow-hidden shadow-2xl shadow-rose-500/30">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-300 to-rose-500" />
          {/* Flap (solapa superior) */}
          <motion.div
            className="absolute top-0 left-0 right-0 origin-top"
            style={{
              width: 0,
              height: 0,
              borderLeft: "110px solid transparent",
              borderRight: "110px solid transparent",
              borderTop: "72px solid #ff6b85",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
              transformStyle: "preserve-3d",
            }}
            animate={{
              rotateX: opening ? 180 : 0,
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
          {/* Corazón en el centro */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ opacity: opening ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              className="text-white text-4xl drop-shadow-sm"
            >
              ♡
            </motion.div>
          </div>
        </div>
      </motion.button>

      {!opening && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-ink-500 text-sm"
        >
          Toca el sobre para abrir tu carta
        </motion.p>
      )}
    </div>
  );
}
