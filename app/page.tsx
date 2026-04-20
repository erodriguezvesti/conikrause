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
