import { createServerFn } from "@tanstack/react-start";
import { createCaptchaChallenge } from "./captcha.server";

export const getCaptchaChallenge = createServerFn({ method: "POST" }).handler(async () => {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
  return createCaptchaChallenge(token);
});
