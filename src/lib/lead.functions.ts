import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { verifyCaptchaAnswer } from "./captcha.server";
import { consumeCurrentFormRateLimit } from "./rate-limit.server";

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
  expiresAt: z.number().int().positive(),
  signature: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  consent: z.literal(true),
  website: z.string().max(0).optional(), // honeypot
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const sendLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    if (!(await verifyCaptchaAnswer(data, token))) return { ok: false, error: "captcha" as const };
    const rate = consumeCurrentFormRateLimit();
    if (!rate.allowed) {
      return { ok: false, error: "rate" as const, retryAfterSeconds: rate.retryAfterSeconds };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error: saveError } = await supabaseAdmin.from("appointments").insert({
      name: data.name, phone: data.phone, service: data.service ?? null,
      message: data.message ?? null, lang: data.lang,
    }).select("id").single();
    if (saveError) console.error("Failed to save appointment");
    const markSent = async () => {
      if (saved) await supabaseAdmin.from("appointments").update({ telegram_sent: true }).eq("id", saved.id);
    };
    if (saved) {
      try {
        const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
        await sendTemplateEmail("new-appointment", "kogarov92@mail.ru", {
          templateData: { name: data.name, phone: data.phone, service: data.service, message: data.message, lang: data.lang },
          idempotencyKey: `new-appointment-${saved.id}`,
        });
      } catch {
        console.error("Appointment email failed");
      }
    }
    const text = [
      "🦷 <b>Новая заявка — Баш Дент</b>",
      `👤 Имя: ${esc(data.name)}`,
      `📞 Телефон: ${esc(data.phone)}`,
      data.service ? `🩺 Услуга: ${esc(data.service)}` : "",
      data.message ? `💬 Комментарий: ${esc(data.message)}` : "",
      `🌐 Язык сайта: ${data.lang.toUpperCase()}`,
    ].filter(Boolean).join("\n");
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text, parse_mode: "HTML" }),
        signal: AbortSignal.timeout(10_000),
        redirect: "manual",
      });
      if (!res.ok) {
        console.error(`Telegram sendMessage failed with status ${res.status}`);
        return { ok: false, error: "send" as const };
      }
      await markSent();
      return { ok: true as const };
    } catch {
      console.error("Telegram sendMessage failed or timed out");
      return { ok: false, error: "send" as const };
    }
  });
