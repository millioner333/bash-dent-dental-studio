import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCaptchaChallenge } from "@/lib/captcha.functions";
import { captchaRefreshDelay, type CaptchaChallenge } from "@/lib/captcha";

// Pauses between retries while no task could be loaded; the last one repeats until it works.
const RETRY_DELAYS_MS = [1_500, 4_000, 10_000, 15_000];

type Held = { challenge: CaptchaChallenge; receivedAt: number };

/**
 * `initial` comes from the route loader, so the task is already in the server-rendered page and
 * the form works even when the first browser request is slow or fails (seen on mobile networks).
 * Refresh timing uses only the browser's own clock (receivedAt), because phones with a wrong
 * clock otherwise saw every task as expired and reloaded it in an endless loop.
 */
export function useCaptcha(initial: CaptchaChallenge | null = null) {
  const getChallenge = useServerFn(getCaptchaChallenge);
  const [held, setHeld] = useState<Held | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const attempt = useRef(0);
  const busy = useRef(false);
  // Not rendered, so the server and browser values may differ without a hydration mismatch.
  const [startedAt] = useState(() => Date.now());

  // The server-rendered task is used as is; its age is counted from when this form appeared.
  const challenge = held?.challenge ?? initial;
  const receivedAt = held?.receivedAt ?? startedAt;

  const refresh = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    try {
      const next = await getChallenge();
      setHeld({ challenge: next, receivedAt: Date.now() });
      setFailed(false);
      attempt.current = 0;
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, [getChallenge]);

  // No task yet: ask the server, and keep retrying with growing pauses until it answers.
  useEffect(() => {
    if (challenge || loading) return;
    if (!failed) { void refresh(); return; }
    const delay = RETRY_DELAYS_MS[Math.min(attempt.current, RETRY_DELAYS_MS.length - 1)] ?? 15_000;
    attempt.current += 1;
    const timer = setTimeout(() => void refresh(), delay);
    const retryNow = () => void refresh();
    window.addEventListener("online", retryNow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("online", retryNow);
    };
  }, [challenge, loading, failed, refresh]);

  // Fetch a new task shortly before the old one expires, and when the tab returns after that.
  useEffect(() => {
    if (!challenge) return;
    const timer = setTimeout(() => void refresh(), captchaRefreshDelay(receivedAt, Date.now()));
    const onVisible = () => {
      if (document.visibilityState === "visible" && captchaRefreshDelay(receivedAt, Date.now()) === 0) void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [challenge, receivedAt, refresh]);

  return { challenge, loading, failed: failed && !challenge, refresh };
}
