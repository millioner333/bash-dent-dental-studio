export type CaptchaChallenge = {
  a: number;
  b: number;
  expiresAt: number;
  signature: string;
};

/** How long a captcha task stays valid on the server. */
export const CAPTCHA_TTL_MS = 5 * 60 * 1000;
/** Fetch a fresh task this long before the old one expires. */
export const CAPTCHA_REFRESH_MARGIN_MS = 30 * 1000;

export function isCaptchaValid(a: number, b: number, answer: number): boolean {
  if (![a, b, answer].every(Number.isInteger)) return false;
  if (a < 1 || a > 9 || b < 1 || b > 9) return false;
  return a + b === answer;
}

/**
 * Milliseconds until the browser should fetch a new task. Counted from when the browser received
 * the task on its own clock, never from the server's expiresAt, so a phone whose clock is off
 * does not refresh in an endless loop.
 */
export function captchaRefreshDelay(receivedAt: number, now: number): number {
  return Math.max(receivedAt + CAPTCHA_TTL_MS - CAPTCHA_REFRESH_MARGIN_MS - now, 0);
}
