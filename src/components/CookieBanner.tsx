import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";
import { OPEN_COOKIE_SETTINGS } from "@/lib/legal";

const PURPOSES: Purpose[] = ["analytics", "advertising"];

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [sw, setSw] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });
  const ref = useRef<HTMLDivElement>(null);

  const sync = () => setSw({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });

  useEffect(() => {
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    sync();
    void needsAnswer(PURPOSES).then((n) => n && setOpen(true));
    const openSettings = () => { sync(); setSettings(true); setOpen(true); };
    window.addEventListener(OPEN_COOKIE_SETTINGS, openSettings);
    const off = onConsentChange(sync);
    return () => { window.removeEventListener(OPEN_COOKIE_SETTINGS, openSettings); off(); };
  }, []);
  useEffect(() => { if (open) ref.current?.focus(); }, [open, settings]);

  if (!open) return null;
  const all = (c: "granted" | "denied") => { saveChoices({ analytics: c, advertising: c }); setOpen(false); setSettings(false); };
  const save = () => { saveChoices({ analytics: sw.analytics ? "granted" : "denied", advertising: sw.advertising ? "granted" : "denied" }); setOpen(false); setSettings(false); };

  const btn = "rounded-full px-5 py-2.5 text-sm font-semibold transition";
  return (
    <div ref={ref} tabIndex={-1} role="region" aria-label="Cookie" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-3xl border bg-card p-5 text-card-foreground shadow-elegant outline-none md:p-6">
      <h2 className="font-display text-lg font-bold">Мы используем cookie</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Технические cookie нужны для работы сайта. С вашего согласия мы также используем аналитические — чтобы понимать, как улучшить сайт, и маркетинговые — для показа релевантной рекламы. Мы считаем посещения, не определяя вашу личность. Подробнее — в{" "}
        <Link to="/privacy" hash="cookies" className="text-primary underline">Политике конфиденциальности</Link>.
      </p>
      {settings && (
        <div className="mt-4 space-y-3">
          {gpc && <p className="rounded-xl bg-secondary p-3 text-xs">Ваш браузер передаёт сигнал Global Privacy Control — аналитика и маркетинг отключены.</p>}
          <Row title="Технические (обязательные)" desc="Работа сайта, запоминание языка и вашего выбора. Всегда включены." />
          <Row title="Аналитические" desc="Статистика посещений и кликов — Lovable и Яндекс Метрика. Метрика также записывает действия на сайте через Вебвизор, без содержимого полей формы." checked={sw.analytics} disabled={gpc} onChange={(v) => setSw({ ...sw, analytics: v })} />
          <Row title="Маркетинговые" desc="Реклама и оценка её эффективности. Сейчас на сайте не используются." checked={sw.advertising} disabled={gpc} onChange={(v) => setSw({ ...sw, advertising: v })} />
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={() => all("granted")} className={`${btn} flex-1 bg-primary text-primary-foreground`}>Принять все</button>
        <button onClick={() => all("denied")} className={`${btn} flex-1 bg-primary text-primary-foreground`}>Отказать</button>
        {settings
          ? <button onClick={save} className={`${btn} w-full border`}>Сохранить выбор</button>
          : <button onClick={() => { sync(); setSettings(true); }} className={`${btn} w-full border`}>Настройки</button>}
      </div>
    </div>
  );
}

function Row({ title, desc, checked, disabled, onChange }: { title: string; desc: string; checked?: boolean; disabled?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <label className="flex items-start justify-between gap-4 rounded-xl border p-3">
      <span><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-muted-foreground">{desc}</span></span>
      {onChange ? <input type="checkbox" className="mt-1 h-5 w-5 accent-[var(--primary)]" checked={!!checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
        : <span className="text-xs font-semibold text-primary">Всегда</span>}
    </label>
  );
}
