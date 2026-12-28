// Mirrors the API's RegisterUserSchema (password min 8, name 3-30).
export const MIN_PASSWORD = 8;

export const STRENGTH_KEYS = ["", "weak", "fair", "good", "strong"] as const;

/** 0-4 strength score: length, case, digit, symbol. Drives the meter only. */
export function passwordStrength(value: string): number {
  let score = 0;
  if (value.length >= MIN_PASSWORD) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  return score;
}
