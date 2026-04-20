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
