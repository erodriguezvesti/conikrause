"use client";

import { Gate } from "./quiz/components/Gate";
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

      {state.stage === "transition" && (
        <Transition onComplete={advanceToLetter} />
      )}

      {["letter", "answers"].includes(state.stage) && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink-500">Siguiente etapa: {state.stage}</p>
        </div>
      )}
    </Stage>
  );
}
