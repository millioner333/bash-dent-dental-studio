import { describe, expect, it } from "vitest";
import { withSecurityHeaders } from "./security-headers";

describe("security headers", () => {
  it("adds browser protections without replacing the response", async () => {
    const original = new Response("ok", { status: 201, headers: { "X-Existing": "kept" } });
    const response = withSecurityHeaders(original);
    expect(response.status).toBe(201);
    expect(response.headers.get("X-Existing")).toBe("kept");
    expect(response.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(response.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    await expect(response.text()).resolves.toBe("ok");
  });

  it("restricts embedding, objects, base URLs and form targets", () => {
    const response = withSecurityHeaders(new Response(null));
    const csp = response.headers.get("Content-Security-Policy") ?? "";
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("frame-ancestors 'self'");
  });
});
