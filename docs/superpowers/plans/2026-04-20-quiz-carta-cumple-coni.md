# Quiz + Carta Cumpleaños Coni — Plan de Implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar el template vacío de Next.js en un juego mobile-first de 10 preguntas que revela una carta de amor animada (sobre → apertura → carta) para el cumpleaños de Coni.

**Architecture:** Single-page state machine en `app/page.tsx` ("use client"). Un hook `useGameState` maneja la progresión y persiste en `localStorage`. Todo el contenido (preguntas, palabra secreta, carta) vive en `app/quiz/data.ts` para que Esteban pueda editarlo sin tocar UI. Animaciones con framer-motion. Sin backend.

**Tech Stack:** Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4 + framer-motion + next/font (Geist Sans + Fraunces).

**Spec:** `docs/superpowers/specs/2026-04-20-quiz-carta-cumple-coni-design.md`

**Note on testing:** Por decisión en el spec, este proyecto no lleva tests automatizados (es un regalo de una sola vez). En lugar de tests unitarios, cada task termina con verificación manual en el dev server (`yarn dev`) en Chrome DevTools con viewport de iPhone (375×812).

---

## Task 1: Setup de dependencias, fonts y paleta

**Files:**
- Modify: `package.json`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Instalar framer-motion**

```bash
yarn add framer-motion
```

Expected: `framer-motion` aparece en `dependencies` de `package.json`.

- [ ] **Step 2: Actualizar `app/layout.tsx` con la fuente Fraunces y metadata**

Reemplaza completo el contenido de `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Para Coni",
  description: "Un regalo hecho a mano, byte por byte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-rose-50">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Reemplazar `app/globals.css` con la paleta rosa**

Reemplaza completo el contenido:

```css
@import "tailwindcss";

@theme inline {
  --color-rose-50: #fff5f0;
  --color-rose-100: #ffeef2;
  --color-rose-200: #ffd4dc;
  --color-rose-300: #ff9aa8;
  --color-rose-500: #ff6b85;
  --color-rose-700: #b78890;
  --color-ink-500: #8a7280;
  --color-ink-900: #2d1b2e;

  --font-sans: var(--font-geist-sans);
  --font-serif: var(--font-fraunces);
}

html,
body {
  background: var(--color-rose-50);
  color: var(--color-ink-900);
}

body {
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-8px); }
  40%, 80% { transform: translateX(8px); }
}

.shake {
  animation: shake 0.4s ease-in-out;
}
```

- [ ] **Step 4: Correr dev server para validar que no haya errores de setup**

```bash
yarn dev
```

Abre `http://localhost:3000`. Expected: el template por defecto de Next se ve con fondo rosado muy claro. No hay errores en la consola del navegador ni en la terminal.

- [ ] **Step 5: Commit**

```bash
git add package.json yarn.lock app/layout.tsx app/globals.css
git commit -m "feat: setup fonts, rose palette, framer-motion"
```

---

## Task 2: Types, data y helper de normalización

**Files:**
- Create: `app/quiz/types.ts`
- Create: `app/quiz/data.ts`
- Create: `app/quiz/normalizeAnswer.ts`

- [ ] **Step 1: Crear `app/quiz/types.ts`**

```ts
export type Stage =
  | "gate"
  | "welcome"
  | "quiz"
  | "transition"
  | "letter"
  | "answers";

export type Question = {
  id: number;
  title: string;
};

export type AnswersMap = Record<number, string>;
```

- [ ] **Step 2: Crear `app/quiz/normalizeAnswer.ts`**

```ts
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ");
}

export function matchesGateAnswer(
  input: string,
  validAnswers: readonly string[]
): boolean {
  const normalized = normalizeAnswer(input);
  return validAnswers.some((a) => normalizeAnswer(a) === normalized);
}
```

- [ ] **Step 3: Crear `app/quiz/data.ts`**

```ts
import type { Question } from "./types";

export const person = {
  name: "Coni",
  author: "Esteban",
  signature: "tu gugui",
} as const;

export const gate = {
  hint: "lo mejor que hemos construido juntos",
  answers: ["hijas", "nuestras hijas", "las hijas", "mis hijas"],
  maxAttempts: 5,
} as const;

export const welcome = {
  title: "Feliz cumpleaños, Coni",
  body: "Sabes que lo mejor que sé hacer son cosas digitales. Así que, con todo el amor que un developer puede poner en un teclado, te hice esto. 10 preguntas, y al final algo para ti.",
  cta: "Empezar",
} as const;

export const questions: Question[] = [
  { id: 1, title: "¿Dónde comenzó nuestra historia?" },
  { id: 2, title: "¿Qué fue lo primero que pensé de ti?" },
  { id: 3, title: "¿Cuál fue nuestra primera salida juntos?" },
  { id: 4, title: "¿Quién dio el primer paso?" },
  { id: 5, title: "¿Cuál ha sido uno de nuestros momentos más felices juntos?" },
  { id: 6, title: "¿Qué es algo pequeño que siempre hacemos y nos hace felices?" },
  { id: 7, title: "¿En qué momento sentiste que esto era algo especial de verdad?" },
  { id: 8, title: "¿Qué es lo que más amas de nuestra familia?" },
  { id: 9, title: "¿Qué crees que nuestras hijas han traído a nuestras vidas?" },
  { id: 10, title: "Si tuvieras que describir nuestra historia en una frase, ¿cuál sería?" },
];

export const letter = `[ACA VA CARTA]`;
```

- [ ] **Step 4: Verificar typecheck**

```bash
yarn tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 5: Commit**

```bash
git add app/quiz/types.ts app/quiz/data.ts app/quiz/normalizeAnswer.ts
git commit -m "feat: add quiz types, data, and answer normalizer"
```

---

## Task 3: Hook `useGameState` con localStorage

**Files:**
- Create: `app/quiz/useGameState.ts`

- [ ] **Step 1: Crear `app/quiz/useGameState.ts`**

```ts
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AnswersMap, Stage } from "./types";
import { questions } from "./data";

const STORAGE_KEY = "conikrause:quiz-state:v1";

type PersistedState = {
  stage: Stage;
  currentQuestion: number;
  answers: AnswersMap;
  gateAttempts: number;
  gateUnlocked: boolean;
};

const INITIAL_STATE: PersistedState = {
  stage: "gate",
  currentQuestion: 1,
  answers: {},
  gateAttempts: 0,
  gateUnlocked: false,
};

function loadState(): PersistedState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...INITIAL_STATE, ...parsed };
  } catch {
    return INITIAL_STATE;
  }
}

function saveState(state: PersistedState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage unavailable (Safari private) — fail silently
  }
}

export function useGameState() {
  const [state, setState] = useState<PersistedState>(INITIAL_STATE);
  const hydrated = useRef(false);

  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    setState(loadState());
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    saveState(state);
  }, [state]);

  const registerGateAttempt = useCallback((success: boolean) => {
    setState((prev) => {
      if (success) {
        return { ...prev, gateUnlocked: true, stage: "welcome" };
      }
      return { ...prev, gateAttempts: prev.gateAttempts + 1 };
    });
  }, []);

  const forceUnlockGate = useCallback(() => {
    setState((prev) => ({ ...prev, gateUnlocked: true, stage: "welcome" }));
  }, []);

  const startQuiz = useCallback(() => {
    setState((prev) => ({ ...prev, stage: "quiz", currentQuestion: prev.currentQuestion || 1 }));
  }, []);

  const submitAnswer = useCallback((questionId: number, text: string) => {
    setState((prev) => {
      const updatedAnswers = { ...prev.answers, [questionId]: text };
      const isLast = questionId >= questions.length;
      return {
        ...prev,
        answers: updatedAnswers,
        currentQuestion: isLast ? questionId : questionId + 1,
        stage: isLast ? "transition" : prev.stage,
      };
    });
  }, []);

  const advanceToLetter = useCallback(() => {
    setState((prev) => ({ ...prev, stage: "letter" }));
  }, []);

  const showAnswers = useCallback(() => {
    setState((prev) => ({ ...prev, stage: "answers" }));
  }, []);

  const reset = useCallback(() => {
    setState(INITIAL_STATE);
  }, []);

  return {
    state,
    hydrated: hydrated.current,
    registerGateAttempt,
    forceUnlockGate,
    startQuiz,
    submitAnswer,
    advanceToLetter,
    showAnswers,
    reset,
  };
}
```

- [ ] **Step 2: Typecheck**

```bash
yarn tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 3: Commit**

```bash
git add app/quiz/useGameState.ts
git commit -m "feat: add useGameState hook with localStorage persistence"
```

---

## Task 4: Stage wrapper con transiciones

**Files:**
- Create: `app/quiz/components/Stage.tsx`

- [ ] **Step 1: Crear `app/quiz/components/Stage.tsx`**

```tsx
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
```

- [ ] **Step 2: Typecheck**

```bash
yarn tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 3: Commit**

```bash
git add app/quiz/components/Stage.tsx
git commit -m "feat: add Stage wrapper with slide/fade transitions"
```

---

## Task 5: Componente Gate (palabra secreta)

**Files:**
- Create: `app/quiz/components/Gate.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Crear `app/quiz/components/Gate.tsx`**

```tsx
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
```

- [ ] **Step 2: Reemplazar `app/page.tsx` para orquestar el Gate**

Reemplaza el contenido completo:

```tsx
"use client";

import { Gate } from "./quiz/components/Gate";
import { Stage } from "./quiz/components/Stage";
import { useGameState } from "./quiz/useGameState";

export default function Home() {
  const { state, hydrated, registerGateAttempt, forceUnlockGate } = useGameState();

  if (!hydrated) {
    return <div className="flex-1" />;
  }

  return (
    <Stage stageKey={state.stage}>
      {state.stage === "gate" && (
        <Gate
          attemptsUsed={state.gateAttempts}
          onAttempt={registerGateAttempt}
          onForceUnlock={forceUnlockGate}
        />
      )}
      {state.stage !== "gate" && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink-500">Siguiente etapa: {state.stage}</p>
        </div>
      )}
    </Stage>
  );
}
```

- [ ] **Step 3: Verificar en dev server**

```bash
yarn dev
```

Abre `http://localhost:3000` en DevTools con viewport iPhone (375×812).

Verificaciones:
- Ves el hint "lo mejor que hemos construido juntos"
- Input correcto: escribir `hijas` → "Entrar" → pasas a placeholder "Siguiente etapa: welcome"
- Input incorrecto: escribir `algo` → shake animation + "Te quedan 4 intentos"
- Fallar 5 veces seguidas: tras el 5to fallo aparece "Son nuestras hijas ❤️ Pasa igual, amor." y a los 2.4s avanza
- Recarga con F5: el estado se mantiene (si ya estabas unlocked, saltas el gate)
- Limpiar `localStorage` en DevTools → Application → Local Storage → recarga: vuelve al gate

- [ ] **Step 4: Commit**

```bash
git add app/quiz/components/Gate.tsx app/page.tsx
git commit -m "feat: add gate with secret word and 5-attempt fallback"
```

---

## Task 6: Componente Welcome

**Files:**
- Create: `app/quiz/components/Welcome.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Crear `app/quiz/components/Welcome.tsx`**

```tsx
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
```

- [ ] **Step 2: Actualizar `app/page.tsx` para usar Welcome**

Reemplaza el contenido completo:

```tsx
"use client";

import { Gate } from "./quiz/components/Gate";
import { Stage } from "./quiz/components/Stage";
import { Welcome } from "./quiz/components/Welcome";
import { useGameState } from "./quiz/useGameState";

export default function Home() {
  const {
    state,
    hydrated,
    registerGateAttempt,
    forceUnlockGate,
    startQuiz,
  } = useGameState();

  if (!hydrated) {
    return <div className="flex-1" />;
  }

  return (
    <Stage stageKey={state.stage}>
      {state.stage === "gate" && (
        <Gate
          attemptsUsed={state.gateAttempts}
          onAttempt={registerGateAttempt}
          onForceUnlock={forceUnlockGate}
        />
      )}
      {state.stage === "welcome" && <Welcome onStart={startQuiz} />}
      {["quiz", "transition", "letter", "answers"].includes(state.stage) && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink-500">Siguiente etapa: {state.stage}</p>
        </div>
      )}
    </Stage>
  );
}
```

- [ ] **Step 3: Verificar en dev server**

Con `yarn dev` corriendo, iPhone viewport:
- Limpia localStorage, pasa el gate correctamente
- Debe aparecer la pantalla de bienvenida con emoji 💌, título "Feliz cumpleaños, Coni", el texto de la broma digital y botón "Empezar"
- Al tocar "Empezar" → va a placeholder "Siguiente etapa: quiz"
- Las animaciones de entrada se ven suaves (no bruscas)

- [ ] **Step 4: Commit**

```bash
git add app/quiz/components/Welcome.tsx app/page.tsx
git commit -m "feat: add welcome screen with birthday greeting"
```

---

## Task 7: ProgressBar + QuestionCard

**Files:**
- Create: `app/quiz/components/ProgressBar.tsx`
- Create: `app/quiz/components/QuestionCard.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Crear `app/quiz/components/ProgressBar.tsx`**

```tsx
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
```

- [ ] **Step 2: Crear `app/quiz/components/QuestionCard.tsx`**

```tsx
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
```

- [ ] **Step 3: Actualizar `app/page.tsx` para mostrar preguntas**

Reemplaza el contenido completo:

```tsx
"use client";

import { Gate } from "./quiz/components/Gate";
import { ProgressBar } from "./quiz/components/ProgressBar";
import { QuestionCard } from "./quiz/components/QuestionCard";
import { Stage } from "./quiz/components/Stage";
import { Welcome } from "./quiz/components/Welcome";
import { questions } from "./quiz/data";
import { useGameState } from "./quiz/useGameState";

export default function Home() {
  const {
    state,
    hydrated,
    registerGateAttempt,
    forceUnlockGate,
    startQuiz,
    submitAnswer,
  } = useGameState();

  if (!hydrated) {
    return <div className="flex-1" />;
  }

  const currentQ = questions.find((q) => q.id === state.currentQuestion) ?? questions[0];

  return (
    <Stage stageKey={`${state.stage}-${state.currentQuestion}`}>
      {state.stage === "gate" && (
        <Gate
          attemptsUsed={state.gateAttempts}
          onAttempt={registerGateAttempt}
          onForceUnlock={forceUnlockGate}
        />
      )}

      {state.stage === "welcome" && <Welcome onStart={startQuiz} />}

      {state.stage === "quiz" && (
        <div className="flex-1 flex flex-col gap-6">
          <ProgressBar current={state.currentQuestion} total={questions.length} />
          <QuestionCard
            question={currentQ}
            initialAnswer={state.answers[currentQ.id] ?? ""}
            isLast={currentQ.id === questions.length}
            onSubmit={(text) => submitAnswer(currentQ.id, text)}
          />
        </div>
      )}

      {["transition", "letter", "answers"].includes(state.stage) && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink-500">Siguiente etapa: {state.stage}</p>
        </div>
      )}
    </Stage>
  );
}
```

- [ ] **Step 4: Verificar en dev server**

Limpia localStorage, pasa el gate, aparece welcome, toca "Empezar":
- Se ve "Pregunta 1 de 10" con la barra de progreso en 10%
- Pregunta 1: "¿Dónde comenzó nuestra historia?"
- Textarea vacía, botón "Siguiente" deshabilitado (opacidad baja)
- Escribes algo, botón se activa
- Al tocar "Siguiente": pregunta 2 entra con animación lateral, progreso sube
- Textarea auto-expande al escribir texto largo
- En la pregunta 10 el botón dice "Terminar"
- Al enviar la pregunta 10 → placeholder "Siguiente etapa: transition"
- Refresca la página en medio de las preguntas → retoma en la misma pregunta con el texto ya escrito guardado

- [ ] **Step 5: Commit**

```bash
git add app/quiz/components/ProgressBar.tsx app/quiz/components/QuestionCard.tsx app/page.tsx
git commit -m "feat: add 10-question quiz flow with progress bar"
```

---

## Task 8: Transición pre-carta

**Files:**
- Create: `app/quiz/components/Transition.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Crear `app/quiz/components/Transition.tsx`**

```tsx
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
```

- [ ] **Step 2: Actualizar `app/page.tsx` para usar Transition**

Reemplaza el bloque `{["transition", "letter", "answers"]...}` por:

```tsx
      {state.stage === "transition" && (
        <Transition onComplete={advanceToLetter} />
      )}

      {["letter", "answers"].includes(state.stage) && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink-500">Siguiente etapa: {state.stage}</p>
        </div>
      )}
```

Y agrega los imports al tope:

```tsx
import { Transition } from "./quiz/components/Transition";
```

Y al destructurar el hook agrega `advanceToLetter`:

```tsx
const {
  state,
  hydrated,
  registerGateAttempt,
  forceUnlockGate,
  startQuiz,
  submitAnswer,
  advanceToLetter,
} = useGameState();
```

- [ ] **Step 3: Verificar en dev server**

Responde las 10 preguntas (si tu estado está avanzado, solo contesta las que faltan):
- Tras la pregunta 10: aparece "Preparando tu carta" con los 3 puntos animados rebotando
- A los ~2.2s avanza automáticamente a placeholder "Siguiente etapa: letter"
- Si refrescas durante la transición: vuelve al stage transition y re-dispara

- [ ] **Step 4: Commit**

```bash
git add app/quiz/components/Transition.tsx app/page.tsx
git commit -m "feat: add 2s transition animation before letter reveal"
```

---

## Task 9: LetterReveal — sobre animado

**Files:**
- Create: `app/quiz/components/LetterReveal.tsx`

- [ ] **Step 1: Crear `app/quiz/components/LetterReveal.tsx`**

Este componente muestra el sobre cerrado. Al tocarlo, dispara `onOpen`. La apertura animada + la carta desplegada se implementan en la Task 10 dentro de `Letter.tsx`.

```tsx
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
```

- [ ] **Step 2: Commit (aún sin wiring — la carta la cableamos junto con Letter en Task 10)**

```bash
git add app/quiz/components/LetterReveal.tsx
git commit -m "feat: add animated envelope component"
```

---

## Task 10: Letter + AnswersRecap + wiring final

**Files:**
- Create: `app/quiz/components/Letter.tsx`
- Create: `app/quiz/components/AnswersRecap.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Crear `app/quiz/components/Letter.tsx`**

La carta tiene dos sub-estados: `envelope` (muestra el sobre) y `open` (muestra la carta desplegada con cascada de párrafos + botón "Ver mis respuestas"). El componente maneja la transición interna.

```tsx
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { letter, person } from "../data";
import { LetterReveal } from "./LetterReveal";

type LetterProps = {
  onShowAnswers: () => void;
};

export function Letter({ onShowAnswers }: LetterProps) {
  const [opened, setOpened] = useState(false);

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

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 * paragraphs.length + 0.8 }}
            onClick={onShowAnswers}
            className="self-center text-rose-500 text-sm underline underline-offset-4 decoration-rose-300 hover:decoration-rose-500 transition-colors py-2"
          >
            Ver mis respuestas
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Crear `app/quiz/components/AnswersRecap.tsx`**

```tsx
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
```

- [ ] **Step 3: Actualizar `app/page.tsx` con Letter y AnswersRecap**

Reemplaza el contenido completo:

```tsx
"use client";

import { AnswersRecap } from "./quiz/components/AnswersRecap";
import { Gate } from "./quiz/components/Gate";
import { Letter } from "./quiz/components/Letter";
import { ProgressBar } from "./quiz/components/ProgressBar";
import { QuestionCard } from "./quiz/components/QuestionCard";
import { Stage } from "./quiz/components/Stage";
import { Transition } from "./quiz/components/Transition";
import { Welcome } from "./quiz/components/Welcome";
import { questions } from "./quiz/data";
import { useGameState } from "./quiz/useGameState";

export default function Home() {
  const {
    state,
    hydrated,
    registerGateAttempt,
    forceUnlockGate,
    startQuiz,
    submitAnswer,
    advanceToLetter,
    showAnswers,
  } = useGameState();

  if (!hydrated) {
    return <div className="flex-1" />;
  }

  const currentQ = questions.find((q) => q.id === state.currentQuestion) ?? questions[0];

  return (
    <Stage stageKey={`${state.stage}-${state.currentQuestion}`}>
      {state.stage === "gate" && (
        <Gate
          attemptsUsed={state.gateAttempts}
          onAttempt={registerGateAttempt}
          onForceUnlock={forceUnlockGate}
        />
      )}

      {state.stage === "welcome" && <Welcome onStart={startQuiz} />}

      {state.stage === "quiz" && (
        <div className="flex-1 flex flex-col gap-6">
          <ProgressBar current={state.currentQuestion} total={questions.length} />
          <QuestionCard
            question={currentQ}
            initialAnswer={state.answers[currentQ.id] ?? ""}
            isLast={currentQ.id === questions.length}
            onSubmit={(text) => submitAnswer(currentQ.id, text)}
          />
        </div>
      )}

      {state.stage === "transition" && <Transition onComplete={advanceToLetter} />}

      {state.stage === "letter" && <Letter onShowAnswers={showAnswers} />}

      {state.stage === "answers" && <AnswersRecap answers={state.answers} />}
    </Stage>
  );
}
```

- [ ] **Step 4: Verificar end-to-end en dev server**

Con `yarn dev` y viewport iPhone:

1. Limpia localStorage completo
2. Pasa el gate con "hijas"
3. Bienvenida: toca "Empezar"
4. Responde las 10 preguntas (puedes escribir cualquier texto corto)
5. Tras Q10: transición de 2.2s con "Preparando tu carta"
6. Sobre rosado aparece desde abajo, con heartbeat sutil y mensaje "Toca el sobre para abrir tu carta"
7. Toca el sobre: la solapa gira 180° en X, el corazón fade out, tras ~900ms aparece la carta
8. La carta muestra "Para Coni", el placeholder `[ACA VA CARTA]` como párrafo, firma "— Esteban, tu gugui", botón subrayado "Ver mis respuestas"
9. Toca "Ver mis respuestas": aparece la lista de las 10 preguntas con las respuestas que escribiste
10. Refresca la página en cualquier punto: retoma donde estabas (con las animaciones reproduciéndose)

- [ ] **Step 5: Commit**

```bash
git add app/quiz/components/Letter.tsx app/quiz/components/AnswersRecap.tsx app/page.tsx
git commit -m "feat: add letter reveal, recap screen, and end-to-end wiring"
```

---

## Task 11: Limpieza y pulido final

**Files:**
- Delete: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`
- Modify: `README.md` (opcional — anotación de qué es)

- [ ] **Step 1: Eliminar assets sin usar del template original**

```bash
rm public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
```

- [ ] **Step 2: Actualizar `README.md`** (opcional, pero útil para quien clone el repo)

Reemplaza completo:

```markdown
# Para Coni

Juego de 10 preguntas + carta de cumpleaños. Mobile-first, local-only.

## Editar contenido

Todo el contenido vive en `app/quiz/data.ts`:
- `letter` — reemplaza `[ACA VA CARTA]` con el texto real (párrafos separados por línea en blanco)
- `gate.answers` — variantes válidas de la palabra secreta
- `person` — nombres y firma
- `welcome` — saludo y CTA
- `questions` — las 10 preguntas

## Desarrollo

```bash
yarn install
yarn dev
```

Abre http://localhost:3000 en viewport móvil.

## Deploy

Cualquier hosting estático (Vercel, Netlify). `yarn build` → `out/` si se configura export estático, o deploy Next nativo.
```

- [ ] **Step 3: Verificación final — matriz de casos borde**

Con `yarn dev`:

**A. Gate edge cases:**
- "HIJAS" (mayúsculas) → entra ✓
- "  hijas  " (con espacios) → entra ✓
- "híjas" (con tilde mal puesta) → entra (el normalizer quita diacríticos) ✓
- "nuestras   hijas" (espacios extra) → entra ✓
- 5 fallos seguidos → muestra "Son nuestras hijas" y deja pasar ✓

**B. Quiz edge cases:**
- Textarea vacía: botón "Siguiente" deshabilitado ✓
- Solo espacios en blanco: botón sigue deshabilitado ✓
- Texto largo (párrafos): textarea se expande, sin overflow horizontal ✓

**C. Persistencia:**
- Responder 5 preguntas, cerrar tab, reabrir → retoma en Q6 con las 5 respuestas guardadas ✓
- Abrir en ventana privada (sin localStorage) → funciona igual, solo no persiste ✓

**D. Responsive:**
- Viewport iPhone SE (375×667): todo visible sin scroll horizontal ✓
- Viewport iPhone 14 Pro (393×852): proporciones bien ✓
- Viewport iPad (768×1024): contenedor max-w-md centrado, se ve bien ✓
- Rotación horizontal en móvil: no se rompe ✓

**E. Performance:**
- Animaciones fluidas, sin jank visible ✓
- Lighthouse mobile (devtools): performance ≥ 85 ✓

- [ ] **Step 4: Commit final**

```bash
git add -A
git commit -m "chore: clean up default template assets, update README"
```

---

## Validación completa

Antes de dar el proyecto por listo para entregar:

- [ ] El flujo completo funciona end-to-end con localStorage limpio
- [ ] La carta muestra `[ACA VA CARTA]` como placeholder — Esteban lo reemplazará al escribir la carta real
- [ ] La palabra secreta del gate sigue siendo la que Esteban quiere (`hijas` y variantes)
- [ ] Se ve perfecto en iPhone (375-414px width)
- [ ] El dev server corre sin errores ni warnings de React/Next

## Qué tiene que hacer Esteban después

1. Escribir la carta → pegarla en `letter` de `app/quiz/data.ts` (párrafos separados por línea en blanco)
2. Si quiere cambiar la palabra secreta → editar `gate.answers` en el mismo archivo
3. Correr `yarn build && yarn start` localmente para ver versión de producción
4. Deploy a donde prefiera (Vercel con `vercel deploy` es el camino más corto)
