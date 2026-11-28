import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isCaptchaValid } from "./captcha";

const CHAT_ID = "8619890195";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(30).regex(/^[0-9+()\-\s]+$/),
  service: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1000).optional(),
  lang: z.enum(["ru", "ba", "en"]),
  a: z.number().int(),
  b: z.number().int(),
  answer: z.number().int(),
  consent: z.literal(true),
  website: z.string().max(0).optional(), // honeypot
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const sendLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    if (!isCaptchaValid(data.a, data.b, data.answer)) return { ok: false, error: "captcha" as const };
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    const text = [
      "🦷 <b>Новая заявка — Баш Дент</b>",
      `👤 Имя: ${esc(data.name)}`,
      `📞 Телефон: ${esc(data.phone)}`,
      data.service ? `🩺 Услуга: ${esc(data.service)}` : "",
      data.message ? `💬 Комментарий: ${esc(data.message)}` : "",
      `🌐 Язык сайта: ${data.lang.toUpperCase()}`,
    ].filter(Boolean).join("\n");
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML" }),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error(`Telegram error [${res.status}]: ${body}`);
      return { ok: false, error: "send" as const };
    }
    return { ok: true as const };
  });
