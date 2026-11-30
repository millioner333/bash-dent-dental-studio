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

  return { challenge, loading, refresh };
}
