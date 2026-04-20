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
