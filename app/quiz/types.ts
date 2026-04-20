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

export type LetterBlock =
  | { type: "paragraph"; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    };
