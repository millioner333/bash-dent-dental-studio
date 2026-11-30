import { describe, expect, it } from "vitest";
import { CAPTCHA_TTL_MS, createCaptchaChallenge, verifyCaptchaAnswer } from "./captcha.server";

const SECRET = "test-only-captcha-secret";

describe("signed server captcha", () => {
  it("accepts the correct answer to an unmodified challenge", async () => {
    const challenge = await createCaptchaChallenge(SECRET);
    await expect(
      verifyCaptchaAnswer({ ...challenge, answer: challenge.a + challenge.b }, SECRET),
    ).resolves.toBe(true);
  });

  it("rejects a wrong answer", async () => {
    const challenge = await createCaptchaChallenge(SECRET);
    await expect(
      verifyCaptchaAnswer({ ...challenge, answer: challenge.a + challenge.b + 1 }, SECRET),
    ).resolves.toBe(false);
  });

  it("rejects forged numbers even when their sum is correct", async () => {
    const challenge = await createCaptchaChallenge(SECRET);
    const forged = { ...challenge, a: 1, b: 1, answer: 2 };
    await expect(verifyCaptchaAnswer(forged, SECRET)).resolves.toBe(false);
  });

  it("rejects an expired challenge", async () => {
    const now = Date.now();
    const challenge = await createCaptchaChallenge(SECRET, now);
    await expect(
      verifyCaptchaAnswer(
        { ...challenge, answer: challenge.a + challenge.b },
        SECRET,
        now + CAPTCHA_TTL_MS + 1,
      ),
    ).resolves.toBe(false);
  });

  it("rejects a challenge signed with another secret", async () => {
    const challenge = await createCaptchaChallenge("another-test-secret");
    await expect(
      verifyCaptchaAnswer({ ...challenge, answer: challenge.a + challenge.b }, SECRET),
    ).resolves.toBe(false);
  });
});
