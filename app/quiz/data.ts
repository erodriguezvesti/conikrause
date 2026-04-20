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
