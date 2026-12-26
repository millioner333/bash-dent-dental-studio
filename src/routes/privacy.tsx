import { createFileRoute, getRouteApi, Link } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { ORG, OPEN_COOKIE_SETTINGS } from "@/lib/legal";
import { useCaptcha } from "@/hooks/use-captcha";
import { sendPrivacyRequest } from "@/lib/privacy.functions";
import { getCaptchaChallenge } from "@/lib/captcha.functions";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Политика конфиденциальности — Баш Дент, Кумертау" },
      { name: "description", content: "Как стоматология «Баш Дент» обрабатывает и защищает персональные данные пациентов и посетителей сайта." },
      { property: "og:title", content: "Политика конфиденциальности «Баш Дент»" },
      { property: "og:description", content: "Цели, состав и сроки обработки персональных данных, права пользователей и реквизиты оператора." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://kumertau-smile-studio.lovable.app/privacy" }],
  }),
  // The captcha task is rendered into the page on the server, so it shows without an extra request.
  loader: () => getCaptchaChallenge().catch(() => null),
  component: Privacy,
});

const routeApi = getRouteApi("/privacy");

function H({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} className="mt-10 scroll-mt-24 text-2xl font-bold">{children}</h2>;
}

function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link to="/" className="font-display text-xl font-bold">🦷 Баш Дент</Link>
          <Link to="/" className="text-sm text-primary underline">← На главную</Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-12 leading-relaxed [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="text-3xl font-bold md:text-5xl">Политика конфиденциальности</h1>
        <p className="text-sm text-muted-foreground">Редакция от {ORG.updated}. Документ составлен в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».</p>

        <H>1. Кто обрабатывает ваши данные</H>
        <p>Оператор персональных данных — {ORG.name}, стоматологическая клиника «Баш Дент».</p>
        <ul>
          <li>ИНН: {ORG.inn}</li>
          <li>ОГРН: {ORG.ogrn}</li>
          <li>Юридический адрес: {ORG.legalAddress}</li>
          <li>Телефон: {ORG.phone}</li>
          <li>E-mail по вопросам персональных данных: {ORG.email}</li>
        </ul>

        <H>2. Какие данные мы собираем и зачем</H>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm [&_td]:border [&_td]:p-3 [&_td]:align-top [&_th]:border [&_th]:bg-secondary [&_th]:p-3">
            <thead><tr><th>Цель</th><th>Данные</th><th>Основание</th><th>Срок хранения</th></tr></thead>
            <tbody>
              <tr><td>Запись на приём и обратный звонок администратора</td><td>Имя, номер телефона, выбранная услуга, комментарий</td><td>Ваше согласие (п. 1 ч. 1 ст. 6 152-ФЗ)</td><td>До 1 года с момента заявки, либо до отзыва согласия</td></tr>
              <tr><td>Исполнение запроса о ваших данных (удаление, отзыв согласия)</td><td>Имя, номер телефона, суть запроса</td><td>Исполнение требований закона</td><td>3 года — для подтверждения исполнения запроса</td></tr>
              <tr><td>Защита форм от автоматических отправок</td><td>IP-адрес и время отправки</td><td>Законный интерес — безопасность сайта (п. 7 ч. 1 ст. 6 152-ФЗ)</td><td>До 10 минут в памяти сервера, без записи в базу данных</td></tr>
              <tr><td>Статистика посещаемости сайта</td><td>Посещённые страницы, источник перехода, страна, браузер, ОС, тип устройства, время на странице, скорость загрузки, ошибки; клики — только после согласия</td><td>Ваше согласие на аналитические cookie</td><td>Подробные данные — 90 дней, сводная статистика — 1 год</td></tr>
            </tbody>
          </table>
        </div>
        <p>Медицинские данные (диагнозы, история лечения) через сайт не собираются. Они оформляются только в клинике, по медицинской документации и с отдельным письменным согласием.</p>
        <p>Мы не продаём данные и не используем их для рассылок. Данные с сайта не передаются за границу для хранения.</p>

        <H>3. Как мы обрабатываем данные</H>
        <p>Заявка с сайта передаётся по защищённому соединению HTTPS и поступает администратору клиники в мессенджер Telegram, после чего администратор перезванивает вам. Доступ к заявкам есть только у сотрудников регистратуры. По истечении срока хранения данные удаляются.</p>
        <p>Действия с данными: сбор, запись, систематизация, хранение, уточнение, использование, удаление, уничтожение.</p>

        <H id="cookies">4. Cookie и статистика</H>
        <ul>
          <li><b>Технические</b> — нужны для работы сайта: запоминают язык и ваш выбор по cookie. Хранятся в вашем браузере. Отключить нельзя.</li>
          <li><b>Аналитические</b> — статистика посещений и действий на сайте, предоставляется Lovable и Яндекс Метрикой. Яндекс Метрика подключается только после согласия. Сведения об обработке данных платформой Lovable — в <a className="text-primary underline" href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">политике Lovable</a>.</li>
          <li><b>Маркетинговые</b> — сейчас на сайте не используются. Если появятся, они будут включаться только с вашего согласия.</li>
        </ul>
        <p>Ваш выбор хранится в браузере до 12 месяцев. Изменить его можно в любой момент: <button className="text-primary underline" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>настройки cookie</button>.</p>
        <p>После согласия на аналитику подключается Яндекс Метрика (счётчик 115854449): просмотры страниц, переходы, карта кликов и Вебвизор для анализа действий на сайте. При отказе или отзыве согласия счётчик отключается. Содержимое формы запросов о персональных данных скрыто от Вебвизора; параметры поиска и фрагменты адреса страницы в события просмотра не передаются. Подробнее — в <a className="text-primary underline" href="https://yandex.ru/support/metrica/ru/general/confidential-data" target="_blank" rel="noreferrer">документации Яндекс Метрики о конфиденциальности</a>.</p>

        <H>5. Ваши права</H>
        <ul>
          <li>узнать, какие ваши данные у нас есть, и получить их копию;</li>
          <li>потребовать исправить, заблокировать или удалить данные;</li>
          <li>в любой момент отозвать согласие на обработку;</li>
          <li>обжаловать наши действия в Роскомнадзоре или в суде.</li>
        </ul>
        <p>Мы отвечаем на запрос и выполняем его в течение 10 рабочих дней. Отозвать согласие или удалить данные можно через форму ниже, по телефону {ORG.phone} или письмом на {ORG.email}.</p>

        <H id="delete">6. Удалить данные или отозвать согласие</H>
        <DeleteForm />

        <H>7. Изменения политики</H>
        <p>Мы можем обновлять политику. Актуальная редакция всегда на этой странице, дата обновления указана в начале.</p>
      </main>
      <SiteFooter />
    </div>
  );
}

function DeleteForm() {
  const send = useServerFn(sendPrivacyRequest);
  const { challenge: cap, loading: captchaLoading, refresh: refreshCaptcha } = useCaptcha(routeApi.useLoaderData());
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    if (name.length < 2 || !/^[0-9+()\-\s]{5,30}$/.test(phone)) { toast.error("Проверьте имя и телефон"); return; }
    if (fd.get("consent") !== "on") { toast.error("Отметьте согласие, чтобы мы могли обработать запрос"); return; }
    if (!cap) { toast.error("Не удалось загрузить проверку. Обновите страницу."); return; }
    const answer = Number(fd.get("answer"));
    if (answer !== cap.a + cap.b) { void refreshCaptcha(); toast.error("Неверный ответ на проверку"); return; }
    setLoading(true);
    try {
      const res = await send({ data: {
        name, phone, kind: String(fd.get("kind")) as "delete", consent: true,
        website: String(fd.get("website") ?? ""), a: cap.a, b: cap.b, answer,
        expiresAt: cap.expiresAt, signature: cap.signature,
      } });
      if (res.ok) { toast.success("Запрос принят. Ответим в течение 10 рабочих дней."); ref.current?.reset(); }
      else if (res.error === "captcha") toast.error("Неверный ответ на проверку");
      else if (res.error === "rate") toast.error("Слишком много отправок. Попробуйте через 10 минут.");
      else toast.error("Не удалось отправить. Позвоните нам, пожалуйста.");
    } catch { toast.error("Не удалось отправить. Позвоните нам, пожалуйста."); }
    finally { setLoading(false); void refreshCaptcha(); }
  }
  const f = "ym-disable-keys w-full rounded-xl border bg-card px-4 py-3 outline-none focus:border-primary";
  return (
    <form ref={ref} onSubmit={onSubmit} className="ym-hide-content ym-disable-submit ym-disable-clickmap mt-4 space-y-4 rounded-3xl border bg-secondary p-6">
      <p className="!mt-0 text-sm text-muted-foreground">Укажите имя и телефон, которые вы оставляли в заявке, — по ним мы найдём ваши данные.</p>
      <select name="kind" defaultValue="delete" className={f}>
        <option value="delete">Удалить мои персональные данные</option>
        <option value="withdraw">Отозвать согласие на обработку</option>
        <option value="access">Сообщить, какие мои данные хранятся</option>
      </select>
      <input name="name" placeholder="Ваше имя" maxLength={100} required className={f} />
      <input name="phone" type="tel" placeholder="Телефон" maxLength={30} required className={f} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0" />
        <span>Согласен на обработку имени и телефона {ORG.name} для исполнения этого запроса по персональным данным.</span>
      </label>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 text-sm">
        <label htmlFor="privacy-captcha" className="min-w-0">
          Проверка: сколько будет{" "}
          {cap
            ? <b className="whitespace-nowrap text-2xl font-bold tabular-nums">{cap.a} + {cap.b} = ?</b>
            : <span className="text-muted-foreground">{captchaLoading ? "…" : "пример не загрузился — нажмите ↻"}</span>}
        </label>
        <input id="privacy-captcha" key={cap?.signature ?? "none"} name="answer" inputMode="numeric" pattern="[0-9]*" required maxLength={2} autoComplete="off"
          className="h-12 w-16 rounded-xl border bg-card text-center text-xl outline-none focus:border-primary" />
        <button type="button" onClick={() => void refreshCaptcha()} disabled={captchaLoading} aria-label="Другой пример" title="Другой пример"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border bg-card transition hover:bg-muted disabled:opacity-60">
          <RefreshCw className={`h-5 w-5 ${captchaLoading ? "animate-spin" : ""}`} />
        </button>
      </div>
      <button disabled={loading || !cap} className="w-full rounded-full bg-gradient-primary py-4 font-semibold text-primary-foreground disabled:opacity-60">{loading ? "Отправляем…" : "Отправить запрос"}</button>
    </form>
  );
}
