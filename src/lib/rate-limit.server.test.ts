import { describe, expect, it } from "vitest";
import { consumeFormRateLimit, FORM_RATE_LIMIT, FORM_RATE_WINDOW_MS } from "./rate-limit.server";

describe("form rate limit", () => {
  it("allows exactly five submissions and blocks the sixth", () => {
    const key = "test-exact-limit";
    for (let attempt = 1; attempt <= FORM_RATE_LIMIT; attempt += 1) {
      expect(consumeFormRateLimit(key, 1_000).allowed).toBe(true);
    }
    const blocked = consumeFormRateLimit(key, 1_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(600);
  });

  it("allows a new submission after ten minutes", () => {
    const key = "test-window-reset";
    const now = 10_000;
    for (let attempt = 0; attempt < FORM_RATE_LIMIT; attempt += 1) {
      consumeFormRateLimit(key, now);
    }
    expect(consumeFormRateLimit(key, now).allowed).toBe(false);
    expect(consumeFormRateLimit(key, now + FORM_RATE_WINDOW_MS).allowed).toBe(true);
  });

  it("tracks different addresses independently", () => {
    const now = 20_000;
    for (let attempt = 0; attempt < FORM_RATE_LIMIT; attempt += 1) {
      consumeFormRateLimit("test-address-a", now);
    }
    expect(consumeFormRateLimit("test-address-a", now).allowed).toBe(false);
    expect(consumeFormRateLimit("test-address-b", now).allowed).toBe(true);
  });
});
