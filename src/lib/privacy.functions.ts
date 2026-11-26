import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isCaptchaValid } from "./captcha";

const CHAT_ID = "8619890195";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(30).regex(/^[0-9+()\-\s]+$/),
  kind: z.enum(["delete", "withdraw", "access"]),
  consent: z.literal(true),
  a: z.number().int(), b: z.number().int(), answer: z.number().int(),
  website: z.string().max(0).optional(),
});
const KIND = { delete: "Удалить мои персональные данные", withdraw: "Отозвать согласие на обработку", access: "Сообщить, какие данные хранятся" };

export const sendPrivacyRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    if (!isCaptchaValid(data.a, data.b, data.answer)) return { ok: false as const, error: "captcha" as const };
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    const text = [
      "🔒 <b>Запрос по персональным данным — Баш Дент</b>",
      `📌 ${KIND[data.kind]}`,
      `👤 Имя: ${esc(data.name)}`,
      `📞 Телефон: ${esc(data.phone)}`,
      "⏱ Ответить и исполнить в течение 10 рабочих дней (ст. 14, 21 152-ФЗ).",
    ].join("\n");
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML" }),
    });
    if (!res.ok) { console.error(`Telegram error [${res.status}]: ${await res.text()}`); return { ok: false as const, error: "send" as const }; }
    return { ok: true as const };
  });
