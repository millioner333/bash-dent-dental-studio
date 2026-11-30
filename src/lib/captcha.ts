export type CaptchaChallenge = {
  a: number;
  b: number;
  expiresAt: number;
  signature: string;
};

export function isCaptchaValid(a: number, b: number, answer: number): boolean {
  if (![a, b, answer].every(Number.isInteger)) return false;
  if (a < 1 || a > 9 || b < 1 || b > 9) return false;
  return a + b === answer;
}
