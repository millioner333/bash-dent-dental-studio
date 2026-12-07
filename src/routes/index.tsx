import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { ORG } from "@/lib/legal";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Sparkles, ShieldCheck, Smile, Crown, Baby, Stethoscope, Phone, MapPin, Clock, Check, Star, RefreshCw } from "lucide-react";
import heroImg from "@/assets/clinic-hero.jpg";
import dentistImg from "@/assets/dentist.jpg";
import heroVideo from "@/assets/clinic-hero.mp4.asset.json";
import { dict, type Lang } from "@/lib/i18n";
import { useCaptcha } from "@/hooks/use-captcha";
import { sendLead } from "@/lib/lead.functions";
import { getCaptchaChallenge } from "@/lib/captcha.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Баш Дент — стоматологическая клиника в Кумертау" },
      { name: "cryptoproc-verify", content: "cp_6a8f9d2c4e5b" },
      { name: "google-site-verification", content: "eUjU3dYXl1cmHbjhhkgoFfS9nan2x2v7gstW_KT9gts" },
      { name: "description", content: "Лечение, имплантация, отбеливание и ортодонтия в Кумертау. Запишитесь онлайн в «Баш Дент»." },
      { property: "og:title", content: "Баш Дент — стоматология в Кумертау" },
      { property: "og:description", content: "Современная стоматология без боли. Онлайн-запись на приём." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kumertau-smile-studio.lovable.app/" }],
  }),
  // The captcha task is rendered into the page on the server, so it shows without an extra request.
  loader: () => getCaptchaChallenge().catch(() => null),
  component: Index,
});

const routeApi = getRouteApi("/");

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
            <a href="#book" className="hidden rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground sm:inline-block">{t.nav.book}</a>
          </div>
        </div>
      </header>

      <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-deep text-deep-foreground">
        <video className="absolute inset-0 h-full w-full object-cover" src={heroVideo.url} poster={heroImg} autoPlay muted loop playsInline />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 md:pb-24">
          <span className="animate-rise inline-block rounded-full glass px-4 py-1 text-sm">{t.hero.tag}</span>
          <h1 className="animate-rise mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-7xl" style={{ animationDelay: ".15s" }}>
            {t.hero.title1} <em className="text-primary-glow">{t.hero.title2}</em>
          </h1>
          <p className="animate-rise mt-5 max-w-xl text-base opacity-90 md:text-lg" style={{ animationDelay: ".3s" }}>{t.hero.text}</p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".45s" }}>
            <a href="#book" className="rounded-full bg-gradient-primary px-7 py-4 font-semibold text-primary-foreground shadow-elegant transition hover:scale-105">{t.hero.cta}</a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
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
            <img src={dentistImg} alt={lang === "en" ? "Bash Dent dentist" : "Врач клиники Баш Дент"} width={896} height={1152} loading="lazy" className="rounded-[2rem] object-cover shadow-elegant" />
            <div className="animate-float absolute -bottom-6 -right-2 rounded-2xl bg-card p-4 shadow-elegant md:-right-6">
              <div className="flex gap-0.5 text-accent">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <div className="mt-1 text-sm font-semibold">4.9 / 5</div>
            </div>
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

      <section id="book" className="bg-deep py-20 text-deep-foreground md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div className="reveal">
            <h2 className="text-3xl font-bold md:text-5xl">{t.form.title}</h2>
            <p className="mt-4 opacity-80">{t.form.sub}</p>
            <div id="contacts" className="mt-10 space-y-4">
              <h3 className="text-2xl font-bold">{t.contacts.title}</h3>
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-primary-glow" />{t.contacts.address}</p>
              <p className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary-glow" />{t.contacts.hours}</p>
              <a href={`tel:${t.contacts.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary-glow" />{t.contacts.phone}</a>
            </div>
          </div>
          <LeadForm lang={lang} />
        </div>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}

function LeadForm({ lang }: { lang: Lang }) {
  const t = dict[lang].form;
  const services = dict[lang].services.items;
  const send = useServerFn(sendLead);
  const { challenge: cap, loading: captchaLoading, refresh: refreshCaptcha } = useCaptcha(routeApi.useLoaderData());
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    if (name.length < 2 || !/^[0-9+()\-\s]{5,30}$/.test(phone)) { toast.error(t.errFields); return; }
    if (fd.get("consent") !== "on") { toast.error(t.errConsent); return; }
    if (!cap) { toast.error(t.errSend); return; }
    const answer = Number(fd.get("answer"));
    if (answer !== cap.a + cap.b) { void refreshCaptcha(); toast.error(t.errCaptcha); return; }
    setLoading(true);
    try {
      const res = await send({ data: {
        name, phone, lang, consent: true,
        service: String(fd.get("service") ?? "") || undefined,
        message: String(fd.get("message") ?? "").trim() || undefined,
        website: String(fd.get("website") ?? ""),
        a: cap.a, b: cap.b, answer,
        expiresAt: cap.expiresAt, signature: cap.signature,
      } });
      if (res.ok) { toast.success(t.ok); formRef.current?.reset(); }
      else if (res.error === "captcha") toast.error(t.errCaptcha);
      else if (res.error === "rate") toast.error(t.errRate);
      else toast.error(t.errSend);
    } catch { toast.error(t.errSend); }
    finally { setLoading(false); void refreshCaptcha(); }
  }

  const field = "w-full rounded-xl border border-deep-foreground/20 bg-deep-foreground/10 px-4 py-3 text-deep-foreground placeholder:text-deep-foreground/50 outline-none focus:border-primary-glow";
  return (
    <form ref={formRef} onSubmit={onSubmit} className="reveal space-y-4 rounded-3xl glass p-6 md:p-8">
      <input name="name" placeholder={t.name} maxLength={100} required className={field} />
      <input name="phone" type="tel" placeholder={t.phone} maxLength={30} required className={field} />
      <select name="service" defaultValue="" className={`${field} [&>option]:text-foreground`}>
        <option value="">{t.choose}</option>
        {services.map(([s]) => <option key={s} value={s}>{s}</option>)}
      </select>
      <textarea name="message" placeholder={t.message} maxLength={1000} rows={3} className={field} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0" />
        <span>{t.consent1} {lang === "en" ? "Bash Dent" : ORG.name} {t.consent2}{" "}
          <Link to="/privacy" className="underline">{t.policy}</Link>. {t.consent3}{" "}
          <Link to="/privacy" hash="delete" className="underline">{t.withdraw}</Link>.</span>
      </label>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 text-sm">
        <label htmlFor="lead-captcha" className="min-w-0">
          {t.captcha}{" "}
          {cap
            ? <b className="whitespace-nowrap text-2xl font-bold tabular-nums">{cap.a} + {cap.b} = ?</b>
            : <span className="text-deep-foreground/70">{captchaLoading ? "…" : t.captchaFailed}</span>}
        </label>
        <input id="lead-captcha" key={cap?.signature ?? "none"} name="answer" inputMode="numeric" pattern="[0-9]*" required maxLength={2} autoComplete="off"
          className="h-12 w-16 rounded-xl border border-deep-foreground/20 bg-deep-foreground/10 text-center text-xl text-deep-foreground outline-none focus:border-primary-glow" />
        <button type="button" onClick={() => void refreshCaptcha()} disabled={captchaLoading} aria-label={t.captchaNew} title={t.captchaNew}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-deep-foreground/20 transition hover:bg-deep-foreground/10 disabled:opacity-60">
          <RefreshCw className={`h-5 w-5 ${captchaLoading ? "animate-spin" : ""}`} />
        </button>
      </div>
      <button disabled={loading || !cap} className="w-full rounded-full bg-gradient-primary py-4 font-semibold text-primary-foreground shadow-elegant transition hover:scale-[1.02] disabled:opacity-60">
        {loading ? t.sending : t.submit}
      </button>
    </form>
  );
}
