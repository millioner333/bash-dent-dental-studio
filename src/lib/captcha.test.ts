import { describe, it, expect } from "vitest";
import { CAPTCHA_REFRESH_MARGIN_MS, CAPTCHA_TTL_MS, captchaRefreshDelay, isCaptchaValid } from "./captcha";
describe("captcha", () => {
  it("accepts correct sum", () => expect(isCaptchaValid(3, 4, 7)).toBe(true));
  it("rejects wrong sum", () => expect(isCaptchaValid(3, 4, 8)).toBe(false));
  it("rejects out-of-range numbers", () => expect(isCaptchaValid(20, 1, 21)).toBe(false));
  it("waits almost the whole lifetime before refreshing a just-received task", () =>
    expect(captchaRefreshDelay(1_000, 1_000)).toBe(CAPTCHA_TTL_MS - CAPTCHA_REFRESH_MARGIN_MS));
  it("refreshes right away once the task is about to expire", () =>
    expect(captchaRefreshDelay(0, CAPTCHA_TTL_MS)).toBe(0));
});
