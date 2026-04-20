export type Stage =
  | "gate"
  | "welcome"
  | "quiz"
  | "transition"
  | "letter";

export type Question = {
  id: number;
  title: string;
};

export type AnswersMap = Record<number, string>;
