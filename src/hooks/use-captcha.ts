import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCaptchaChallenge } from "@/lib/captcha.functions";
import type { CaptchaChallenge } from "@/lib/captcha";

const RETRY_DELAYS_MS = [1_500, 4_000, 10_000];

/**
 * `initial` comes from the route loader, so the task is already in the server-rendered page and
 * the form works even when the first browser request is slow or fails (seen on mobile networks).
 */
export function useCaptcha(initial: CaptchaChallenge | null = null) {
  const getChallenge = useServerFn(getCaptchaChallenge);
  const [challenge, setChallenge] = useState<CaptchaChallenge | null>(initial);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const attempt = useRef(0);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setChallenge(await getChallenge());
      setFailed(false);
      attempt.current = 0;
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [getChallenge]);

  // No task yet (loader failed): ask the server, retrying a few times with growing pauses.
  useEffect(() => {
    if (challenge || loading) return;
    if (!failed) { void refresh(); return; }
    const delay = RETRY_DELAYS_MS[attempt.current];
    if (delay === undefined) return;
    attempt.current += 1;
    const timer = setTimeout(() => void refresh(), delay);
    return () => clearTimeout(timer);
  }, [challenge, loading, failed, refresh]);

  // Fetch a new task shortly before the old one expires, and when the tab regains focus after expiry.
  useEffect(() => {
    if (!challenge) return;
    const ms = Math.max(challenge.expiresAt - Date.now() - 30_000, 0);
    const timer = setTimeout(() => void refresh(), ms);
    const onVisible = () => {
      if (document.visibilityState === "visible" && Date.now() > challenge.expiresAt - 30_000) void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [challenge, refresh]);

  return { challenge, loading, failed: failed && !challenge, refresh };
}
