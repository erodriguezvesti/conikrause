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
