import { describe, it, expect } from "vitest";
import { isCaptchaValid } from "./captcha";
describe("captcha", () => {
  it("accepts correct sum", () => expect(isCaptchaValid(3, 4, 7)).toBe(true));
  it("rejects wrong sum", () => expect(isCaptchaValid(3, 4, 8)).toBe(false));
  it("rejects out-of-range numbers", () => expect(isCaptchaValid(20, 1, 21)).toBe(false));
});
