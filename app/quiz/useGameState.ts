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
