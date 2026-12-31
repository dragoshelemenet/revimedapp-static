import PageHeading from "@/components/PageHeading";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, makeMetadata, siteUrl } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";

const LANGS: Lang[] = ["en", "ru", "ua"];

export function generateStaticParams() {
 return LANGS.map((lang) => ({ lang }));
}

const COPY: Record<string, { crumb: string; h1: string; lead: string; pill: string; summary: string; h2: string; p1: string; closing: string; title: string; desc: string }> = {
 en: {
  title: "About the Revimed PLUS+ Digital Platform",
  desc: "How revimed.site was built as a fast 4-language medical information platform for patients in Chișinău.",
  crumb: "Home / About the Platform",
  h1: "About the Revimed PLUS+ Digital Platform",
  lead: "How we structured the clinic website so patients in Chișinău and abroad can find specialties, diagnostics, and appointments in four languages.",
  pill: "Multilingual medical platform",
  summary: "revimed.site runs on a static Next.js architecture giving patients fast mobile access to neurology, neurosurgery, physiotherapy, and EEG/REG diagnostic information.",
  h2: "What was built on revimed.site",
  p1: "When a patient searches for a neurologist, EEG exam, or post-stroke rehabilitation in Chișinău, slow pages get in the way. The site was rebuilt with WSOD.PROD for instant mobile loading, clean 4-language structure (RO, RU, EN, UA), MedicalClinic structured data, and clear legal transparency for S.R.L. REVIMED PLUS (IDNO 1011600011964).",
  closing: "Web development, technical architecture, and SEO optimization for revimed.site are built with"
 },
 ru: {
  title: "О цифровой платформе Revimed PLUS+",
  desc: "Как устроен четырёхъязычный медицинский сайт revimed.site для пациентов клиники в Кишинёве.",
  crumb: "Главная / О платформе",
  h1: "О цифровой платформе Revimed PLUS+",
  lead: "Как организован сайт клиники в Кишинёве, чтобы пациенты быстро находили специалистов, обследования и запись на четырёх языках.",
  pill: "Многоязычная медицинская платформа",
  summary: "Сайт revimed.site работает на быстрой статической архитектуре Next.js и помогает пациентам из Кишинёва и диаспоры находить информацию о неврологии, нейрохирургии, физиотерапии и обследованиях ЭЭГ и РЭГ.",
  h2: "Что реализовано на revimed.site",
  p1: "Платформа переработана совместно со студией WSOD.PROD для мгновенной загрузки на телефоне, чистой структуры на 4 языках (RO, RU, EN, UA), структурированных данных MedicalClinic и прозрачной юридической информации S.R.L. REVIMED PLUS (IDNO 1011600011964).",
  closing: "Веб-разработка, техническая архитектура и SEO-оптимизация revimed.site выполняются совместно с"
 },
 ua: {
  title: "Про цифрову платформу Revimed PLUS+",
  desc: "Як побудовано чотиримовну медичну платформу revimed.site для пацієнтів клініки в Кишиневі.",
  crumb: "Головна / Про платформу",
  h1: "Про цифрову платформу Revimed PLUS+",
  lead: "Як організовано сайт клініки в Кишиневі, щоб пацієнти швидко знаходили напрями, обстеження та запис чотирма мовами.",
  pill: "Багатомовна медична платформа",
  summary: "Сайт revimed.site працює на швидкій статичній архітектурі Next.js і допомагає пацієнтам знаходити інформацію про неврологію, нейрохірургію, фізіотерапію та діагностику ЕЕГ і РЕГ.",
  h2: "Що реалізовано на revimed.site",
  p1: "Платформу розроблено спільно зі студією WSOD.PROD для миттєвого завантаження на мобільних пристроях, зрозумілої структури 4 мовами (RO, RU, EN, UA), структурованих даних MedicalClinic та юридичної прозорості S.R.L. REVIMED PLUS (IDNO 1011600011964).",
  closing: "Веб-розробка, технічна архітектура та SEO-оптимізація revimed.site виконуються спільно з"
 }
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
 const { lang } = await params;
 const l: Lang = (LANGS.includes(lang as Lang) ? lang : "en") as Lang;
 const c = COPY[l];
 return makeMetadata({ lang: l, path: "/despre-platforma", localized: true, title: c.title, description: c.desc });
}

export default async function LocalizedAboutPlatformPage({ params }: { params: Promise<{ lang: string }> }) {
 const { lang } = await params;
 const l: Lang = (LANGS.includes(lang as Lang) ? lang : "en") as Lang;
 const c = COPY[l];
 return (
  <>
   <JsonLd
    data={breadcrumbJsonLd([
     { name: "Revimed PLUS+", path: `/${l}/` },
     { name: c.h1, path: `/${l}/despre-platforma/` }
    ])}
   />
   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "WebPage",
     name: c.h1,
     url: absoluteUrl(`/${l}/despre-platforma/`),
     publisher: { "@id": `${siteUrl}/#medical-clinic` }
    }}
   />
   <PageHeading>
    <div>
     <p className="crumb">{c.crumb}</p>
     <h1>{c.h1}</h1>
     <p className="lead">{c.lead}</p>
    </div>
   </PageHeading>
   <section className="rmSection legalSection">
    <article className="rmShell legalCard" data-glass-card>
     <aside className="rm-citable-summary" style={{ marginBottom: 20 }}>
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{c.pill}</span>
       <span className="rm-citable-date">S.R.L. REVIMED PLUS · IDNO 1011600011964</span>
      </div>
      <p style={{ margin: 0 }}>{c.summary}</p>
     </aside>
     <h2>{c.h2}</h2>
     <p>{c.p1}</p>
     <p style={{ marginTop: 24 }}>
      {c.closing}{" "}
      <a href="https://wsod.cloud/" style={{ fontWeight: 700, textDecoration: "underline" }}>wsod.cloud</a>.
     </p>
    </article>
   </section>
  </>
 );
}
