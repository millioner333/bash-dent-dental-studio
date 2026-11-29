import { Link } from "@tanstack/react-router";
import { OPEN_COOKIE_SETTINGS, ORG } from "@/lib/legal";

export function SiteFooter({ lang = "ru" }: { lang?: "ru" | "ba" | "en" }) {
  const ru = lang === "ru"; const ba = lang === "ba";
  return (
    <footer className="bg-deep py-8 text-center text-sm text-deep-foreground/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <Link to="/privacy" className="underline-offset-4 hover:underline">{ru ? "Политика конфиденциальности" : ba ? "Конфиденциаллек сәйәсәте" : "Privacy policy"}</Link>
          <Link to="/terms" className="underline-offset-4 hover:underline">{ru ? "Пользовательское соглашение" : ba ? "Ҡулланыусы килешеүе" : "Terms of use"}</Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))} className="underline-offset-4 hover:underline">{ru ? "Настройки cookie" : ba ? "Cookie көйләүҙәре" : "Cookie settings"}</button>
          <Link to="/privacy" hash="delete" className="underline-offset-4 hover:underline">{ru ? "Удалить мои данные" : ba ? "Мәғлүмәттәремде юйыу" : "Delete my data"}</Link>
        </div>
        <p className="text-deep-foreground">{ORG.name}<br />ИНН {ORG.inn}</p>
        <p className="text-deep-foreground/50">© {new Date().getFullYear()} · ОГРНИП {ORG.ogrn}</p>
      </div>
    </footer>
  );
}
