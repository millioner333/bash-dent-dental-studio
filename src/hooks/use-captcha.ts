import { useCallback, useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getCaptchaChallenge } from "@/lib/captcha.functions";
import type { CaptchaChallenge } from "@/lib/captcha";

export function useCaptcha() {
  const getChallenge = useServerFn(getCaptchaChallenge);
  const [challenge, setChallenge] = useState<CaptchaChallenge | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setChallenge(await getChallenge());
    } catch {
      setChallenge(null);
    } finally {
      setLoading(false);
    }
  }, [getChallenge]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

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

  return { challenge, loading, refresh };
}
