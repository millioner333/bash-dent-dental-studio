import { useState } from "react";
import { Check, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Lang } from "@/lib/i18n";

const labels = {
  ru: { title: "Простая проверка", answer: "Ответ", verify: "Проверить", refresh: "Другой пример", success: "Проверка пройдена", error: "Неверный ответ. Попробуйте ещё раз." },
  en: { title: "Quick check", answer: "Answer", verify: "Check", refresh: "New sum", success: "Check passed", error: "Incorrect answer. Try again." },
  ba: { title: "Ябай тикшереү", answer: "Яуап", verify: "Тикшерергә", refresh: "Башҡа миҫал", success: "Тикшереү үтелде", error: "Яуап дөрөҫ түгел. Ҡабатлап ҡарағыҙ." },
};

// Standalone local exercise, not a security gate for server submissions.
export function SimpleCaptcha({ lang }: { lang: Lang }) {
  const [task, setTask] = useState({ a: 2, b: 3 });
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const t = labels[lang];

  function verify() {
    setStatus(/^\d{1,2}$/.test(answer.trim()) && Number(answer) === task.a + task.b ? "success" : "error");
  }

  function refresh() {
    const a = 1 + Math.floor(Math.random() * 5);
    const b = 1 + Math.floor(Math.random() * 5);
    setTask(a === task.a && b === task.b ? { a: a % 5 + 1, b } : { a, b });
    setAnswer("");
    setStatus("idle");
  }

  return (
    <section aria-labelledby="simple-captcha-title" className="border-t bg-background py-10">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="simple-captcha-title" className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="h-5 w-5 text-primary" />{t.title}</h2>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span data-testid="captcha-sum" className="min-w-32 text-2xl font-semibold tabular-nums">{task.a} + {task.b} = ?</span>
          <Input aria-label={t.answer} aria-invalid={status === "error"} aria-describedby="simple-captcha-status" inputMode="numeric" autoComplete="off" maxLength={2} placeholder="?" value={answer} disabled={status === "success"} onChange={(event) => { setAnswer(event.target.value.replace(/\D/g, "")); setStatus("idle"); }} onKeyDown={(event) => { if (event.key === "Enter") verify(); }} className="h-11 w-20 text-center" />
          <Button type="button" onClick={verify} disabled={!answer || status === "success"} className="h-11"><Check />{t.verify}</Button>
          <Button type="button" variant="outline" size="icon" onClick={refresh} aria-label={t.refresh} title={t.refresh} className="h-11 w-11"><RefreshCw /></Button>
        </div>
        <p id="simple-captcha-status" role="status" className={`mt-3 min-h-6 text-sm ${status === "error" ? "text-destructive" : "text-primary"}`}>{status === "success" ? t.success : status === "error" ? t.error : ""}</p>
      </div>
    </section>
  );
}