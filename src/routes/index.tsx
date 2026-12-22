import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { useEffect, useState } from "react";
import { Sparkles, ShieldCheck, Smile, Crown, Baby, Stethoscope, Phone, MapPin, Clock, Check, Star } from "lucide-react";
import heroImg from "@/assets/clinic-hero.jpg";
import { dict, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Баш Дент — стоматологическая клиника в Кумертау" },
      { name: "cryptoproc-verify", content: "cp_6a8f9d2c4e5b" },
      { name: "google-site-verification", content: "eUjU3dYXl1cmHbjhhkgoFfS9nan2x2v7gstW_KT9gts" },
      { name: "description", content: "Лечение, имплантация, отбеливание и ортодонтия в Кумертау. Услуги и контакты клиники «Баш Дент»." },
      { property: "og:title", content: "Баш Дент — стоматология в Кумертау" },
      { property: "og:description", content: "Современная стоматология в Кумертау. Услуги и контакты клиники «Баш Дент»." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kumertau-smile-studio.lovable.app/" }],
  }),
  component: Index,
});

const icons = [Stethoscope, Crown, Sparkles, Smile, ShieldCheck, Baby];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  const [lang, setLang] = useState<Lang>("ru");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ru" || saved === "ba" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang === "ba" ? "ba" : lang;
  }, [lang]);
  useReveal();
  const t = dict[lang];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full glass px-4 py-2 text-deep-foreground md:px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold md:text-xl">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground">🦷</span>
            {lang === "en" ? "Bash Dent" : "Баш Дент"}
          </a>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#services" className="opacity-90 hover:opacity-100">{t.nav.services}</a>
            <a href="#about" className="opacity-90 hover:opacity-100">{t.nav.about}</a>
            <a href="#reviews" className="opacity-90 hover:opacity-100">{t.nav.reviews}</a>
            <a href="#contacts" className="opacity-90 hover:opacity-100">{t.nav.contacts}</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full bg-deep/40 p-1 text-xs font-semibold">
              {(["ru", "ba", "en"] as const).map((l) => (
                <button key={l} onClick={() => setLang(l)} aria-label={l === "ru" ? "Русский" : l === "ba" ? "Башҡортса" : "English"}
                  className={`rounded-full px-3 py-1 transition ${lang === l ? "bg-deep-foreground text-deep" : "text-deep-foreground"}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-deep text-deep-foreground">
        <video className="absolute inset-0 h-full w-full object-cover" src="/videos/clinic-hero.mp4" poster={heroImg} preload="auto" autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 md:pb-24">
          <span className="animate-rise inline-block rounded-full glass px-4 py-1 text-sm">{t.hero.tag}</span>
          <h1 className="animate-rise mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-7xl" style={{ animationDelay: ".15s" }}>
            {t.hero.title1} <em className="text-primary-glow">{t.hero.title2}</em>
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-base opacity-90 md:text-lg" style={{ animationDelay: ".3s" }}>{t.hero.text}</p>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
            {t.stats.map(([n, l], i) => (
              <div key={i} className="animate-rise rounded-2xl glass p-4" style={{ animationDelay: `${0.6 + i * 0.1}s` }}>
                <div className="font-display text-2xl font-bold md:text-3xl">{n}</div>
                <div className="text-sm opacity-80">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="reveal text-center">
          <div className="mb-5 flex flex-col items-center gap-2">
            <a href="tel:+79659433560" className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2 text-base font-semibold text-primary transition hover:bg-gradient-primary hover:text-primary-foreground">
              <Phone className="h-4 w-4 shrink-0" />{t.services.callUs}: +7 (965) 943-35-60
            </a>
            <a href={`https://yandex.ru/maps/?text=${encodeURIComponent("г. Кумертау, ул. Пушкина, д. 17")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary underline underline-offset-4">
              <MapPin className="h-4 w-4 shrink-0" />{t.services.showMap}
            </a>
          </div>
          <h2 className="text-3xl font-bold md:text-5xl">{t.services.title}</h2>
          <p className="mt-3 text-muted-foreground">{t.services.sub}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map(([title, desc, price], i) => {
            const Icon = icons[i] ?? Smile;
            return (
              <div key={title} className="reveal group rounded-3xl border bg-card p-7 transition duration-500 hover:-translate-y-2 hover:shadow-elegant" style={{ transitionDelay: `${i * 70}ms` }}>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-primary transition group-hover:bg-gradient-primary group-hover:text-primary-foreground"><Icon className="h-7 w-7" /></div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <div className="mt-5 font-semibold text-primary">{price}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="about" className="bg-secondary py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div className="reveal relative">
            <img src="/images/clinic-orthodontist.jpg" alt={lang === "en" ? "Bash Dent dentist" : "Врач клиники Баш Дент"} width={843} height={1264} loading="lazy" className="h-auto w-full rounded-[2rem] object-cover shadow-elegant" />
          </div>
          <div className="reveal">
            <h2 className="text-3xl font-bold md:text-5xl">{t.about.title}</h2>
            <p className="mt-5 text-muted-foreground">{t.about.text}</p>
            <ul className="mt-7 space-y-3">
              {t.about.points.map((p) => (
                <li key={p} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><Check className="h-4 w-4" /></span>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 className="reveal text-center text-3xl font-bold md:text-5xl">{t.reviews.title}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.reviews.items.map(([n, r], i) => (
            <figure key={n} className="reveal rounded-3xl border bg-card p-7" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="flex gap-0.5 text-accent">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4 font-display text-lg italic">“{r}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">{n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contacts" className="bg-deep py-20 text-deep-foreground md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="reveal space-y-4">
            <h2 className="text-3xl font-bold md:text-5xl">{t.contacts.title}</h2>
            <p className="flex items-center gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary-glow" />{t.contacts.address}</p>
            <p className="flex items-center gap-3"><Clock className="h-5 w-5 shrink-0 text-primary-glow" />{t.contacts.hours}</p>
            <a href={`tel:${t.contacts.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3"><Phone className="h-5 w-5 shrink-0 text-primary-glow" />{t.contacts.phone}</a>
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
