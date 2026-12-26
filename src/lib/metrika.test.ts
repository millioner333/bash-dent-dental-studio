import { afterEach, describe, expect, it, vi } from "vitest";
import { METRIKA_BOOTSTRAP } from "./metrika";

function setup(granted = false) {
  const domWindow = window as unknown as Record<string, any>;
  delete domWindow["__setMetrikaConsent"];
  delete domWindow["__metrikaPageView"];
  delete domWindow["ym"];
  domWindow["dataLayer"] = granted ? [["consent", "update", { analytics_storage: "granted" }]] : [];
  window.eval(METRIKA_BOOTSTRAP);
  return domWindow;
}

afterEach(() => {
  document.head.querySelectorAll('script[src*="mc.yandex.ru"]').forEach((script) => script.remove());
  vi.restoreAllMocks();
  Object.defineProperty(navigator, "globalPrivacyControl", { value: false, configurable: true });
});

describe("early Metrika consent", () => {
  it("loads nothing before consent and starts after acceptance, only once", () => {
    const w = setup();
    expect(document.head.querySelector('script[src*="mc.yandex.ru"]')).toBeNull();
    w["__setMetrikaConsent"](true);
    w["__setMetrikaConsent"](true);
    const scripts = document.head.querySelectorAll('script[src*="mc.yandex.ru"]');
    expect(scripts).toHaveLength(1);
    const ym = vi.fn();
    w["ym"] = ym;
    scripts[0]?.dispatchEvent(new Event("load"));
    expect(ym).toHaveBeenCalledWith(115854449, "init", expect.objectContaining({ defer: true }));
    expect(ym.mock.calls.filter((call) => call[1] === "hit")).toHaveLength(1);
    w["__metrikaPageView"]();
    expect(ym.mock.calls.filter((call) => call[1] === "hit")).toHaveLength(1);
    w["__setMetrikaConsent"](false);
    expect(ym).toHaveBeenLastCalledWith(115854449, "destruct");
    w["__metrikaPageView"]();
    expect(ym.mock.calls.filter((call) => call[1] === "hit")).toHaveLength(1);
  });

  it("starts immediately from a saved grant, before React", () => {
    setup(true);
    expect(document.head.querySelector('script[src*="115854449"]')).not.toBeNull();
  });

  it("does not initialise when consent was revoked during loading", () => {
    const w = setup(true);
    w["__setMetrikaConsent"](false);
    const ym = vi.fn();
    w["ym"] = ym;
    document.head.querySelector('script[src*="mc.yandex.ru"]')?.dispatchEvent(new Event("load"));
    expect(ym).not.toHaveBeenCalled();
  });

  it("respects the browser privacy signal even over a saved grant", () => {
    Object.defineProperty(navigator, "globalPrivacyControl", { value: true, configurable: true });
    setup(true);
    expect(document.head.querySelector('script[src*="mc.yandex.ru"]')).toBeNull();
  });
});