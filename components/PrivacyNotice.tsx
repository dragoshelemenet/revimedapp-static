import Link from "next/link";
import PageHeading from "./PageHeading";
import PrivacySettings from "./PrivacySettings";
import { t, withLang, type Lang } from "@/lib/i18n";
import { privacyLabels } from "@/lib/privacyLabels";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, makeMetadata, siteUrl } from "@/lib/seo";

const copy = {
  ro: {
    lead: "Puteți folosi site-ul și testele fără a accepta statisticile. Răspunsurile rămân în browser și nu se transmit clinicii.",
    contact: "Pentru întrebări privind datele personale sau pentru retragerea unei fotografii, contactați clinica",
    links: ["Termeni și condiții", "Întrebări frecvente", "Contact", "Depunerea unei plângeri la CNPDCP"],
    sections: [
      ["Vizita pe site", "Pentru a afișa paginile și a proteja site-ul, infrastructura de găzduire primește adresa IP, adresa solicitată și date tehnice despre browser. Nu este necesar un cont. Site-ul nu înregistrează sesiunile și nu încarcă pixeli publicitari.",
       "DigitalOcean găzduiește site-ul. Pentru a identifica traficul automat, Cloudflare poate seta cookie-ul de securitate __cf_bm chiar dacă refuzați statisticile. Acesta expiră după 30 de minute de inactivitate. Cloudflare poate prelucra datele tehnice și în alte țări, inclusiv în SUA."],
      ["Ce date primește Pulse", "Numai dacă acceptați statisticile, la încărcarea site-ului trimitem serviciului Pulse de pe wsod.cloud un semnal de vizită cu identificatorul site-ului și confirmarea acordului. Nu trimitem adresa paginii, căutările, sursa vizitei, butoanele apăsate sau rezultatele testelor. Pe paginile de aplicații nu trimitem nici acest semnal.",
       "Conexiunea implică prelucrarea adresei IP și a datelor de browser. Pentru a diferenția vizitele, Pulse calculează un identificator pseudonim care se schimbă zilnic. Raportul poate include dispozitivul, limba și localizarea aproximativă, dacă este disponibilă. Rapoartele zilnice acoperă ultimele 45 de zile cu activitate. Serviciul de statistici șterge automat fiecare înregistrare individuală la 30 de zile de la eveniment. Statisticile anonime se păstrează separat."],
      ["Acordul și retragerea lui", "Browserul păstrează alegerea și data în memoria locală sub cheia revimed_pulse_choice_v3. Opțiunea este valabilă 180 de zile. Puteți șterge datele site-ului din browser. Pentru retragere, deschideți „Setări de confidențialitate” și selectați „Refuz statisticile”. Retragerea oprește raportările viitoare și nu afectează legalitatea prelucrării anterioare."],
      ["Teste, programări și servicii externe", "Testele sunt orientative și nu înlocuiesc consultația. Dacă salvați sau tipăriți un rezultat, păstrați-l într-un loc sigur. Pentru programări, apelați clinica. Evitați trimiterea documentelor medicale prin rețele sociale.",
       "YouTube se încarcă în modul de confidențialitate sporită numai când porniți un videoclip. Google Maps se încarcă doar când deschideți harta. Aceste servicii și platformele de mesagerie pe care le accesați pot primi adresa IP și informații despre conținutul solicitat și pot folosi propriile cookie-uri."],
      ["Drepturile dumneavoastră", "În condițiile Legii nr. 195/2024 a Republicii Moldova, puteți solicita accesul la datele dumneavoastră, rectificarea, ștergerea, restricționarea prelucrării sau portabilitatea și vă puteți opune prelucrării, după caz. Pentru solicitări, vă puteți adresa clinicii. Puteți depune o plângere la Centrul Național pentru Protecția Datelor cu Caracter Personal (CNPDCP)."]
    ]
  },
  en: {
    lead: "You can use the site and its self-assessment tools without agreeing to statistics. Your answers stay in your browser and are not sent to the clinic.",
    contact: "For privacy questions or to request the removal of a photograph, contact the clinic",
    links: ["Terms and conditions", "Frequently asked questions", "Contact", "File a complaint with the CNPDCP"],
    sections: [
      ["Visiting the site", "To deliver pages and protect the site, the hosting infrastructure receives your IP address, the requested address and technical browser information. You do not need an account. The site does not record sessions or load advertising pixels.",
       "DigitalOcean hosts the site. To detect automated traffic, Cloudflare may set the security cookie __cf_bm even if you decline statistics. It expires after 30 minutes of inactivity. Cloudflare may also process technical data in other countries, including the US."],
      ["What Pulse receives", "Only if you allow statistics, the site sends a visit signal to Pulse at wsod.cloud when it loads. The signal includes the site identifier and confirmation of consent. It excludes the page address, searches, referring site, button clicks and test results. No signal is sent from the applications section.",
       "The connection involves processing your IP address and browser information. Pulse distinguishes visits using a pseudonymous identifier that changes daily. Reports may include device type, language and approximate location if available. Daily reports cover the last 45 days with activity. The analytics service automatically deletes each individual visit event 30 days after it occurs. Anonymous totals are kept separately."],
      ["Your choice and withdrawal", "Your browser stores your choice and its date locally under revimed_pulse_choice_v3. The choice is valid for 180 days. You can clear site data in your browser. To withdraw consent, open “Privacy settings” and select “Decline statistics”. Withdrawal stops future reporting without affecting the lawfulness of earlier processing."],
      ["Tests, appointments and external services", "Self-assessments are for information and do not replace a consultation. Keep any result you save or print in a safe place. Call the clinic for appointments. Please avoid sending medical records through social networks.",
       "YouTube loads in privacy-enhanced mode only when you play a video. Google Maps loads only when you open the map. These services and any messaging platforms you visit may receive your IP address and information about the requested content and may use their own cookies."],
      ["Your rights", "Under Moldova’s Law No. 195/2024, you may request access to your data, correction, erasure, restriction of processing or portability, and object to processing where applicable. You may contact the clinic to exercise your rights or file a complaint with the National Centre for Personal Data Protection (CNPDCP)."]
    ]
  },
  ru: {
    lead: "Сайт и тесты доступны и без согласия на сбор статистики. Ответы остаются в вашем браузере и не передаются в клинику.",
    contact: "По вопросам защиты данных и удаления фотографий обратитесь в клинику",
    links: ["Условия использования", "Частые вопросы", "Контакты", "Подать жалобу в CNPDCP"],
    sections: [
      ["Посещение сайта", "Для передачи страниц и защиты сайта серверы получают ваш IP-адрес, адрес запрошенного ресурса и технические сведения о браузере. Учётная запись не нужна. Сайт не записывает сеансы и не загружает рекламные пиксели.",
       "Сайт размещён на платформе DigitalOcean. Для выявления автоматических запросов Cloudflare может установить защитный файл cookie __cf_bm, даже если вы отказались от сбора статистики. Срок его действия истекает через 30 минут бездействия. Cloudflare может обрабатывать технические данные и в других странах, в том числе в США."],
      ["Какие данные получает Pulse", "Только с вашего согласия при загрузке сайта сервис Pulse на wsod.cloud получает сообщение о посещении с идентификатором сайта и подтверждением согласия. Адрес страницы, поисковые запросы, источник перехода, нажатия кнопок и результаты тестов не передаются. В разделе приложений сообщение не отправляется.",
       "При подключении обрабатываются IP-адрес и сведения о браузере. Для различения посещений Pulse формирует псевдонимный идентификатор, который меняется ежедневно. В отчёте могут указываться тип устройства, язык и примерное местоположение, если оно доступно. Сводка охватывает последние 45 дней активности. Сервис статистики автоматически удаляет каждую запись о действиях на сайте через 30 дней после события. Анонимная сводная статистика хранится отдельно."],
      ["Согласие и его отзыв", "Браузер сохраняет ваш выбор и дату в локальном хранилище под ключом revimed_pulse_choice_v3. Выбор действует 180 дней. Данные сайта можно удалить в браузере. Для отзыва согласия откройте «Настройки конфиденциальности» и выберите «Не разрешать». Передача новых сведений прекратится. Отзыв не влияет на законность предыдущей обработки."],
      ["Тесты, запись на приём и внешние сервисы", "Тесты носят информационный характер и не заменяют консультацию. Храните сохранённые или распечатанные результаты в безопасном месте. Для записи позвоните в клинику. Не отправляйте медицинские документы через социальные сети.",
       "YouTube загружается в режиме повышенной конфиденциальности только после запуска видео. Google Maps загружается только при открытии карты. Эти сервисы и выбранные вами мессенджеры могут получать ваш IP-адрес и сведения о запрошенном содержимом, а также использовать собственные файлы cookie."],
      ["Ваши права", "В соответствии с Законом Республики Молдова № 195/2024 вы можете запросить доступ к своим данным, их исправление, удаление, ограничение обработки или перенос, а также в предусмотренных случаях возразить против обработки. Вы можете обратиться в клинику или подать жалобу в Национальный центр по защите персональных данных (CNPDCP)."]
    ]
  },
  ua: {
    lead: "Сайт і тести доступні й без згоди на збір статистики. Відповіді залишаються у вашому браузері та не передаються до клініки.",
    contact: "З питань захисту даних і видалення фотографій зверніться до клініки",
    links: ["Умови використання", "Часті запитання", "Контакти", "Подати скаргу до CNPDCP"],
    sections: [
      ["Відвідування сайту", "Для передавання сторінок і захисту сайту сервери отримують вашу IP-адресу, адресу запитаного ресурсу та технічні відомості про браузер. Обліковий запис не потрібен. Сайт не записує сеанси й не завантажує рекламні пікселі.",
       "Сайт розміщено на платформі DigitalOcean. Для виявлення автоматичних запитів Cloudflare може встановити захисний файл cookie __cf_bm, навіть якщо ви відмовилися від збору статистики. Строк його дії спливає через 30 хвилин бездіяльності. Cloudflare може обробляти технічні дані й в інших країнах, зокрема у США."],
      ["Які дані отримує Pulse", "Лише за вашою згодою під час завантаження сайту сервіс Pulse на wsod.cloud отримує повідомлення про відвідування з ідентифікатором сайту та підтвердженням згоди. Адресу сторінки, пошукові запити, джерело переходу, натискання кнопок і результати тестів не передаємо. У розділі застосунків повідомлення не надсилається.",
       "Під час з’єднання обробляються IP-адреса й відомості про браузер. Щоб розрізняти відвідування, Pulse формує псевдонімний ідентифікатор, який змінюється щодня. Звіт може містити тип пристрою, мову й приблизне місцеперебування, якщо ці дані доступні. Звіти охоплюють останні 45 днів активності. Сервіс статистики автоматично видаляє кожен запис про дії на сайті через 30 днів після події. Анонімна зведена статистика зберігається окремо."],
      ["Згода та її відкликання", "Браузер зберігає ваш вибір і дату в локальному сховищі за ключем revimed_pulse_choice_v3. Вибір діє 180 днів. Дані сайту можна видалити в браузері. Щоб відкликати згоду, відкрийте «Налаштування конфіденційності» й виберіть «Не дозволяти». Передавання нових відомостей припиниться. Відкликання не впливає на законність попередньої обробки."],
      ["Тести, запис на прийом і зовнішні сервіси", "Тести мають інформаційний характер і не замінюють консультацію. Зберігайте завантажені або роздруковані результати в безпечному місці. Для запису зателефонуйте до клініки. Не надсилайте медичні документи через соціальні мережі.",
       "YouTube завантажується в режимі підвищеної конфіденційності лише після запуску відео. Google Maps завантажується лише після відкриття карти. Ці сервіси й вибрані вами месенджери можуть отримувати вашу IP-адресу та відомості про запитаний вміст, а також використовувати власні файли cookie."],
      ["Ваші права", "Відповідно до Закону Республіки Молдова № 195/2024 ви можете подати запит на доступ до своїх даних, їх виправлення, видалення, обмеження обробки або перенесення та у передбачених випадках заперечити проти обробки. Ви можете звернутися до клініки або подати скаргу до Національного центру захисту персональних даних (CNPDCP)."]
    ]
  }
};

export function privacyMetadata(lang: Lang) {
  return {
    ...makeMetadata({
      lang, path: "/cookies", localized: true,
      title: privacyLabels[lang].policy, description: copy[lang].lead
    }),
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } }
  };
}

export default function PrivacyNotice({ lang }: { lang: Lang }) {
  const title = privacyLabels[lang].policy;
  const { lead, contact, sections, links } = copy[lang];
  const path = withLang("/cookies/", lang);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: t(lang).home, path: withLang("/", lang) }, { name: title, path }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebPage", name: title,
        url: absoluteUrl(path), description: lead, publisher: { "@id": siteUrl + "/#medical-clinic" }
      }} />
      <PageHeading>
        <div>
          <p className="crumb">{t(lang).home} / {title}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </PageHeading>
      <section className="rmSection legalSection" lang={lang === "ua" ? "uk" : lang}>
        <article className="rmShell legalCard" data-glass-card style={{ overflowWrap: "anywhere" }}>
          <p>{contact} <a href="tel:+37322605060">022 60 50 60</a>.</p>
          <p>S.R.L. „REVIMED PLUS” · IDNO 1011600011964 · bd. Mircea cel Bătrân 13/2, Chișinău, Republica Moldova</p>
          <PrivacySettings lang={lang} />
          {sections.map(([heading, ...paragraphs]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <p>
            <a href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/" rel="noreferrer">Cloudflare · __cf_bm ↗</a>
            {" · "}
            <a href="https://www.cloudflare.com/privacypolicy/" rel="noreferrer">Cloudflare · {privacyLabels[lang].policy} ↗</a>
          </p>
          <p><a href="https://datepersonale.md/about/plingeri-si-petitii/" rel="noreferrer">{links[3]} ↗</a></p>
          <div className="rm-quick-links-bar">
            {["/termeni-si-conditii/", "/intrebari/", "/contact/"].map((url, i) =>
              <Link key={url} href={withLang(url, lang)} className="btn btn-outline-primary btn-sm">{links[i]}</Link>
            )}
          </div>
        </article>
      </section>
    </>
  );
}
