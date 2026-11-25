export function isCaptchaValid(a: number, b: number, answer: number): boolean {
  if (![a, b, answer].every(Number.isInteger)) return false;
  if (a < 1 || a > 9 || b < 1 || b > 9) return false;
  return a + b === answer;
}
export function newCaptcha() {
  return { a: 1 + Math.floor(Math.random() * 9), b: 1 + Math.floor(Math.random() * 9) };
}
