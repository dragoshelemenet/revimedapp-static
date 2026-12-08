import { ContentSection, ReadingCard } from "@/components/ContentLayout";
import { getPrices, getContact, getGallery, getContentBlock } from "@/lib/publicContent";
import {
 JsonLd,
 aboutPageJsonLd,
 absoluteUrl,
 breadcrumbJsonLd,
 collectionPageJsonLd,
 contactPageJsonLd,
 galleryPageJsonLd,
 offerCatalogJsonLd
} from "@/lib/seo";
import InfoPopover from "@/components/InfoPopover";
import SmartCatalogGrid from "@/components/SmartCatalogGrid";
import BlogInteractiveCatalog, { type BlogCatalogItem } from "@/components/BlogInteractiveCatalog";
import DoctorMotionCard from "@/components/DoctorMotionCard";
import GalleryLightbox from "@/components/GalleryLightbox";
import VideoGalleryDropdown from "@/components/VideoGalleryDropdown";
import ContactPhotoLightbox from "@/components/ContactPhotoLightbox";
import ContactActionsBar from "@/components/ContactActionsBar";

import PageHeading from "@/components/PageHeading";
import Link from "next/link";
import { youtubeVideos } from "@/lib/videos";
import { site } from "@/lib/site";
import { getStaticPublishedPosts, getStaticPostBySlug } from "@/lib/staticBlogPosts";
import { translateGalleryTitle } from "@/lib/galleryTranslate";
import { t, withLang, type Lang } from "@/lib/i18n";
import CurrencyConverter from "@/components/CurrencyConverter";
import PricesInteractiveSection from "@/components/PricesInteractiveSection";
import ReviewCarousel from "@/components/ReviewCarousel";
import IconVisual from "@/components/IconVisual";
import HomeCTA from "@/components/HomeCTA";
import { getLocalizedServices } from "@/lib/servicesLocalized";
import HomeStats from "@/components/HomeStats";
import SymptomDiagnosticFinder from "@/components/SymptomDiagnosticFinder";
import { getRelatedBlogPostsForPost, getRelatedClinicalPagesForPost } from "@/lib/topicClusterLinks";

function renderBlogContent(content: string) {
  const lines = String(content || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    const isNumberTitle = /^\d+\.\s+/.test(line);
    const isDisclaimer = /informativ|informational|информационный|інформаційний|nu înlocuiește|does not replace|не заменяет|не замінює/i.test(line);
    const isAppointment = /programare|appointments|запись|запис|sunați|call|звоните|телефонуйте/i.test(line);
    const isPhone = /^(\+?\d[\d\s()–-]{5,})$/.test(line);

    if (isNumberTitle) {
      return <h2 key={idx}>{line}</h2>;
    }

    if (isPhone) {
      return <p key={idx}>{line}</p>;
    }

    if (isAppointment) {
      return <p key={idx}>{line}</p>;
    }

    if (isDisclaimer) {
      return <p key={idx}>{line}</p>;
    }

    return <p key={idx}>{line}</p>;
  });
}

function toWebpSrc(src: string | undefined): string {
  if (!src) return "";
  if (src.startsWith("/images/") && /\.(jpg|jpeg|png)$/i.test(src)) {
    return src.replace(/\.(jpg|jpeg|png)$/i, ".webp");
  }
  return src;
}

const trustCopy: Record<
  Lang,
  {
    title: string;
    popoverTitle: string;
    lead: string;
    p1: string;
    p2: string;
    cards: [string, string][];
  }
> = {
  ro: {
    title: "Experiență medicală, tratament individual și acordul pacientului",
    popoverTitle: "Abordarea Revimed PLUS+",
    lead: "Dr. Igor Revenco are peste 35 de ani de experiență, iar clinica Revimed PLUS+ activează de peste 20 de ani în Chișinău.",
    p1: "La Revimed PLUS+, tratamentul se alege individual pentru fiecare pacient. Medicul discută simptomele, istoricul, preferințele, reacțiile anterioare la tratament și posibilitățile reale ale fiecărui caz.",
    p2: "Dacă situația permite, pacientul poate opta pentru o abordare mai tradițională sau pentru metode mai blânde, cu direcție mai naturistă. Totul trebuie să fie sigur, explicat clar și făcut cu acordul pacientului.",
    cards: [
      ["35+ ani", "experiență medicală Dr. Igor Revenco"],
      ["20+ ani", "experiență clinică Revimed PLUS+"],
      ["Individual", "tratamentul se alege pentru fiecare pacient"],
      ["Cu acord", "pacientul înțelege și acceptă planul"]
    ]
  },
  en: {
    title: "Medical experience, individualized care, and informed consent",
    popoverTitle: "The Revimed PLUS+ Approach",
    lead: "Dr. Igor Revenco brings over 35 years of clinical experience, and Revimed PLUS+ has served patients in Chișinău for over 20 years.",
    p1: "At Revimed PLUS+, every treatment plan is tailored individually. The physician reviews symptoms, medical history, preferences, prior treatment responses, and realistic options for each case.",
    p2: "When clinically safe and appropriate, patients may choose between conventional therapy or gentler, integrative methods. Every step is explained clearly and performed with the patient’s consent.",
    cards: [
      ["35+ yrs", "medical experience — Dr. Igor Revenco"],
      ["20+ yrs", "clinical activity — Revimed PLUS+"],
      ["Tailored", "individual plan for every patient"],
      ["Consent", "clear explanation & patient agreement"]
    ]
  },
  ru: {
    title: "Медицинский опыт, индивидуальное лечение и согласие пациента",
    popoverTitle: "Подход Revimed PLUS+",
    lead: "Д-р Игорь Ревенко имеет более 35 лет медицинского опыта, а клиника Revimed PLUS+ работает в Кишинёве более 20 лет.",
    p1: "В Revimed PLUS+ лечение подбирается индивидуально для каждого пациента с учётом симптомов, истории болезни, предпочтений и реакций на предыдущую терапию.",
    p2: "Если позволяет состояние, пациент может выбрать традиционный подход или более мягкие, щадящие методы. Всё объясняется понятно и проводится с согласия пациента.",
    cards: [
      ["35+ лет", "медицинский опыт д-ра Игоря Ревенко"],
      ["20+ лет", "клиническая практика Revimed PLUS+"],
      ["Индивидуально", "план подбирается для каждого пациента"],
      ["С согласия", "пациент понимает и принимает план"]
    ]
  },
  ua: {
    title: "Медичний досвід, індивідуальне лікування та згода пацієнта",
    popoverTitle: "Підхід Revimed PLUS+",
    lead: "Д-р Ігор Ревенко має понад 35 років медичного досвіду, а клініка Revimed PLUS+ працює в Кишиневі понад 20 років.",
    p1: "У Revimed PLUS+ лікування підбирається індивідуально для кожного пацієнта з урахуванням симптомів, історії хвороби, уподобань та попередніх реакцій.",
    p2: "Якщо стан дозволяє, пацієнт може обрати традиційний підхід або м’якші методи. Усе пояснюється зрозуміло й виконується за згодою пацієнта.",
    cards: [
      ["35+ років", "медичний досвід д-ра Ігоря Ревенка"],
      ["20+ років", "клінічна практика Revimed PLUS+"],
      ["Індивідуально", "план підбирається для кожного пацієнта"],
      ["За згодою", "пацієнт розуміє та приймає план"]
    ]
  }
};

const homeEquipmentCopy: Record<Lang, { heading: string; e1: string; e2: string; e3: string }> = {
  ro: { heading: "Utilaje Revimed PLUS+", e1: "Terapie prin electrosomn", e2: "Proceduri transcraniene", e3: "Neurostimulare funcțională" },
  en: { heading: "Revimed PLUS+ Equipment", e1: "Electrosleep therapy", e2: "Transcranial procedures", e3: "Functional neurostimulation" },
  ru: { heading: "Оборудование Revimed PLUS+", e1: "Терапия электросном", e2: "Транскраниальные процедуры", e3: "Функциональная нейростимуляция" },
  ua: { heading: "Обладнання Revimed PLUS+", e1: "Терапія електросном", e2: "Транскраніальні процедури", e3: "Функціональна нейростимуляція" }
};

function HomeTrustSection({ lang = "ro" }: { lang?: Lang }) {
 const copy = trustCopy[lang] || trustCopy.ro;
 return (
  <section className="rmSection revimedHomeTrust">
   <div className="rmShell">
    <div className="revimedTrustGrid">
     <div className="revimedTrustText">
      <span className="revimedTrustBadge">Revimed PLUS+</span>
      <div className="rm-title-with-info">
       <h2>{copy.title}</h2>
       <InfoPopover title={copy.popoverTitle} ariaLabel={copy.popoverTitle}>
        <p>{copy.p1}</p>
        <p>{copy.p2}</p>
       </InfoPopover>
      </div>
      <p>{copy.lead}</p>
     </div>
     <div className="revimedTrustCards">
      {copy.cards.map(([val, desc]) => (
       <div key={val} data-glass-card><strong>{val}</strong><span>{desc}</span></div>
      ))}
     </div>
    </div>
   </div>
  </section>
 );
}

const homeFaqCopy: Record<Lang, { heading: string; items: { q: string; a: string }[] }> = {
 ro: {
  heading: "Întrebări frecvente despre consultații în Ciocana, Chișinău",
  items: [
   {
    q: "Cum mă programez la neurolog sau neurochirurg la Revimed PLUS+?",
    a: "Programările se fac telefonic fără bilet de trimitere la 022 60 50 60 sau +373 79 422 908, de luni până vineri între 09:00 și 15:00. Clinica se află în Chișinău, sectorul Ciocana, Str. Mircea cel Bătrân 13/2."
   },
   {
    q: "Cine efectuează consultațiile neurologice și neurochirurgicale?",
    a: "Consultațiile sunt conduse de Dr. Igor Revenco: medic neurolog, neurochirurg și neuropediatru de categorie superioară, doctor în neurochirurgie (USMF) și membru EANS, cu peste 35 de ani de experiență."
   },
   {
    q: "Cât costă consultația și fizioterapia la centrul medical din Ciocana?",
    a: "Consultația primară la neurolog, neurochirurg sau neuropediatru costă 500 MDL (control repetat: 400 MDL). Ședințele pe cele 25 aparate de fizioterapie costă 100 MDL / 30 min (curs 5 ședințe: 500 MDL), masajul terapeutic 200 MDL / 60 min și kinetoterapia 250 MDL."
   },
   {
    q: "Se fac proceduri de fizioterapie, EEG și recuperare medicală în aceeași clinică?",
    a: "Da. Clinica dispune de 25 de aparate medicale de fizioterapie, neurostimulare și diagnostic funcțional pe loc (EEG 19 canale 1600 MDL, Cartografiere 3D 600 MDL, RHEOTEST 500 MDL, EHO-EG 250 MDL, AMP 1000 MDL, Electrosomn, Transair, Bi-LENAR, Amplipuls SMT, Electroforeză, MDM, Solux)."
   },
   {
    q: "Am nevoie de bilet de trimitere și cum ajung pe Str. Mircea cel Bătrân 13/2?",
    a: "Nu este necesar bilet de trimitere CNAM. Ajungeți direct pe bd. Mircea cel Bătrân 13/2 cu troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191 din Ciocana, Rîșcani, Poșta Veche și suburbiile apropiate."
   },
   {
    q: "Oferiți consultații și pentru copii (neuropediatrie)?",
    a: "Da, oferim consultații de neurologie pediatrică pentru copii și adolescenți, inclusiv EEG neinvaziv pentru copii, cu abordare blândă și individualizată."
   }
  ]
 },
 en: {
  heading: "Frequently Asked Questions — Neurology & Rehab in Chișinău",
  items: [
   {
    q: "How do I book a neurology or neurosurgery consultation at Revimed PLUS+?",
    a: "Call 022 60 50 60 or +373 79 422 908 Monday–Friday, 09:00–15:00. The clinic is located at Str. Mircea cel Bătrân 13/2, Ciocana, Chișinău."
   },
   {
    q: "Who leads the consultations?",
    a: "Dr. Igor Revenco — Senior Neurologist, Neurosurgeon, and Pediatric Neurologist (PhD in Neurosurgery, EANS member) with 35+ years of clinical experience."
   },
   {
    q: "Are physiotherapy and functional diagnostics available on-site?",
    a: "Yes. Revimed PLUS+ is equipped with 25 medical devices including Electrosleep, Transair TES, Bi-LENAR, Amplipuls SMT, Electrophoresis, MDM, Sollux, RHEOTEST, and AMP."
   },
   {
    q: "Do you see pediatric neurology patients?",
    a: "Yes, we provide pediatric neurology consultations for children and adolescents with individualized care."
   }
  ]
 },
 ru: {
  heading: "Частые вопросы о приёме невролога и физиотерапии на Чеканах",
  items: [
   {
    q: "Как записаться к неврологу или нейрохирургу в Revimed PLUS+?",
    a: "Запись без направления по телефонам 022 60 50 60 или +373 79 422 908 с понедельника по пятницу, 09:00 - 15:00. Адрес: Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2."
   },
   {
    q: "Кто проводит консультации в клинике?",
    a: "Приём ведёт д-р Игорь Ревенко: невролог, нейрохирург и детский невролог высшей категории, доктор нейрохирургии (USMF), член EANS, с опытом более 35 лет."
   },
   {
    q: "Сколько стоят приём врача и физиотерапия в медцентре на Чеканах?",
    a: "Первичный приём невролога, нейрохирурга или детского невролога стоит 500 MDL (повторный: 400 MDL). Сеансы на 25 физиотерапевтических аппаратах стоят 100 MDL / 30 мин (курс 5 сеансов: 500 MDL), лечебный массаж 200 MDL / 60 мин, кинезиотерапия 250 MDL."
   },
   {
    q: "Доступны ли физиотерапия, ЭЭГ и диагностика в одном здании?",
    a: "Да. В клинике проводятся ЭЭГ 19 каналов (1600 MDL), 3D-картирование мозга (600 MDL), РЭГ RHEOTEST (500 MDL), ЭХО-ЭГ (250 MDL), АМП (1000 MDL) и работают 25 аппаратов: Электросон, Трансаир ТЭС, Би-ЛЕНАР, Амплипульс СМТ, Электрофорез, МДМ, Соллюкс."
   },
   {
    q: "Нужно ли направление и как доехать на ул. Мирча чел Бэтрын 13/2?",
    a: "Направление семейного врача не требуется. Удобный транспорт по бул. Мирча чел Бэтрын: троллейбусы 12, 13, 23, 24, 26, автобусы 5 и 23, маршрутки 113 и 191 с Чекан, Рышкановки, Старой Почты и пригородов."
   },
   {
    q: "Принимаете ли вы детей (детский невролог)?",
    a: "Да, проводится приём по детской неврологии и детская ЭЭГ с бережным и индивидуальным подходом."
   }
  ]
 },
 ua: {
  heading: "Часті запитання про прийом невролога та фізіотерапію у Кишиневі",
  items: [
   {
    q: "Як записатися до невролога або нейрохірурга в Revimed PLUS+?",
    a: "Запис за телефонами 022 60 50 60 або +373 79 422 908, Пн–Пт 09:00–15:00. Адреса: Кишинів, Чекани, вул. Мірча чел Бетрин 13/2."
   },
   {
    q: "Хто проводить консультації?",
    a: "Д-р Ігор Ревенко — невролог, нейрохірург і дитячий невролог вищої категорії, член EANS, досвід понад 35 років."
   },
   {
    q: "Чи доступні фізіотерапія та діагностика в клініці?",
    a: "Так, у клініці працюють 25 медичних апаратів: Електросон, Трансаір, Бі-ЛЕНАР, Ампліпульс СМТ, Електрофорез, МДМ, Соллюкс, RHEOTEST та АМП."
   },
   {
    q: "Чи приймаєте дітей (дитячий невролог)?",
    a: "Так, надаються консультації з дитячої неврології з індивідуальним підходом."
   }
  ]
 }
};

export function HomeTemplate({ lang }: { lang: Lang }) {
 const text = t(lang);
 const coreServices = getLocalizedServices(lang);
 const homeFaq = homeFaqCopy[lang] || homeFaqCopy.ro;
 const servicesHeading =
  lang === "en"
   ? "Core Medical Services in Chișinău"
   : lang === "ru"
     ? "Основные медицинские услуги в Кишинёве"
     : lang === "ua"
       ? "Основні медичні послуги в Кишиневі"
       : "Servicii medicale principale în Chișinău";

 return (
  <>
   <JsonLd data={{
     "@context": "https://schema.org",
     "@type": "WebPage",
     "@id": `${site.url}${withLang("/", lang)}#webpage`,
     url: `${site.url}${withLang("/", lang)}`,
     name: text.heroTitle,
     description: text.heroSubtitle,
     isPartOf: { "@id": `${site.url}/#website` },
     about: { "@id": `${site.url}/#medical-clinic` },
          speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".rm-citable-summary"] },
     creator: {
      "@type": "Organization",
      "@id": "https://wsod.cloud/#organization",
      name: "wsod.cloud",
      url: "https://wsod.cloud/",
      description: "Web Architecture, UI/UX Design, Full-Stack Development, Technical SEO & Generative Engine Optimization (GEO)"
     },
     sdPublisher: {
      "@id": "https://wsod.cloud/#organization"
     }
    }} />
    <link rel="preload" as="image" href="/images/medical-bg.webp" fetchPriority="high" />
   <section className="homeHero">
    <div className="heroOverlay">
     <div className="rmShell heroCenter">
      <h1>{text.heroTitle}</h1>
      <p>{text.heroSubtitle}</p>
      <div className="rm-hero-actions">
       <Link href={withLang("/servicii", lang)} className="blueBtn">{text.servicesButton}</Link>
       <Link href={withLang("/contact", lang)} className="rm-hero-secondary-btn">{text.contact}</Link>
      </div>
     </div>
    </div>
   </section>

   <HomeStats lang={lang} />

   <section className="rmSection" style={{ paddingTop: 0, paddingBottom: 16 }}>
    <div className="rmShell">
     <aside className="rm-citable-summary" data-geo-citable>
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">
        {lang === "en"
         ? "Revimed PLUS+ Medical Center · Chișinău (Ciocana)"
         : lang === "ru"
           ? "Медицинский центр Revimed PLUS+ · Кишинёв (Чеканы)"
           : lang === "ua"
             ? "Медичний центр Revimed PLUS+ · Кишинів (Чокана)"
             : "Centrul Medical Revimed PLUS+ · Chișinău (Ciocana)"}
       </span>
       <span className="rm-citable-date">Dr. Igor Revenco · 35+ Years · 25 Devices · 96 Services</span>
      </div>
      <p style={{ margin: 0 }}>
       {lang === "en"
        ? "Revimed PLUS+ Medical Center (Str. Mircea cel Bătrân 13/2, Ciocana, Chișinău, Moldova) specializes in adult and pediatric neurology, neurosurgery, functional neurodiagnostics (19-channel EEG 1600 MDL, 3D Brain Mapping 600 MDL, REG RHEOTEST 500 MDL, EHO-EG 250 MDL, AMP 117 analyzer 1000 MDL), and apparatus physiotherapy (25 medical devices, 100 MDL / 30 min). Led by Dr. Igor Revenco (PhD in Neurosurgery USMF, EANS member, 35+ years experience). Primary consultation: 500 MDL (follow-up: 400 MDL). Hours: Mon - Fri 09:00 - 15:00. Appointments: 022 60 50 60."
        : lang === "ru"
          ? "Медицинский центр Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2): профильная клиника неврологии для взрослых и детей, нейрохирургии, функциональной диагностики (ЭЭГ 19 каналов 1600 MDL, 3D-картирование мозга 600 MDL, РЭГ RHEOTEST 500 MDL, ЭХО-ЭГ 250 MDL, анализатор АМП 1000 MDL) и аппаратной физиотерапии (25 медицинских аппаратов, 100 MDL / 30 мин). Руководитель: д-р Игорь Ревенко (доктор нейрохирургии USMF, член EANS, 35+ лет стажа). Первичная консультация: 500 MDL (повторная: 400 MDL). График: Пн - Пт 09:00 - 15:00. Запись: 022 60 50 60."
          : lang === "ua"
            ? "Медичний центр Revimed PLUS+ (Кишинів, Чокана, вул. Мірча чел Бетрин 13/2): профільна клініка неврології для дорослих і дітей, нейрохірургії, функціональної діагностики (ЕЕГ 19 каналів 1600 MDL, 3D-картування мозку 600 MDL, РЕГ RHEOTEST 500 MDL, ЕХО-ЕГ 250 MDL, аналізатор АМП 1000 MDL) та апаратної фізіотерапії (25 апаратів, 100 MDL / 30 хв). Керівник: д-р Ігор Ревенко (доктор нейрохірургії USMF, член EANS, 35+ років стажу). Первинна консультація: 500 MDL (повторна: 400 MDL). Графік: Пн - Пт 09:00 - 15:00. Запис: 022 60 50 60."
            : "Centrul Medical Revimed PLUS+ (Chișinău, sectorul Ciocana, Str. Mircea cel Bătrân 13/2) este o clinică specializată în neurologie adulți și copii (neuropediatrie), neurochirurgie, diagnostic funcțional (EEG 19 canale 1600 MDL, Cartografiere 3D 600 MDL, REG RHEOTEST 500 MDL, EHO-EG 250 MDL, analizator AMP 1000 MDL) și fizioterapie cu aparataj (25 de aparate medicale, 100 MDL / 30 min). Condus de Dr. Igor Revenco (doctor în neurochirurgie USMF, membru EANS, 35+ ani experiență). Consultație primară: 500 MDL (repetată: 400 MDL). Program: Luni - Vineri 09:00 - 15:00. Programări: 022 60 50 60."}
      </p>
     </aside>
    </div>
   </section>

   <SymptomDiagnosticFinder lang={lang} />

   <section className="rmSection rm-home-services-section">
    <div className="rmShell">
     <h2 className="centerTitle">{servicesHeading}</h2>
     <div className="rm-home-services-grid">
       {coreServices.map((srv, idx) => (
        <Link
         key={srv.slug}
         href={withLang(`/servicii/${srv.slug}/`, lang)}
         className="rm-home-service-card rm-home-service-visual-card"
         data-glass-card
        >
         {srv.image && (
          <div className="rm-home-service-thumb">
           <img
            src={srv.image}
            alt={`${srv.title} — Revimed PLUS+`}
            width={640}
            height={420}
            loading={idx === 0 ? "eager" : "lazy"}
            fetchPriority={idx === 0 ? "high" : "auto"}
            decoding="async"
           />
           {srv.priceBadge && <span className="rm-home-service-price-pill">{srv.priceBadge}</span>}
          </div>
         )}
         <span className="rm-home-service-badge">{srv.category}</span>
         <h3>{srv.title}</h3>
         <p>{srv.short}</p>
         {srv.highlights && srv.highlights.length > 0 && (
          <div className="rm-service-highlights-row">
           {srv.highlights.map((h) => (
            <span key={h} className="rm-service-highlight-chip">{h}</span>
           ))}
          </div>
         )}
         <span className="rm-home-service-cta">{text.readMore} →</span>
        </Link>
       ))}
      </div>
    </div>
   </section>

   <section className="rmSection aboutBlock">
    <div className="rmShell aboutGrid rm-about-motion-grid">
     <DoctorMotionCard lang={lang} />
     <div className="rm-about-copy-card" data-glass-card>
      <h2>{text.aboutTitle}</h2>
      <p>{text.aboutText1}</p>
      <p>{text.aboutText2}</p>
      <Link className="softBtn" href={withLang("/despre-noi", lang)}>{text.readMore}</Link>
     </div>
    </div>
   </section>

   <section className="rmSection homeEquipmentBlock">
    <div className="rmShell">
     <h2 className="centerTitle">{(homeEquipmentCopy[lang] || homeEquipmentCopy.ro).heading}</h2>
     <div className="homeEquipmentGrid">
      <Link href={withLang("/utilaj/electrosomn-3", lang)} className="homeEquipmentCard" data-glass-card>
       <img src="/images/equipment/electrosomn-3.webp" alt="Electrosomn" width={640} height={420} loading="lazy" decoding="async" />
       <div><span>Electrosomn</span><h3>{(homeEquipmentCopy[lang] || homeEquipmentCopy.ro).e1}</h3></div>
      </Link>
      <Link href={withLang("/utilaj/transair-01p-transair-05", lang)} className="homeEquipmentCard" data-glass-card>
       <img src="/images/equipment/transair.webp" alt="Transair" width={640} height={420} loading="lazy" decoding="async" />
       <div><span>Transair</span><h3>{(homeEquipmentCopy[lang] || homeEquipmentCopy.ro).e2}</h3></div>
      </Link>
      <Link href={withLang("/utilaj/bi-lenar", lang)} className="homeEquipmentCard" data-glass-card>
       <img src="/images/equipment/bi-lenar.webp" alt="Bi-LENAR" width={640} height={420} loading="lazy" decoding="async" />
       <div><span>Bi-LENAR</span><h3>{(homeEquipmentCopy[lang] || homeEquipmentCopy.ro).e3}</h3></div>
      </Link>
     </div>
    </div>
   </section>

   <HomeCTA lang={lang} />

   <HomeTrustSection lang={lang} />

   {(lang === "ro" || lang === "ru") && (
    <section className="rmSection rm-seo-bento-section">
     <div className="rmShell">
      <div className="rm-seo-bento-shell" data-glass-card>
       <div className="rm-seo-bento-head">
        <h2>
         {lang === "ru"
          ? "Все направления, диагностика и процедуры в Кишинёве (Чеканы)"
          : "Specialități, Diagnostic Funcțional & Tratamente în Chișinău"}
        </h2>
        <p>
         {lang === "ru"
          ? "Выберите нужную консультацию, обследование или процедуру физиотерапии с актуальными ценами 2026 года:"
          : "Accesează direct consultația, investigația sau procedura dorită, cu prețuri oficiale 2026 în MDL:"}
        </p>
       </div>
       <div className="rm-seo-bento-grid">
        {(lang === "ru"
         ? [
           {
             "heading": "Медцентр на Чеканах · ул. Мирча чел Бэтрын 13/2",
             "links": [
               { "href": "/ru/meditsinskiy-tsentr-chekany-kishinev/", "label": "Медцентр Чеканы (без направления)" },
               { "href": "/ru/nevrolog-chekany-kishinev/", "label": "Невролог Чеканы (500 MDL)" },
               { "href": "/ru/detskiy-nevrolog-chekany-kishinev/", "label": "Детский невролог Чеканы (500 MDL)" },
               { "href": "/ru/uzi-ekg-diagnostika-chekany-kishinev/", "label": "УЗИ (250 MDL) и ЭКГ (200 MDL) Чеканы" },
               { "href": "/ru/eeg-diagnostika-mozga-chekany-kishinev/", "label": "ЭЭГ, 3D и РЭГ мозга Чеканы" },
               { "href": "/ru/neyrohirurg-gryzha-boli-spine-chekany-kishinev/", "label": "Нейрохирург и грыжа диска Чеканы" },
               { "href": "/ru/ekspress-diagnostika-amp-chekany-kishinev/", "label": "Скрининг АМП 117 без иглы (1000 MDL)" },
               { "href": "/ru/fizioterapiya-chekany-kishinev/", "label": "Физиотерапия Чеканы (от 100 MDL)" },
               { "href": "/ru/lechebnyy-massazh-lfk-chekany-kishinev/", "label": "Массаж, ЛФК и соляная пещера" },
               { "href": "/ru/migren-golovokruzhenie-bessonnitsa-chekany-kishinev/", "label": "Мигрень, головокружение, сон Чеканы" },
               { "href": "/ru/nevrolog-fizioterapiya-ryshkanovka-staraya-pochta-kishinev/", "label": "Рышкановка, Старая Почта, Бубуечь" },
               { "href": "/ru/zapis-tseny-medtsentr-chekany-kishinev/", "label": "Запись без направления и цены" }
             ]
           },
           {
             "heading": "Частые вопросы пациентов и гиды Чеканы",
             "links": [
               { "href": "/ru/skolko-stoit-konsultatsiya-nevrologa-kishinev/", "label": "Сколько стоит приём невролога (500 MDL)" },
               { "href": "/ru/zapis-k-nevrologu-bez-napravleniya-kishinev/", "label": "Запись к неврологу без направления" },
               { "href": "/ru/nevrolog-ili-neyrohirurg-kogo-vybrat-kishinev/", "label": "Невролог или нейрохирург: кого выбрать" },
               { "href": "/ru/kogda-idti-k-nevrologu-simptomy-kishinev/", "label": "Когда идти к неврологу (12 симптомов)" },
               { "href": "/ru/chto-vzyat-na-priem-nevrologa-kishinev/", "label": "Что взять на приём к неврологу" },
               { "href": "/ru/gryzha-diska-operatsiya-ili-fizioterapiya-kishinev/", "label": "Грыжа диска: операция или физиотерапия" },
               { "href": "/ru/neyrohirurg-chekany-kishinev/", "label": "Нейрохирург на Чеканах (500 MDL)" },
               { "href": "/ru/eeg-chekany-kishinev/", "label": "ЭЭГ 19 каналов на Чеканах (1600 MDL)" },
               { "href": "/ru/meditsinskaya-reabilitatsiya-chekany-kishinev/", "label": "Медицинская реабилитация и ЛФК Чеканы" },
               { "href": "/ru/boli-v-spine-chekany-kishinev/", "label": "Боли в спине и ишиас на Чеканах" },
               { "href": "/ru/golovnaya-bol-golovokruzhenie-chekany-kishinev/", "label": "Головная боль и вертиго Чеканы" },
               { "href": "/ru/nevrologicheskaya-diagnostika-chekany-kishinev/", "label": "Неврологическая диагностика Чеканы" }
             ]
           },
           {
             "heading": "Консультации и диагностика",
             "links": [
               {
                 "href": "/ru/nevrolog-kishinev/",
                 "label": "Невролог Кишинёв (500 MDL)"
               },
               {
                 "href": "/ru/neyrohirurg-kishinev/",
                 "label": "Нейрохирург Кишинёв (500 MDL)"
               },
               {
                 "href": "/ru/detskiy-nevrolog-kishinev/",
                 "label": "Детский невролог (500 MDL)"
               },
               {
                 "href": "/ru/igloukalyvanie-kishinev/",
                 "label": "Иглоукалывание и рефлексолог (500 MDL)"
               },
               {
                 "href": "/ru/fitoterapevt-kishinev/",
                 "label": "Врач-фитотерапевт (500 MDL)"
               },
               {
                 "href": "/ru/nevrolog-chekany-kishinev/",
                 "label": "Невролог Чеканы (клиника)"
               },
               {
                 "href": "/ru/eeg-kishinev/",
                 "label": "ЭЭГ Кишинёв (1600 MDL)"
               },
               {
                 "href": "/ru/kartirovanie-mozga-kishinev/",
                 "label": "Картирование мозга 3D (600 MDL)"
               },
               {
                 "href": "/ru/diagnostika-amp-kishinev/",
                 "label": "Диагностика АМП 117 (1000 MDL)"
               },
               {
                 "href": "/ru/reoentsefalografiya-kishinev/",
                 "label": "РЭГ сосудов мозга (500 MDL)"
               },
               {
                 "href": "/ru/elektrospondilografiya-kishinev/",
                 "label": "Электроспондилография (500 MDL)"
               },
               {
                 "href": "/ru/ehoentsefalografiya-eho-eg-kishinev/",
                 "label": "Эхоэнцефалография Эхо-ЭГ (250 MDL)"
               }
             ]
           },
           {
             "heading": "Физиотерапия и процедуры",
             "links": [
               {
                 "href": "/ru/fizioterapiya-kishinev/",
                 "label": "Физиотерапия (от 100 MDL / 30 мин)"
               },
               {
                 "href": "/ru/fizioterapiya-chekany-kishinev/",
                 "label": "Физиотерапия Чеканы"
               },
               {
                 "href": "/ru/elektroson-kishinev/",
                 "label": "Электросон и ТЭС (100 MDL)"
               },
               {
                 "href": "/ru/elektroforez-amplipuls-kishinev/",
                 "label": "Электрофорез и Амплипульс (100 MDL)"
               },
               {
                 "href": "/ru/magnitoterapiya-lazer-kishinev/",
                 "label": "Магнитотерапия и Лазер (100 MDL)"
               },
               {
                 "href": "/ru/ozonoterapiya-darsonval-kishinev/",
                 "label": "Озонотерапия и Дарсонваль (100 MDL)"
               },
               {
                 "href": "/ru/ultrazvukovaya-terapiya-fonoforez-epikondilit-kishinev/",
                 "label": "Ультразвук и электростимуляция (100 MDL)"
               },
               {
                 "href": "/ru/solyanaya-peshchera-gryazevye-vanny-kishinev/",
                 "label": "Соляная пещера и Грязи (100–150 MDL)"
               },
               {
                 "href": "/ru/lechebnyy-massazh-kishinev/",
                 "label": "Лечебный массаж (200 MDL)"
               },
               {
                 "href": "/ru/kinezoterapiya-kishinev/",
                 "label": "Кинезотерапия (250 MDL)"
               },
               {
                 "href": "/ru/biomehanicheskaya-otsenka-ergonomika-ofis-kishinev/",
                 "label": "Биомеханика и Эргономика (550–600 MDL)"
               },
               {
                 "href": "/ru/protivopokazaniya-k-fizioterapii-kishinev/",
                 "label": "Противопоказания к физиотерапии"
               }
             ]
           },
           {
             "heading": "Позвоночник, спина и суставы",
             "links": [
               {
                 "href": "/ru/gryzha-diska-kishinev/",
                 "label": "Грыжа диска без операции"
               },
               {
                 "href": "/ru/lyumbago-prostrel-v-poyasnitse-kishinev/",
                 "label": "Люмбаго и прострел в спине"
               },
               {
                 "href": "/ru/stenoz-pozvonochnogo-kanala-neyrohirurg-kishinev/",
                 "label": "Стеноз позвоночного канала"
               },
               {
                 "href": "/ru/krivosheya-zaklinilo-sheyu-nevrolog-kishinev/",
                 "label": "Заклинило шею (кривошея)"
               },
               {
                 "href": "/ru/bol-v-pleche-periartroz-pleksit-kishinev/",
                 "label": "Боль в плече (периартроз, плексит)"
               },
               {
                 "href": "/ru/protruziya-diska-l4-l5-l5-s1-stenoz-kishinev/",
                 "label": "Протрузия L4–L5 / L5–S1 и стеноз"
               },
               {
                 "href": "/ru/gryzha-sheynogo-otdela-c5-c6-golovokruzhenie-kishinev/",
                 "label": "Грыжа шеи C5–C6 и головокружение"
               },
               {
                 "href": "/ru/spondilolistez-pozvonochnika-neyrohirurg-kishinev/",
                 "label": "Спондилолистез (смещение позвонка)"
               },
               {
                 "href": "/ru/boli-v-spine-ishias-kishinev/",
                 "label": "Боль в спине и ишиас"
               },
               {
                 "href": "/ru/sindrom-grushevidnoy-myshtsy-bol-yagoditsa-kishinev/",
                 "label": "Синдром грушевидной мышцы"
               },
               {
                 "href": "/ru/osteohondroz-kishinev/",
                 "label": "Остеохондроз позвоночника"
               },
               {
                 "href": "/ru/sindrom-pozvonochnoy-arterii-spondilez-kishinev/",
                 "label": "Синдром позвоночной артерии"
               },
               {
                 "href": "/ru/narusheniya-pamyati-dementsiya-nevrolog-kishinev/",
                 "label": "Нарушения памяти и деменция"
               },
               {
                 "href": "/ru/lechenie-skolioza-kishinev/",
                 "label": "Сколиоз и осанка"
               },
               {
                 "href": "/ru/reabilitatsiya-posle-operatsii-pozvonochnika-kishinev/",
                 "label": "После операции на позвоночнике"
               },
               {
                 "href": "/ru/bol-v-spine-ishias-pri-beremennosti-kishinev/",
                 "label": "Боль в спине при беременности"
               },
               {
                 "href": "/ru/pyatochnaya-shpora-artroz-kishinev/",
                 "label": "Пяточная шпора и артроз"
               },
               {
                 "href": "/ru/gonartroz-koksartroz-fizioterapiya-kishinev/",
                 "label": "Гонартроз и коксартроз (100 MDL)"
               }
             ]
           },
           {
             "heading": "Головные боли, сон и вегетатика",
             "links": [
               {
                 "href": "/ru/lechenie-migreni-kishinev/",
                 "label": "Лечение мигрени"
               },
               {
                 "href": "/ru/golovnaya-bol-napryazheniya-vs-migren-kishinev/",
                 "label": "Головная боль vs. Мигрень"
               },
               {
                 "href": "/ru/abuzusnaya-golovnaya-bol-klasternaya-nevrolog-kishinev/",
                 "label": "Абузусная и кластерная боль"
               },
               {
                 "href": "/ru/nevralgiya-zatylochnogo-nerva-arnolda-kishinev/",
                 "label": "Невралгия затылочного нерва"
               },
               {
                 "href": "/ru/vnutricherepnoe-davlenie-simptomy-nevrolog-kishinev/",
                 "label": "Внутричерепное давление"
               },
               {
                 "href": "/ru/golovokruzhenie-kishinev/",
                 "label": "Головокружение и вертиго"
               },
               {
                 "href": "/ru/shum-v-ushah-tinnitus-spondilez-kishinev/",
                 "label": "Шум в ушах (тиннитус)"
               },
               {
                 "href": "/ru/lechenie-bessonnitsy-kishinev/",
                 "label": "Лечение бессонницы"
               },
               {
                 "href": "/ru/vsd-distoniya-kishinev/",
                 "label": "ВСД и тест ВНС РУНО"
               },
               {
                 "href": "/ru/panicheskie-ataki-trevoga-nevrolog-kishinev/",
                 "label": "Панические атаки и тревога"
               },
               {
                 "href": "/ru/hronicheskaya-ustalost-vygoranie-biofidbek-kishinev/",
                 "label": "Хроническая усталость и Биофидбек"
               },
               {
                 "href": "/ru/spazmofiliya-sudorogi-nevrolog-kishinev/",
                 "label": "Спазмофилия и судороги"
               }
             ]
           },
           {
             "heading": "Нервы, невралгии и реабилитация",
             "links": [
               {
                 "href": "/ru/reabilitatsiya-posle-insulta-kishinev/",
                 "label": "Реабилитация после инсульта"
               },
               {
                 "href": "/ru/meditsinskaya-reabilitatsiya-kishinev/",
                 "label": "Центр реабилитации"
               },
               {
                 "href": "/ru/sotryasenie-mozga-vosstanovlenie-kishinev/",
                 "label": "После сотрясения мозга"
               },
               {
                 "href": "/ru/nevralgiya-neyropatiya-kishinev/",
                 "label": "Невралгия и нейропатия"
               },
               {
                 "href": "/ru/nevralgiya-troynichnogo-nerva-kishinev/",
                 "label": "Невралгия тройничного нерва"
               },
               {
                 "href": "/ru/mezhrebernaya-nevralgiya-bol-mezhdu-lopatkami-kishinev/",
                 "label": "Межрёберная невралгия vs. Сердце"
               },
               {
                 "href": "/ru/postgerpeticheskaya-nevralgiya-lishay-kishinev/",
                 "label": "Постгерпетическая невралгия"
               },
               {
                 "href": "/ru/tunnelnyy-sindrom-onemenie-ruk-kishinev/",
                 "label": "Туннельный синдром рук"
               },
               {
                 "href": "/ru/sindrom-kubitalnogo-kanala-loktevoy-nerv-kishinev/",
                 "label": "Кубитальный канал (мизинец)"
               },
               {
                 "href": "/ru/onemenie-nog-polineyropatiya-kishinev/",
                 "label": "Онемение ног и полинейропатия"
               },
               {
                 "href": "/ru/diabeticheskaya-neyropatiya-zhzhenie-stop-kishinev/",
                 "label": "Диабетическая нейропатия (жжение стоп)"
               },
               {
                 "href": "/ru/sindrom-bespokoynyh-nog-nevrolog-kishinev/",
                 "label": "Синдром беспокойных ног (СБН)"
               }
             ]
           },
           {
             "heading": "Детская неврология, ЭЭГ и память",
             "links": [
               {
                 "href": "/ru/eeg-detyam-kishinev/",
                 "label": "ЭЭГ детям (1600 MDL)"
               },
               {
                 "href": "/ru/zaderzhka-rechi-u-rebenka-nevrolog-kishinev/",
                 "label": "Задержка речи у ребёнка (ЗРР)"
               },
               {
                 "href": "/ru/autizm-ras-u-detey-nevrolog-kishinev/",
                 "label": "Аутизм (РАС) и ЗПРР — Невролог"
               },
               {
                 "href": "/ru/golovnye-boli-u-detey-nevrolog-kishinev/",
                 "label": "Головные боли у детей"
               },
               {
                 "href": "/ru/narusheniya-sna-u-detey-nevrolog-kishinev/",
                 "label": "Нарушения сна и ночные страхи у детей"
               },
               {
                 "href": "/ru/sdvg-giperaktivnost-u-detey-nevrolog-kishinev/",
                 "label": "СДВГ и гиперактивность у детей"
               },
               {
                 "href": "/ru/nervnye-tiki-zaikanie-detyam-kishinev/",
                 "label": "Тики и заикание у детей"
               },
               {
                 "href": "/ru/enurez-u-detey-nevrolog-kishinev/",
                 "label": "Ночной энурез у детей"
               },
               {
                 "href": "/ru/febrilnye-sudorogi-u-detey-eeg-kishinev/",
                 "label": "Фебрильные судороги и ЭЭГ"
               },
               {
                 "href": "/ru/epilepsiya-kishinev/",
                 "label": "Эпилепсия и ЭЭГ"
               },
               {
                 "href": "/ru/bolezn-parkinsona-tremor-kishinev/",
                 "label": "Болезнь Паркинсона и тремор"
               },
               {
                 "href": "/ru/essentsialnyy-tremor-drozh-v-rukah-nevrolog-kishinev/",
                 "label": "Эссенциальный тремор (дрожь в руках)"
               },
               {
                 "href": "/ru/nevrit-litsevogo-nerva-paralich-bella-kishinev/",
                 "label": "Неврит лицевого нерва (паралич Белла)"
               },
               {
                 "href": "/ru/neyropsihologicheskoe-obsledovanie-pamyat-mmpi-kishinev/",
                 "label": "Нейропсихология, память и MMPI"
               },
               {
                 "href": "/ru/uzi-ekg-kishinev/",
                 "label": "УЗИ и ЭКГ (200–250 MDL)"
               },
               {
                 "href": "/ru/gid-funktsionalnaya-diagnostika-eeg-reg-amp-kishinev/",
                 "label": "Гид диагностики: ЭЭГ vs. РЭГ vs. АМП"
               }
             ]
           }
         ]
         : [
           {
             "heading": "Centrul Medical Ciocana · Mircea cel Bătrân 13/2",
             "links": [
               { "href": "/centru-medical-ciocana-chisinau/", "label": "Centru Medical Ciocana (fără trimitere)" },
               { "href": "/neurolog-ciocana-chisinau/", "label": "Neurolog Ciocana (500 MDL)" },
               { "href": "/neuropediatru-ciocana-chisinau/", "label": "Neuropediatru Ciocana (500 MDL)" },
               { "href": "/ecografie-ecg-diagnostic-ciocana-chisinau/", "label": "Ecografie (250 MDL) & ECG (200 MDL)" },
               { "href": "/eeg-diagnostic-cerebral-ciocana-chisinau/", "label": "EEG, 3D & REG Cerebral Ciocana" },
               { "href": "/neurochirurg-hernie-dureri-spate-ciocana-chisinau/", "label": "Neurochirurg & Dureri Spate Ciocana" },
               { "href": "/evaluare-amp-screening-fara-ac-ciocana-chisinau/", "label": "Screening AMP 117 Fără Ac (1000 MDL)" },
               { "href": "/fizioterapie-ciocana-chisinau/", "label": "Fizioterapie Ciocana (de la 100 MDL)" },
               { "href": "/masaj-terapeutic-kinetoterapie-ciocana-chisinau/", "label": "Masaj, Kineto & Peșteră de Sare" },
               { "href": "/migrene-ameteli-insomnie-ciocana-chisinau/", "label": "Migrene, Amețeli & Insomnie Ciocana" },
               { "href": "/neurolog-fizioterapie-riscani-posta-veche-chisinau/", "label": "Rîșcani, Poșta Veche & Suburbii" },
               { "href": "/programare-preturi-centru-medical-ciocana-chisinau/", "label": "Programare Fără Bilet & Prețuri" }
             ]
           },
           {
             "heading": "Întrebări Căutate Frecvent & Ghiduri Ciocana",
             "links": [
               { "href": "/cat-costa-consultatie-neurolog-chisinau/", "label": "Cât costă consultația la neurolog (500 MDL)" },
               { "href": "/programare-neurolog-fara-bilet-trimitere-chisinau/", "label": "Programare la neurolog fără bilet de trimitere" },
               { "href": "/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau/", "label": "Neurolog sau neurochirurg: ce medic aleg" },
               { "href": "/cand-merg-la-neurolog-simptome-chisinau/", "label": "Când merg la neurolog: 12 simptome" },
               { "href": "/ce-sa-aduc-la-consultatia-neurologica-chisinau/", "label": "Ce să aduc la consultația neurologică" },
               { "href": "/hernie-de-disc-operatie-sau-fizioterapie-chisinau/", "label": "Hernie de disc: operație sau fizioterapie" },
               { "href": "/neurochirurg-ciocana-chisinau/", "label": "Neurochirurg Ciocana (500 MDL)" },
               { "href": "/eeg-ciocana-chisinau/", "label": "EEG 19 canale în Ciocana (1600 MDL)" },
               { "href": "/recuperare-medicala-ciocana-chisinau/", "label": "Recuperare medicală & kinetoterapie Ciocana" },
               { "href": "/dureri-de-spate-ciocana-chisinau/", "label": "Dureri de spate și sciatică Ciocana" },
               { "href": "/dureri-de-cap-ameteli-ciocana-chisinau/", "label": "Dureri de cap, migrene și amețeli Ciocana" },
               { "href": "/investigatii-neurologice-ciocana-chisinau/", "label": "Investigații neurologice pe loc în Ciocana" }
             ]
           },
           {
             "heading": "Consultații & Diagnostic Funcțional",
             "links": [
               {
                 "href": "/neurolog-chisinau/",
                 "label": "Neurolog Chișinău (500 MDL)"
               },
               {
                 "href": "/neurochirurg-chisinau/",
                 "label": "Neurochirurg Chișinău (500 MDL)"
               },
               {
                 "href": "/neuropediatru-chisinau/",
                 "label": "Neuropediatru Chișinău (500 MDL)"
               },
               {
                 "href": "/acupunctura-reflexoterapie-chisinau/",
                 "label": "Acupunctură & Reflexolog (500 MDL)"
               },
               {
                 "href": "/fitoterapeut-chisinau/",
                 "label": "Medic Fitoterapeut (500 MDL)"
               },
               {
                 "href": "/neurolog-ciocana-chisinau/",
                 "label": "Neurolog Ciocana (sediu)"
               },
               {
                 "href": "/eeg-chisinau/",
                 "label": "EEG Chișinău (1600 MDL)"
               },
               {
                 "href": "/cartografierea-creierului-chisinau/",
                 "label": "Cartografiere Creier 3D (600 MDL)"
               },
               {
                 "href": "/diagnostic-amp-chisinau/",
                 "label": "Diagnostic AMP 117 (1000 MDL)"
               },
               {
                 "href": "/reoencefalografie-chisinau/",
                 "label": "Reoencefalografie REG (500 MDL)"
               },
               {
                 "href": "/electrospondilografie-chisinau/",
                 "label": "Electrospondilografie (500 MDL)"
               },
               {
                 "href": "/eho-encefalografie-chisinau/",
                 "label": "EHO-Encefalografie (250 MDL)"
               }
             ]
           },
           {
             "heading": "Fizioterapie, Recuperare & Evaluări",
             "links": [
               {
                 "href": "/fizioterapie-chisinau/",
                 "label": "Fizioterapie (de la 100 MDL / 30 min)"
               },
               {
                 "href": "/fizioterapie-ciocana-chisinau/",
                 "label": "Fizioterapie Ciocana"
               },
               {
                 "href": "/electrosomn-chisinau/",
                 "label": "Electrosomn & TES (100 MDL)"
               },
               {
                 "href": "/electroforeza-amplipuls-chisinau/",
                 "label": "Electroforeză & Amplipuls (100 MDL)"
               },
               {
                 "href": "/magnetoterapie-laser-chisinau/",
                 "label": "Magnetoterapie & Laser (100 MDL)"
               },
               {
                 "href": "/ozonoterapie-darsonval-chisinau/",
                 "label": "Ozonoterapie & Darsonval (100 MDL)"
               },
               {
                 "href": "/terapie-ultrasunete-epicondilita-tendinita-chisinau/",
                 "label": "Ultrasunete — Cot & Umăr (100 MDL)"
               },
               {
                 "href": "/camera-salina-bai-namol-chisinau/",
                 "label": "Cameră Salină & Nămol Saki (100–150 MDL)"
               },
               {
                 "href": "/masaj-terapeutic-chisinau/",
                 "label": "Masaj Terapeutic (200 MDL)"
               },
               {
                 "href": "/kinetoterapie-chisinau/",
                 "label": "Kinetoterapie (250 MDL)"
               },
               {
                 "href": "/evaluare-biomecanica-ergonomie-birou-chisinau/",
                 "label": "Biomecanică & Ergonomie (550–600 MDL)"
               },
               {
                 "href": "/contraindicatii-fizioterapie-siguranta-chisinau/",
                 "label": "Contraindicații Fizioterapie (Ghid)"
               }
             ]
           },
           {
             "heading": "Coloană, Spate & Articulații",
             "links": [
               {
                 "href": "/hernie-de-disc-chisinau/",
                 "label": "Hernie de disc fără operație"
               },
               {
                 "href": "/lumbago-blocaj-spate-acut-chisinau/",
                 "label": "Lumbago & Blocaj Acut de Spate"
               },
               {
                 "href": "/stenoza-canal-spinal-lombar-neurochirurg-chisinau/",
                 "label": "Stenoză Canal Spinal Lombar"
               },
               {
                 "href": "/torticolis-gat-intepenit-fizioterapie-chisinau/",
                 "label": "Torticolis & Gât Înțepenit"
               },
               {
                 "href": "/durere-umar-periartrita-plexita-chisinau/",
                 "label": "Durere de Umăr & Periartrită"
               },
               {
                 "href": "/protruzie-discala-l4-l5-l5-s1-stenoza-chisinau/",
                 "label": "Protruzie L4–L5 / L5–S1 & Stenoză"
               },
               {
                 "href": "/hernie-cervicala-c5-c6-dureri-gat-ameteli-chisinau/",
                 "label": "Hernie Cervicală C5–C6 & Amețeli"
               },
               {
                 "href": "/spondilolistezis-alunecare-vertebra-neurochirurg-chisinau/",
                 "label": "Spondilolistezis (Alunecare Vertebră)"
               },
               {
                 "href": "/dureri-de-spate-sciatica-chisinau/",
                 "label": "Dureri de spate & Sciatică"
               },
               {
                 "href": "/sindrom-piriform-durere-fesa-picior-chisinau/",
                 "label": "Sindrom Piriform (Durere Fesă)"
               },
               {
                 "href": "/osteocondroza-cervicala-chisinau/",
                 "label": "Osteocondroză cervicală"
               },
               {
                 "href": "/spondiloza-cervicala-sindrom-artera-vertebrala-chisinau/",
                 "label": "Spondiloză & Sindrom Arteră Vertebrală"
               },
               {
                 "href": "/tulburari-de-memorie-dementa-neurolog-chisinau/",
                 "label": "Tulburări de Memorie & Demență"
               },
               {
                 "href": "/scolioza-postura-copii-adulti-chisinau/",
                 "label": "Scolioză & Postură"
               },
               {
                 "href": "/recuperare-postoperatorie-coloana-chisinau/",
                 "label": "Recuperare Post-Operatorie Coloană"
               },
               {
                 "href": "/dureri-spate-sciatica-sarcina-chisinau/",
                 "label": "Spate & Sciatică în Sarcină"
               },
               {
                 "href": "/pinten-calcanean-artroza-chisinau/",
                 "label": "Pinten Calcanean & Artroză"
               },
               {
                 "href": "/gonartroza-coxartroza-fizioterapie-recuperare-chisinau/",
                 "label": "Gonartroză & Coxartroză (100 MDL)"
               }
             ]
           },
           {
             "heading": "Dureri de Cap, Somn & Vegetativ",
             "links": [
               {
                 "href": "/tratament-migrene-chisinau/",
                 "label": "Tratament Migrene"
               },
               {
                 "href": "/cefalee-tensiune-vs-migrena-chisinau/",
                 "label": "Cefalee vs. Migrenă (Ghid)"
               },
               {
                 "href": "/cefalee-abuz-medicamentos-cluster-neurolog-chisinau/",
                 "label": "Cefalee de Abuz & Cluster"
               },
               {
                 "href": "/nevralgie-occipitala-arnold-durere-ceafa-chisinau/",
                 "label": "Nevralgie Occipitală (Arnold)"
               },
               {
                 "href": "/tensiune-intracraniana-simptome-neurolog-chisinau/",
                 "label": "Tensiune Intracraniană"
               },
               {
                 "href": "/ameteli-vertij-chisinau/",
                 "label": "Amețeli & Vertij"
               },
               {
                 "href": "/tinitus-zgomote-urechi-spondiloza-cervicala-chisinau/",
                 "label": "Tinitus (Zgomote urechi)"
               },
               {
                 "href": "/insomnie-tratament-chisinau/",
                 "label": "Tratament Insomnie"
               },
               {
                 "href": "/distonie-neurovegetativa-chisinau/",
                 "label": "Distonie Neurovegetativă & RUNO"
               },
               {
                 "href": "/atacuri-de-panica-anxietate-neurolog-chisinau/",
                 "label": "Atacuri de Panică & Anxietate"
               },
               {
                 "href": "/oboseala-cronica-burnout-biofeedback-chisinau/",
                 "label": "Oboseală Cronică & Biofeedback"
               },
               {
                 "href": "/spasmofilie-crize-hiperexcitabilitate-chisinau/",
                 "label": "Spasmofilie & Hiperexcitabilitate"
               }
             ]
           },
           {
             "heading": "Nervi Periferici, AVC & Recuperare",
             "links": [
               {
                 "href": "/recuperare-dupa-avc-chisinau/",
                 "label": "Recuperare după AVC"
               },
               {
                 "href": "/reabilitare-medicala-neurologica-chisinau/",
                 "label": "Centru de Reabilitare"
               },
               {
                 "href": "/recuperare-comotie-cerebrala-traumatism-chisinau/",
                 "label": "Recuperare Comoție Cerebrală"
               },
               {
                 "href": "/nevralgie-neuropatie-chisinau/",
                 "label": "Nevralgie & Neuropatie"
               },
               {
                 "href": "/paralizie-nerv-facial-bell-chisinau/",
                 "label": "Pareză Nerv Facial (Paralizie Bell)"
               },
               {
                 "href": "/nevralgie-trigemen-pareza-faciala-chisinau/",
                 "label": "Nevralgie Trigemen & Facial"
               },
               {
                 "href": "/nevralgie-intercostala-durere-omoplati-chisinau/",
                 "label": "Nevralgie Intercostală vs. Inimă"
               },
               {
                 "href": "/zona-zoster-nevralgie-postherpetica-chisinau/",
                 "label": "Zonă Zoster & Postherpetică"
               },
               {
                 "href": "/tunel-carpian-amorteli-maini-chisinau/",
                 "label": "Tunel Carpian & Amorțeli Mâini"
               },
               {
                 "href": "/sindrom-canal-cubital-nerv-ulnar-chisinau/",
                 "label": "Canal Cubital (Deget Mic & Inelar)"
               },
               {
                 "href": "/amorteli-picioare-polineuropatie-chisinau/",
                 "label": "Amorțeli Picioare & Polineuropatie"
               },
               {
                 "href": "/neuropatie-diabetica-arsuri-talpi-chisinau/",
                 "label": "Neuropatie Diabetică (Arsuri Tălpi)"
               },
               {
                 "href": "/sindromul-picioarelor-nelinistite-neurolog-chisinau/",
                 "label": "Sindromul Picioarelor Neliniștite"
               }
             ]
           },
           {
             "heading": "Neuropediatrie, EEG & Memorie",
             "links": [
               {
                 "href": "/eeg-copii-chisinau/",
                 "label": "EEG Copii (1600 MDL)"
               },
               {
                 "href": "/intarziere-vorbire-copii-neuropediatru-chisinau/",
                 "label": "Întârziere de Vorbire la Copii"
               },
               {
                 "href": "/autism-tsa-copii-neuropediatru-chisinau/",
                 "label": "Autism (TSA) — Evaluare Neuropediatrică"
               },
               {
                 "href": "/dureri-de-cap-copii-neuropediatru-chisinau/",
                 "label": "Dureri de Cap la Copii"
               },
               {
                 "href": "/tulburari-de-somn-copii-neuropediatru-chisinau/",
                 "label": "Tulburări de Somn & Pavor Nocturn Copii"
               },
               {
                 "href": "/adhd-hiperactivitate-copii-neuropediatru-chisinau/",
                 "label": "ADHD & Hiperactivitate Copii"
               },
               {
                 "href": "/ticuri-nervoase-balbaiala-copii-chisinau/",
                 "label": "Ticuri & Logonevroză Copii"
               },
               {
                 "href": "/enurezis-nocturn-copii-neuropediatru-chisinau/",
                 "label": "Enurezis Nocturn la Copii"
               },
               {
                 "href": "/convulsii-febrile-copii-eeg-neuropediatru-chisinau/",
                 "label": "Convulsii Febrile la Copii & EEG"
               },
               {
                 "href": "/epilepsie-convulsii-chisinau/",
                 "label": "Epilepsie & EEG"
               },
               {
                 "href": "/tremor-esential-tremur-maini-neurolog-chisinau/",
                 "label": "Tremor Esențial (Tremuratul Mâinilor)"
               },
               {
                 "href": "/boala-parkinson-tremor-memorie-chisinau/",
                 "label": "Parkinson, Tremor & Memorie"
               },
               {
                 "href": "/evaluare-neuropsihologica-testare-cognitiva-chisinau/",
                 "label": "Evaluare Neuropsihologică & MMPI"
               },
               {
                 "href": "/ecografie-ecg-chisinau/",
                 "label": "Ecografie & ECG (200–250 MDL)"
               },
               {
                 "href": "/ghid-diagnostic-functional-eeg-reg-amp-chisinau/",
                 "label": "Ghid Diagnostic: EEG vs. REG vs. AMP"
               }
             ]
           }
         ]
        ).map((col) => (
         <div key={col.heading} className="rm-seo-bento-col">
          <div className="rm-seo-bento-col-head"><h3>{col.heading}</h3><span className="rm-seo-bento-count">{col.links.length}</span></div>
          <div className="rm-seo-bento-links">
           {col.links.map((item) => (
            <Link key={item.href} href={item.href} className="btn btn-outline-primary btn-sm">
             {item.label}
            </Link>
           ))}
          </div>
         </div>
        ))}
       </div>
      </div>
     </div>
    </section>
   )}

   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "FAQPage",
     mainEntity: homeFaq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
     }))
    }}
   />
   <section className="rmSection rm-home-faq-section">
    <div className="rmShell">
     <h2 className="centerTitle">{homeFaq.heading}</h2>
     <div className="rm-home-faq-grid">
      {homeFaq.items.map((f) => (
       <details className="rm-home-faq-card" data-glass-card>
        <summary>{f.q}</summary>
        <p>{f.a}</p>
       </details>
      ))}
     </div>
    </div>
   </section>

      <section className="testimonialBand">
    <div className="rmShell">
     <h2>{lang === "ro" ? "Recenzii pacienți" : lang === "en" ? "Patient Reviews" : lang === "ru" ? "Отзывы пациентов" : "Відгуки пацієнтів"}</h2>
     <ReviewCarousel lang={lang} />
    </div>
   </section>
  </>
 );
}

export function AboutTemplate({ lang }: { lang: Lang }) {
 const text = t(lang);
 const hero = getContentBlock(lang, "despre-noi", "hero");
 const aboutPath = `${withLang("/despre-noi", lang)}/`;
 const aboutTitle = lang === "ro" ? (hero?.title || text.aboutTitle) : text.aboutTitle;
 const aboutLead = lang === "ro" ? (hero?.text || text.aboutText1) : text.aboutText1;

 return (
  <>
   <JsonLd data={breadcrumbJsonLd([
    { name: text.home, path: withLang("/", lang) },
    { name: text.about, path: aboutPath }
   ])} />
   <JsonLd data={aboutPageJsonLd({
    name: aboutTitle,
    description: aboutLead,
    path: aboutPath
   })} />
   <PageHeading>
    <div>
     <p className="crumb">{text.home} / {text.about}</p>
     <h1>{aboutTitle}</h1>
     <p className="lead">{aboutLead}</p>
    </div>
   </PageHeading>
   <section className="rmSection aboutPageSection">
    <div className="rmShell" style={{ marginBottom: 20 }}>
     <aside className="rm-citable-summary">
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{aboutTitle} · Revimed PLUS+ Chișinău (Ciocana)</span>
       <span className="rm-citable-date">S.R.L. REVIMED PLUS · IDNO 1011600011964</span>
      </div>
      <p style={{ margin: 0 }}>
       {lang === "en"
        ? "Revimed PLUS+ Medical Center (S.R.L. REVIMED PLUS, IDNO 1011600011964, Str. Mircea cel Bătrân 13/2, Ciocana, Chișinău) is an outpatient neurology, neurosurgery, pediatric neurology, functional diagnostics, and physical rehabilitation clinic founded and led by Dr. Igor Revenco (35+ years clinical experience since 1991, PhD in Neurosurgery at USMF, EANS member). Equipped with 25 specialized physiotherapy and diagnostic devices, the clinic provides 96 medical services with transparent pricing (500 MDL primary consultation, 400 MDL follow-up, 100 MDL / 30 min physiotherapy). Hours: Mon - Fri 09:00 - 15:00. Phone: 022 60 50 60."
        : lang === "ru"
          ? "Медицинский центр Revimed PLUS+ (S.R.L. REVIMED PLUS, IDNO 1011600011964, Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2): профильная клиника амбулаторной неврологии, нейрохирургии, детской неврологии, функциональной диагностики и медицинской реабилитации под руководством д-ра Игоря Ревенко (35+ лет клинического опыта с 1991 г., доктор нейрохирургии USMF, член EANS). В центре работают 25 аппаратов физиотерапии и диагностики, доступно 96 медицинских услуг с прозрачными ценами (500 MDL первичный приём, 400 MDL повторный, 100 MDL / 30 мин физиотерапия). График: Пн - Пт 09:00 - 15:00. Запись: 022 60 50 60."
          : lang === "ua"
            ? "Медичний центр Revimed PLUS+ (S.R.L. REVIMED PLUS, IDNO 1011600011964, Кишинів, Чокана, вул. Мірча чел Бетрин 13/2): профільна клініка амбулаторної неврології, нейрохірургії, дитячої неврології, функціональної діагностики та медичної реабілітації під керівництвом д-ра Ігоря Ревенка (35+ років клінічного досвіду з 1991 р., доктор нейрохірургії USMF, член EANS). У центрі працюють 25 апаратів фізіотерапії та діагностики, доступно 96 медичних послуг (500 MDL первинний прийом, 400 MDL повторний, 100 MDL / 30 хв фізіотерапія). Графік: Пн - Пт 09:00 - 15:00. Запис: 022 60 50 60."
            : "Centrul Medical Revimed PLUS+ (S.R.L. REVIMED PLUS, IDNO 1011600011964, Str. Mircea cel Bătrân 13/2, sectorul Ciocana, Chișinău) este o clinică specializată în neurologie, neurochirurgie, neuropediatrie, diagnostic funcțional și reabilitare medicală, fondată și condusă de Dr. Igor Revenco (35+ ani de experiență clinică din 1991, doctor în neurochirurgie USMF, membru EANS). Dotată cu 25 de aparate de fizioterapie și neurodiagnostic, clinica oferă 96 de servicii medicale cu tarife transparente (500 MDL consultație primară, 400 MDL repetată, 100 MDL / 30 min fizioterapie). Program: Luni - Vineri 09:00 - 15:00. Telefon: 022 60 50 60."}
      </p>
     </aside>
    </div>
    <div className="rmShell aboutGrid rm-about-motion-grid">
     <DoctorMotionCard lang={lang} priority />
     <div className="adminCard prose" data-glass-card>
      <h2>{text.aboutTitle}</h2>
      <p>{text.aboutText1}</p>
      <p>{text.aboutText2}</p>
      <p>{site.description}</p>
      <p><b>{text.contact}:</b> {site.phone} · {site.phone2}</p>
      <p><b>{text.workHours}:</b> {site.hours}</p>
      <div className="rm-quick-links-bar">
       <Link href={withLang("/dr-igor-revenco/", lang)} className="btn btn-primary btn-sm">{lang === "ru" ? "Д-р Игорь Ревенко — профиль и публикации →" : lang === "ua" ? "Д-р Ігор Ревенко — профіль і публікації →" : lang === "en" ? "Dr. Igor Revenco — Profile & Publications →" : "Dr. Igor Revenco — Profil & Publicații →"}</Link>
       <Link href={lang === "ru" ? "/ru/meditsinskiy-tsentr-chekany-kishinev/" : "/centru-medical-ciocana-chisinau/"} className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Медцентр Чеканы" : lang === "ua" ? "Медцентр Чокана" : lang === "en" ? "Ciocana Medical Center" : "Centru Medical Ciocana"}</Link>
       <Link href={withLang("/servicii/", lang)} className="btn btn-outline-primary btn-sm">{text.services}</Link>
       <Link href={withLang("/preturi/", lang)} className="btn btn-outline-primary btn-sm">{text.prices}</Link>
       <Link href={withLang("/contact/", lang)} className="btn btn-primary btn-sm">{text.contact}</Link>
      </div>
     </div>
    </div>
    <div className="rmShell" style={{ marginTop: 24, maxWidth: "min(760px, 100%)", marginInline: "auto" }}>
     <article data-glass-card style={{ display: "flex", flexWrap: "wrap", gap: 22, alignItems: "center", padding: "22px 24px", borderRadius: 22 }}>
      <Link href={withLang("/dr-igor-revenco/", lang)} style={{ flex: "0 0 132px", maxWidth: 132, display: "block" }}>
       <img src="/images/monografie-igor-revenco-2022.webp" alt="Monografie Dr. Igor Revenco — ISBN 978-5-88554-160-2" width={480} height={640} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", borderRadius: 10, boxShadow: "0 10px 24px rgba(11, 35, 66, 0.2)" }} />
      </Link>
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
       <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#1565c0", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 6 }}>
        {lang === "ru" ? "Научная монография · USMF · ISBN 978-5-88554-160-2" : lang === "ua" ? "Наукова монографія · USMF · ISBN 978-5-88554-160-2" : lang === "en" ? "Academic Monograph · USMF · ISBN 978-5-88554-160-2" : "Monografie științifică · USMF · ISBN 978-5-88554-160-2"}
       </div>
       <h2 style={{ margin: "0 0 8px", fontSize: "1.22rem", lineHeight: 1.35 }}>
        {lang === "ru" ? "Нейроэндокринные изменения (ТТГ, Т3, Т4, кортизол) при черепно-мозговой травме у детей школьного возраста" : lang === "ua" ? "Нейроендокринні зміни (ТТГ, Т3, Т4, кортизол) при черепно-мозковій травмі у дітей шкільного віку" : lang === "en" ? "Neuroendocrine Changes (TSH, T3, T4, Cortisol) in Craniocerebral Trauma in School-Age Children" : "Semnificația modificărilor neuroendocrine (TSH, T3, T4, cortizol) în traumatismul craniocerebral la copiii de vârstă școlară"}
       </h2>
       <p style={{ margin: "0 0 12px", fontSize: "0.94rem", color: "#334e68" }}>
        {lang === "ru" ? "Автор: д-р Игорь Ревенко (Кишинёв, 2022, 158 с., 390 источников). Рецензенты USMF: Г. Запухлых, И. Иличюк, Г. Караджа; консультант — акад. Д. Герман." : lang === "ua" ? "Автор: д-р Ігор Ревенко (Кишинів, 2022, 158 с., 390 джерел). Рецензенти USMF: Г. Запухлих, І. Ілічук, Г. Караджа; консультант — акад. Д. Герман." : lang === "en" ? "Author: Dr. Igor Revenco (Chișinău, 2022, 158 pp., 390 references). USMF reviewers: Prof. G. Zapuhlîh, Prof. I. Iliciuc, Assoc. Prof. G. Caradja; advisor: Acad. D. German." : "Autor: Dr. Igor Revenco (Chișinău, 2022, 158 pag., 390 referințe). Recenzenți USMF: G. Zapuhlîh (dr. hab.), I. Iliciuc (prof. univ.), G. Caradja (conf. univ.); consultant: Acad. D. German."}
       </p>
       <div className="rm-quick-links-bar" style={{ marginTop: 0 }}>
        <Link href={withLang("/dr-igor-revenco/", lang)} className="btn btn-primary btn-sm">
         {lang === "ru" ? "Все публикации д-ра Игоря Ревенко →" : lang === "ua" ? "Усі публікації д-ра Ігоря Ревенка →" : lang === "en" ? "All Publications & Profile →" : "Toate publicațiile Dr. Igor Revenco →"}
        </Link>
        <a href="https://orcid.org/0009-0005-9098-8175" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">ORCID: 0009-0005-9098-8175 ↗</a>
        <a href="https://scholar.google.com/citations?user=UDE8BpcAAAAJ" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">Google Scholar ↗</a>
        <a href="https://doi.org/10.5281/zenodo.24532588" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Читать книгу (DOI) ↗" : lang === "ua" ? "Читати книгу (DOI) ↗" : lang === "en" ? "Read Book (DOI) ↗" : "Citește cartea (DOI) ↗"}</a>
        <a href="https://zenodo.org/records/24532588/files/Igor_Revenco_Monografie_Modificari_Neuroendocrine_TCC_Copii_2022.pdf?download=1" download="Igor_Revenco_Monografie_Modificari_Neuroendocrine_TCC_Copii_2022.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Скачать PDF ↓" : lang === "ua" ? "Завантажити PDF ↓" : lang === "en" ? "Download PDF ↓" : "Descarcă PDF ↓"}</a>
        <a href="https://repository.usmf.md/handle/20.500.12710/27457" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">Repository USMF ↗</a>
       </div>
      </div>
     </article>
    </div>
   </section>
  </>
 );
}

export function PricesTemplate({ lang }: { lang: Lang }) {
 const text = t(lang);
 const prices = getPrices(lang);
 const groups = Array.from(new Set(prices.map((p) => p.category)));
 const pricesPath = `${withLang("/preturi", lang)}/`;

 return (
  <>
   <JsonLd data={breadcrumbJsonLd([
    { name: text.home, path: withLang("/", lang) },
    { name: text.prices, path: pricesPath }
   ])} />
   <JsonLd data={offerCatalogJsonLd({
    name: text.pricesTitle,
    description: text.pricesSubtitle,
    path: pricesPath,
    items: prices.map((p: any) => ({ name: p.name, category: p.category, price: p.price }))
   })} />
   <PageHeading>
    <div>
     <p className="crumb">{text.home} / {text.prices}</p>
     <h1>{text.pricesTitle}</h1>
     <p className="lead">{text.pricesSubtitle}</p>
    </div>
   </PageHeading>
   <section className="rmSection pricesCleanSection">
    <div className="rmShell" style={{ marginBottom: 20 }}>
     <aside className="rm-citable-summary">
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{text.prices} · Revimed PLUS+ Chișinău (Ciocana)</span>
       <span className="rm-citable-date">
        {lang === "en" ? "Updated: November 2026 · 96 Services" : lang === "ru" ? "Обновлено: Ноябрь 2026 · 96 услуг" : lang === "ua" ? "Оновлено: Листопад 2026 · 96 послуг" : "Actualizat: Noiembrie 2026 · 96 servicii"}
       </span>
      </div>
      <p style={{ margin: 0 }}>
       {lang === "en"
        ? "Transparent 2026 medical tariffs at Revimed PLUS+ (Chișinău, Ciocana, Str. Mircea cel Bătrân 13/2): Primary neurology, neurosurgery, or pediatric neurology consultation with Dr. Igor Revenco costs 500 MDL (follow-up: 400 MDL); functional diagnostics include EHO-EG (250 MDL), ESG (500 MDL), REG RHEOTEST (500 MDL), 3D Brain Mapping (600 MDL), 19-channel EEG (1600 MDL), and non-invasive AMP analyzer (1000 MDL); apparatus physiotherapy sessions cost 100 MDL / 30 min (5-session course: 500 MDL; 10-session course: 1000 MDL). Phone: 022 60 50 60."
        : lang === "ru"
          ? "Прозрачные тарифы 2026 года в медицинском центре Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2): первичная консультация невролога, нейрохирурга или детского невролога д-ра Игоря Ревенко стоит 500 MDL (повторная: 400 MDL); функциональная диагностика: ЭХО-ЭГ (250 MDL), ЭСГ (500 MDL), РЭГ RHEOTEST (500 MDL), 3D-картирование мозга (600 MDL), ЭЭГ 19 каналов (1600 MDL), анализатор АМП (1000 MDL); аппаратная физиотерапия: 100 MDL / 30 мин (курс 5 сеансов: 500 MDL; 10 сеансов: 1000 MDL). Запись: 022 60 50 60."
          : lang === "ua"
            ? "Прозорі тарифи 2026 року в медичному центрі Revimed PLUS+ (Кишинів, Чокана, вул. Мірча чел Бетрин 13/2): первинна консультація невролога, нейрохірурга або дитячого невролога д-ра Ігоря Ревенка коштує 500 MDL (повторна: 400 MDL); функціональна діагностика: ЕХО-ЕГ (250 MDL), ЕСГ (500 MDL), РЕГ RHEOTEST (500 MDL), 3D-картування мозку (600 MDL), ЕЕГ 19 каналів (1600 MDL), АМП (1000 MDL); фізіотерапія: 100 MDL / 30 хв (курс 5 сеансів: 500 MDL; 10 сеансів: 1000 MDL). Запис: 022 60 50 60."
            : "Tarife medicale transparente 2026 la Centrul Medical Revimed PLUS+ (Chișinău, Ciocana, Str. Mircea cel Bătrân 13/2): consultația primară la neurolog, neurochirurg sau neuropediatru (Dr. Igor Revenco, 35+ ani experiență, membru EANS) costă 500 MDL (repetată: 400 MDL); diagnosticul funcțional include EHO-EG (250 MDL), ESG (500 MDL), REG RHEOTEST (500 MDL), Cartografiere 3D (600 MDL), EEG 19 canale (1600 MDL) și analizatorul neinvaziv AMP (1000 MDL); ședințele de fizioterapie cu aparataj costă 100 MDL / 30 min (curs 5 ședințe: 500 MDL; curs 10 ședințe: 1000 MDL). Programări: 022 60 50 60."}
      </p>
     </aside>
    </div>
    <div className="rmShell pricesModernLayout">
     <PricesInteractiveSection
      lang={lang}
      groups={groups}
      prices={prices}
      servicesCountLabel={text.servicesCount}
      converterLabels={text}
     />
    </div>
    <div className="rmShell rm-prices-bottom-shell" style={{ marginTop: 24 }}>
     <article className="rm-seo-bento-shell" data-glass-card style={{ textAlign: "center" }}>
      <h2 style={{ marginTop: 0 }}>
       {lang === "en"
        ? "Transparent Pricing & Individual Treatment Plans in Chișinău"
        : lang === "ru"
          ? "Ориентировочные цены и индивидуальный план в Кишинёве"
          : lang === "ua"
            ? "Орієнтовні ціни та індивідуальний план у Кишиневі"
            : "Tarife orientative și plan de tratament individual în Chișinău"}
      </h2>
      <p style={{ maxWidth: "78ch", margin: "0 auto 18px" }}>
       {lang === "en"
        ? "Revimed PLUS+ Medical Center (Str. Mircea cel Bătrân 13/2, Ciocana) lists 96 medical services across neurology, neurosurgery, pediatric neurology, physiotherapy, and functional diagnostics. Prices can be previewed in MDL, EUR, RON, USD, and UAH and are confirmed upon booking."
        : lang === "ru"
          ? "В медицинском центре Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2) представлено 96 направлений: консультация невролога, нейрохирурга, детского невролога, физиотерапия и диагностика. Актуальную стоимость уточняйте при записи."
          : lang === "ua"
            ? "У медичному центрі Revimed PLUS+ (Кишинів, Чекани, вул. Мірча чел Бетрин 13/2) представлено 96 послуг: невролог, нейрохірург, дитячий невролог, фізіотерапія та діагностика."
            : "Centrul Medical Revimed PLUS+ (Chișinău, Ciocana, Str. Mircea cel Bătrân 13/2) oferă 96 servicii medicale: consultații neurologice adulți și copii, neurochirurgie, fizioterapie, electroterapie și diagnostic funcțional. Tarifele orientative pot fi convertite instant în MDL, EUR, RON, USD și UAH și se confirmă la programare."}
      </p>
      <div className="rm-quick-links-bar" style={{ justifyContent: "center" }}>
       <Link href={withLang("/servicii/consultatii-neurologice/", lang)} className="btn btn-outline-primary btn-sm">
        {lang === "ru" ? "Невролог Кишинёв" : lang === "ua" ? "Невролог Кишинів" : lang === "en" ? "Neurology" : "Consultații neurologice"}
       </Link>
       <Link href={withLang("/servicii/consultatii-neurochirurgie/", lang)} className="btn btn-outline-primary btn-sm">
        {lang === "ru" ? "Нейрохирург Кишинёв" : lang === "ua" ? "Нейрохірург Кишинів" : lang === "en" ? "Neurosurgery" : "Neurochirurgie"}
       </Link>
       <Link href={withLang("/servicii/fizioterapie-si-reabilitare/", lang)} className="btn btn-outline-primary btn-sm">
        {lang === "ru" ? "Физиотерапия" : lang === "ua" ? "Фізіотерапія" : lang === "en" ? "Physiotherapy" : "Fizioterapie"}
       </Link>
       <Link href={withLang("/dr-igor-revenco/", lang)} className="btn btn-outline-primary btn-sm">
        Dr. Igor Revenco
       </Link>
       <Link href={withLang("/contact/", lang)} className="btn btn-primary btn-sm">
        {text.contact}
       </Link>
      </div>
     </article>
    </div>
   </section>
  </>
 );
}

export function GalleryTemplate({ lang }: { lang: Lang }) {
 const text = t(lang);
 const galleryImages = getGallery(lang);
 const galleryPath = `${withLang("/galerie", lang)}/`;
 const lightboxItems = galleryImages.map((image: any) => {
  const translated = translateGalleryTitle(lang, image.title, image.image);
  return {
   id: image.id,
   src: toWebpSrc(image.image),
   title: translated,
   alt: image.alt || translated
  };
 });

 return (
  <>
   <JsonLd data={breadcrumbJsonLd([
    { name: text.home, path: withLang("/", lang) },
    { name: text.gallery, path: galleryPath }
   ])} />
   <JsonLd data={galleryPageJsonLd({
    name: text.galleryTitle,
    description: text.gallerySubtitle,
    path: galleryPath,
    images: lightboxItems.map((img) => ({ url: img.src, caption: img.title })),
    videos: youtubeVideos.map((v) => ({ title: v.title, embedUrl: v.embed }))
   })} />
   <PageHeading>
    <div>
     <p className="crumb">{text.home} / {text.gallery}</p>
     <h1>{text.galleryTitle}</h1>
     <p className="lead">{text.gallerySubtitle}</p>
    </div>
   </PageHeading>

   <section className="rmSection galleryPageSection">
    <div className="rmShell">
     <aside className="rm-citable-summary" style={{ marginBottom: 20 }}>
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{text.galleryTitle} · Revimed PLUS+ Chișinău</span>
       <span className="rm-citable-date">{lightboxItems.length} Photos · 6 Videos</span>
      </div>
      <p style={{ margin: 0 }}>
       {lang === "en"
        ? "Official photo and video gallery of Revimed PLUS+ Medical Center (Str. Mircea cel Bătrân 13/2, Ciocana, Chișinău): consultation rooms, functional neurodiagnostics (EEG, REG RHEOTEST, EHO-EG, AMP), and physiotherapy suites equipped with 25 medical devices (Electrosleep-3, Transair TES, Bi-LENAR, Amplipuls SMT, Laser, Magnetotherapy) led by Dr. Igor Revenco."
        : lang === "ru"
          ? "Официальная фото- и видеогалерея медицинского центра Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2): кабинеты консультаций д-ра Игоря Ревенко, функциональной диагностики (ЭЭГ, РЭГ RHEOTEST, ЭХО-ЭГ, АМП) и залы аппаратной физиотерапии (25 медицинских аппаратов: Электросон-3, Трансаир ТЭС, Би-ЛЕНАР, Амплипульс СМТ, Лазер, Магнитотерапия)."
          : lang === "ua"
            ? "Офіційна фото- та відеогалерея медичного центру Revimed PLUS+ (Кишинів, Чокана, вул. Мірча чел Бетрин 13/2): кабінети консультацій д-ра Ігоря Ревенка, функціональної діагностики (ЕЕГ, РЕГ RHEOTEST, ЕХО-ЕГ, АМП) та зали апаратної фізіотерапії (25 медичних апаратів: Електросон-3, Трансаїр ТЕС, Бі-ЛЕНАР, Ампліпульс СМТ)."
            : "Galeria foto și video oficială a Centrului Medical Revimed PLUS+ (Str. Mircea cel Bătrân 13/2, sectorul Ciocana, Chișinău): cabinetele de consultație Dr. Igor Revenco, sălile de diagnostic funcțional (EEG, REG RHEOTEST, EHO-EG, AMP) și cabinetele de fizioterapie și recuperare medicală dotate cu 25 de dispozitive (Electrosomn-3, Transair TES, Bi-LENAR, Amplipuls SMT, Laser, Magnetoterapie)."}
      </p>
     </aside>
     <h2 className="centerTitle">{text.photoGallery}</h2>
     <GalleryLightbox items={lightboxItems} />
    </div>
   </section>

   <section className="rmSection galleryVideoSection">
    <div className="rmShell">
     <h2 className="centerTitle">{text.ourVideos}</h2>
     <VideoGalleryDropdown videos={youtubeVideos} lang={lang} />
    </div>
   </section>
  </>
 );
}

function getArticleCategory(slug: string, title: string): "coloana" | "pediatrie" | "cap" | "somn" | "recuperare" {
  const s = `${slug} ${title}`.toLowerCase();
  if (
    s.includes("copil") ||
    s.includes("pediatr") ||
    s.includes("vorbire") ||
    s.includes("autism") ||
    s.includes("ticuri") ||
    s.includes("balbaiala") ||
    s.includes("logonevroz") ||
    s.includes("febrile") ||
    s.includes("speech") ||
    s.includes("toddler") ||
    s.includes("detey") ||
    s.includes("ditey") ||
    s.includes("rechi") ||
    s.includes("movlen")
  ) {
    return "pediatrie";
  }
  if (
    s.includes("hernie") ||
    s.includes("sciatica") ||
    s.includes("lombar") ||
    s.includes("coloan") ||
    s.includes("piriform") ||
    s.includes("osteocondroz") ||
    s.includes("tunel") ||
    s.includes("umar") ||
    s.includes("artroz") ||
    s.includes("amorteli") ||
    s.includes("spine") ||
    s.includes("back") ||
    s.includes("onemenie") ||
    s.includes("oniminnya") ||
    s.includes("gryzha") ||
    s.includes("hryzha") ||
    s.includes("ishias") ||
    s.includes("plexi")
  ) {
    return "coloana";
  }
  if (
    s.includes("migren") ||
    s.includes("cefalee") ||
    s.includes("ameteli") ||
    s.includes("vertij") ||
    s.includes("cap") ||
    s.includes("trigemen") ||
    s.includes("headache") ||
    s.includes("dizziness") ||
    s.includes("golov") ||
    s.includes("zapamorochen")
  ) {
    return "cap";
  }
  if (
    s.includes("somn") ||
    s.includes("insomni") ||
    s.includes("glinfatic") ||
    s.includes("stres") ||
    s.includes("distonie") ||
    s.includes("endorfine") ||
    s.includes("sleep") ||
    s.includes("stress") ||
    s.includes("glymphatic") ||
    s.includes("bessonnits") ||
    s.includes("bezsonn")
  ) {
    return "somn";
  }
  return "recuperare";
}

export function BlogTemplate({ lang }: { lang: Lang }) {
  const text = t(lang);
  const posts = getStaticPublishedPosts(lang);
  const blogPath = `${withLang("/blog", lang)}/`;

  const blogCatalogItems: BlogCatalogItem[] = posts.map((post) => ({
    id: String(post.id),
    slug: post.slug,
    href: withLang(`/blog/${post.slug}/`, lang),
    title: post.title,
    description: post.excerpt,
    image: toWebpSrc(post.image),
    category: getArticleCategory(post.slug, post.title),
    keywords: post.keywords || `${post.title} ${post.slug}`,
    action: text.readMore.replace(/\s*→$/, "")
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: text.home, path: withLang("/", lang) },
        { name: text.blog, path: blogPath }
      ])} />
      <JsonLd data={collectionPageJsonLd({
        name: text.blogTitle,
        description: text.blogSubtitle,
        path: blogPath,
        items: blogCatalogItems.map((item) => ({ name: item.title, url: item.href }))
      })} />
      <PageHeading>
        <div>
          <p className="crumb">{text.home} / {text.blog}</p>
          <h1>{text.blogTitle}</h1>
          <p className="lead">{text.blogSubtitle}</p>
        </div>
      </PageHeading>
      <ContentSection>
        <aside className="rm-citable-summary" style={{ marginBottom: 18 }}>
          <div className="rm-citable-summary-head">
            <span className="rm-citable-pill">{text.blogTitle} · Revimed PLUS+ Chișinău</span>
            <span className="rm-citable-date">{posts.length} Clinical Articles · Dr. Igor Revenco</span>
          </div>
          <p style={{ margin: 0 }}>
            {lang === "en"
              ? `Medical encyclopedia and clinical guides (${posts.length} articles) authored and reviewed by Dr. Igor Revenco (35+ years experience, PhD in Neurosurgery, EANS member) at Revimed PLUS+ Medical Center (Chișinău, Ciocana): evidence-based protocols for disc herniation, sciatica, cervical osteochondrosis, migraines, vertigo, insomnia, pediatric neurology (EEG, speech delay, ADHD, autism), and apparatus physiotherapy.`
              : lang === "ru"
                ? `Медицинская энциклопедия и клинические руководства (${posts.length} статей) под редакцией д-ра Игоря Ревенко (35+ лет стажа, доктор нейрохирургии USMF, член EANS), центр Revimed PLUS+ (Кишинёв, Чеканы): протоколы диагностики и щадящего лечения грыж дисков, ишиаса, шейного остеохондроза, мигрени, головокружения, бессонницы, детской неврологии (ЭЭГ, ЗРР, СДВГ, РАС) и аппаратной физиотерапии.`
                : lang === "ua"
                  ? `Медична енциклопедія та клінічні посібники (${posts.length} статей) під редакцією д-ра Ігоря Ревенка (35+ років стажу, доктор нейрохірургії USMF, член EANS), центр Revimed PLUS+ (Кишинів, Чокана): протоколи діагностики та щадного лікування гриж дисків, ішіасу, шийного остеохондрозу, мігрені, запаморочення, безсоння, дитячої неврології та фізіотерапії.`
                  : `Enciclopedie medicală și ghiduri clinice (${posts.length} articole) redactate și revizuite de Dr. Igor Revenco (35+ ani experiență, doctor în neurochirurgie USMF, membru EANS) la Centrul Medical Revimed PLUS+ (Chișinău, Ciocana): protocoale bazate pe dovezi pentru hernie de disc fără operație, sciatică, osteocondroză cervicală, migrene, vertij, insomnie, neuropediatrie (EEG, întârziere de vorbire, ADHD, autism) și fizioterapie cu aparataj.`}
          </p>
        </aside>
        {posts.length > 0 ? (
          <>
            <BlogInteractiveCatalog items={blogCatalogItems} lang={lang} />
            <article className="rm-seo-bento-shell" data-glass-card style={{ marginTop: 28 }}>
              <h2 style={{ marginTop: 0, marginBottom: 12 }}>
                {lang === "ru"
                  ? `Полный каталог медицинских статей и клинических руководств (${blogCatalogItems.length})`
                  : lang === "ua"
                    ? `Повний каталог медичних статей та клінічних посібників (${blogCatalogItems.length})`
                    : lang === "en"
                      ? `Complete Index of Clinical Guides & Medical Articles (${blogCatalogItems.length})`
                      : `Index complet al ghidurilor și articolelor medicale (${blogCatalogItems.length})`}
              </h2>
              <div className="rm-quick-links-bar" style={{ gap: 8 }}>
                {blogCatalogItems.map((item) => (
                  <Link key={item.id} href={item.href} className="btn btn-outline-primary btn-sm">
                    {item.title}
                  </Link>
                ))}
              </div>
            </article>
          </>
        ) : (
          <p>{text.noPosts}</p>
        )}
      </ContentSection>
    </>
  );
}

export function BlogPostTemplate({ lang, slug }: { lang: Lang; slug: string }) {
 const text = t(lang);
 const post = getStaticPostBySlug(slug, lang as Lang);
 if (!post) return null;
 const postPath = withLang(`/blog/${post.slug}/`, lang);
 const blogPath = `${withLang("/blog", lang)}/`;

 return (
  <>
   <JsonLd data={breadcrumbJsonLd([
    { name: text.home, path: withLang("/", lang) },
    { name: text.blog, path: blogPath },
    { name: post.title, path: postPath }
   ])} />
   <JsonLd data={{
    "@context": "https://schema.org", "@type": "BlogPosting",
    "@id": `${absoluteUrl(postPath)}#article`,
    headline: post.title, description: post.excerpt,
    mainEntityOfPage: absoluteUrl(postPath),
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#medical-clinic` },
    inLanguage: lang === "ua" ? "uk" : lang,
    speakable: {
     "@type": "SpeakableSpecification",
     cssSelector: ["h1", ".lead", ".rm-citable-summary"]
    },
    datePublished: "2026-11-21",
    dateModified: "2026-11-23",
    image: post.image.startsWith("http") ? post.image : absoluteUrl(post.image),
    author: {
     "@type": "Physician",
     "@id": `${site.url}/dr-igor-revenco/#physician`,
     name: "Dr. Igor Revenco",
     url: absoluteUrl(withLang("/dr-igor-revenco/", lang))
    },
    reviewedBy: {
     "@type": "Physician",
     "@id": `${site.url}/dr-igor-revenco/#physician`,
     name: "Dr. Igor Revenco"
    },
    citation: [
     {
      "@type": "ScholarlyArticle",
      name: "Semnificația modificărilor neuroendocrine (TSH, T3, T4, cortizol) în traumatismul craniocerebral: Monografie (USMF, 158 p.)",
      datePublished: "2022",
      url: "https://doi.org/10.5281/zenodo.24532588",
      author: { "@id": `${site.url}/dr-igor-revenco/#physician`, "@type": "Person", name: "Dr. Igor Revenco" }
     },
     {
      "@type": "ScholarlyArticle",
      name: "Trauma craniocerebrală la copii: teste radioimunologice (USMF / IBN)",
      datePublished: "2023",
      url: "https://ibn.idsi.md/vizualizare_articol/194511",
      author: { "@id": `${site.url}/dr-igor-revenco/#physician`, "@type": "Person", name: "Dr. Igor Revenco" }
     }
    ],
    publisher: { "@id": `${site.url}/#medical-clinic`, "@type": "MedicalClinic", name: site.name, url: site.url }
   }} />
   <PageHeading>
    <div>
     <p className="crumb"><Link href={withLang("/", lang)}>{text.home}</Link> / <Link href={blogPath}>{text.blog}</Link> / {post.title}</p>
     <h1>{post.title}</h1>
     <p className="lead">{post.excerpt}</p>
    </div>
   </PageHeading>
   <ContentSection narrow><ReadingCard>
    <div className="rm-trust-banner">
     <div className="rm-trust-banner-meta">
      <strong>Dr. Igor Revenco</strong> ·{" "}
      {lang === "ru"
       ? "Высшая категория · Член EANS · 35+ лет опыта · Пн - Пт 09:00 - 15:00 · Чеканы"
       : lang === "ua"
         ? "Вища категорія · Член EANS · 35+ років досвіду · Пн - Пт 09:00 - 15:00 · Чокана"
         : lang === "en"
           ? "Superior Category · EANS Member · 35+ Years Experience · Mon - Fri 09:00 - 15:00 · Ciocana"
           : "Categorie superioară · Membru EANS · 35+ ani · Luni - Vineri 09:00 - 15:00 · Ciocana"}
     </div>
     <div className="rm-trust-banner-actions">
      <a href="tel:022605060" className="btn btn-primary btn-sm">
       {lang === "ru" ? "Позвонить: 022 60 50 60" : lang === "ua" ? "Зателефонувати: 022 60 50 60" : lang === "en" ? "Call: 022 60 50 60" : "Sună: 022 60 50 60"}
      </a>
      <a
       href="https://wa.me/37379422908"
       target="_blank"
       rel="noopener noreferrer"
       className="btn btn-sm btn-whatsapp-soft"
      >
       WhatsApp
      </a>
      <Link href={withLang("/preturi/", lang)} className="btn btn-outline-primary btn-sm">
       {lang === "ru" ? "Цены (96 услуг)" : lang === "ua" ? "Ціни (96 послуг)" : lang === "en" ? "Prices (96)" : "Prețuri (96)"}
      </Link>
      <Link
       href={withLang("/aplicatii/teste-si-instrumente/screening-neurologic/", lang)}
       className="btn btn-outline-primary btn-sm"
      >
       {lang === "ru" ? "Тест 2 мин →" : lang === "ua" ? "Тест 2 хв →" : lang === "en" ? "2-Min Test →" : "Test 2 min →"}
      </Link>
     </div>
    </div>
    <aside className="rm-citable-summary" style={{ marginBottom: 18 }}>
     <div className="rm-citable-summary-head">
      <span className="rm-citable-pill">
       {lang === "ru" ? "Клиническое резюме · Revimed PLUS+" : lang === "ua" ? "Клінічне резюме · Revimed PLUS+" : lang === "en" ? "Clinical Summary · Revimed PLUS+" : "Sinteză clinică · Revimed PLUS+ Chișinău"}
      </span>
      <span className="rm-citable-date">
       <time dateTime="2026-11-23">
        {lang === "en" ? "Reviewed: Nov 2026" : lang === "ru" ? "Проверено: Ноябрь 2026" : lang === "ua" ? "Перевірено: Листопад 2026" : "Revizuit medical: Noiembrie 2026"}
       </time>
      </span>
     </div>
     <p style={{ margin: 0 }}>
      {post.excerpt}{" "}
      {lang === "en"
       ? "Medically reviewed by Dr. Igor Revenco (35+ years clinical experience, PhD in Neurosurgery, EANS member) at Revimed PLUS+ Medical Center (Str. Mircea cel Bătrân 13/2, Ciocana, Chișinău). Primary consultation: 500 MDL (follow-up: 400 MDL); physiotherapy procedures: 100 MDL / 30 min. Appointments: 022 60 50 60."
       : lang === "ru"
         ? "Медицинская редакция: д-р Игорь Ревенко (35+ лет клинического стажа, доктор нейрохирургии USMF, член EANS), центр Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2). Первичный приём: 500 MDL (повторный: 400 MDL); аппаратная физиотерапия: 100 MDL / 30 мин. Запись: 022 60 50 60."
         : lang === "ua"
           ? "Медична редакція: д-р Ігор Ревенко (35+ років клінічного стажу, доктор нейрохірургії USMF, член EANS), центр Revimed PLUS+ (Кишинів, Чокана, вул. Мірча чел Бетрин 13/2). Первинний прийом: 500 MDL (повторний: 400 MDL); апаратна фізіотерапія: 100 MDL / 30 хв. Запис: 022 60 50 60."
           : "Ghid clinic revizuit de Dr. Igor Revenco (35+ ani experiență, doctor în neurochirurgie USMF, membru EANS) la Centrul Medical Revimed PLUS+ (Chișinău, Ciocana, Str. Mircea cel Bătrân 13/2). Consultație primară: 500 MDL (repetată: 400 MDL); proceduri fizioterapie: 100 MDL / 30 min. Programări: 022 60 50 60."}
     </p>
    </aside>
    <img src={toWebpSrc(post.image)} alt={post.title} width={1200} height={675} loading="eager" fetchPriority="high" decoding="async" />
    <div data-blog-content>{renderBlogContent(post.content)}</div>
    <aside className="rm-citable-summary" style={{ marginTop: 22, marginBottom: 18 }}>
     <div className="rm-citable-summary-head">
      <span className="rm-citable-pill">
       {lang === "ru" ? "Научные публикации и клинический опыт (USMF / IBN)" : lang === "ua" ? "Наукові публікації та клінічний досвід (USMF / IBN)" : lang === "en" ? "Peer-Reviewed Research & Clinical Verification (USMF / IBN)" : "Notă clinică & Publicații științifice Dr. Igor Revenco (USMF / IBN)"}
      </span>
      <Link href={withLang("/dr-igor-revenco/", lang)} style={{ fontSize: 12.5, fontWeight: 700, color: "#075f9e" }}>
       {lang === "ru" ? "Профиль врача →" : lang === "ua" ? "Профіль лікаря →" : lang === "en" ? "Physician Profile →" : "Profil medic →"}
      </Link>
     </div>
     <blockquote style={{ margin: "4px 0 10px", fontStyle: "italic", color: "#1e3a5f" }}>
      {lang === "en"
       ? "„Accurate differential diagnosis combining clinical neurological examination with functional verification (EEG, REG RHEOTEST, EHO-EG, MRI/CT interpretation) prevents unnecessary medication and guides targeted neuro-rehabilitation.” (Dr. Igor Revenco, PhD in Neurosurgery, EANS Member)"
       : lang === "ru"
         ? "«Точная дифференциальная диагностика, сочетающая клинический неврологический осмотр с функциональной верификацией (ЭЭГ, РЭГ RHEOTEST, ЭХО-ЭГ, разбор МРТ/КТ), позволяет избежать избыточной медикаментозной нагрузки и подобрать щадящую нейрореабилитацию.» (Д-р Игорь Ревенко, д-р нейрохирургии, член EANS)"
         : lang === "ua"
           ? "«Точна диференціальна діагностика, що поєднує клінічний неврологічний огляд із функціональною верифікацією (ЕЕГ, РЕГ RHEOTEST, ЕХО-ЕГ, аналіз МРТ/КТ), дозволяє уникнути зайвого медикаментозного навантаження та підібрати щадну нейрореабілітацію.» (Д-р Ігор Ревенко, д-р нейрохірургії, член EANS)"
           : "„Diagnosticul diferențial riguros, care îmbină examenul clinic neurologic și neurochirurgical cu verificarea funcțională (EEG, REG RHEOTEST, EHO-EG, interpretarea RMN/CT), previne tratamentele empirice și permite o recuperare țintită și blândă.” (Dr. Igor Revenco, doctor în neurochirurgie USMF, membru EANS)"}
     </blockquote>
     <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.9rem" }}>
      <li style={{ marginBottom: 4 }}>
       <a href="https://doi.org/10.5281/zenodo.24532588" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: "#08234a" }}>
        {lang === "ru"
         ? "Монография USMF (2022, 158 с., 390 источников): Нейроэндокринная регуляция и последствия черепно-мозговой травмы (DOI 10.5281/zenodo.24532588)"
         : lang === "ua"
           ? "Монографія USMF (2022, 158 с., 390 джерел): Нейроендокринна регуляція та наслідки черепно-мозкової травми (DOI 10.5281/zenodo.24532588)"
           : lang === "en"
             ? "USMF Monograph (2022, 158 pp., 390 refs): Neuroendocrine Regulation in Craniocerebral Trauma (DOI 10.5281/zenodo.24532588)"
             : "Monografie USMF (2022, 158 pag., 390 referințe): Modificările neuroendocrine și recuperarea în traumatismul craniocerebral (DOI 10.5281/zenodo.24532588)"}
       </a>
      </li>
      <li>
       <a href="https://ibn.idsi.md/vizualizare_articol/224130" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: "#08234a" }}>
        {lang === "ru"
         ? "Клиническое исследование IBN / USMF (2024, ISSN 2345-1467): Адъювантная нейротерапия в детской неврологии (И. Ревенко, С. Хаджиу)"
         : lang === "ua"
           ? "Клінічне дослідження IBN / USMF (2024, ISSN 2345-1467): Ад’ювантна нейротерапія в дитячій неврології (І. Ревенко, С. Хаджіу)"
           : lang === "en"
             ? "IBN / USMF Clinical Study (2024, ISSN 2345-1467): Adjunctive Neurotherapy in Pediatric Neurology (I. Revenco, S. Hadjiu)"
             : "Studiu clinic IBN / USMF (2024, ISSN 2345-1467): Terapia adjuvantă în neuropediatrie (I. Revenco, S. Hadjiu)"}
       </a>
      </li>
     </ul>
    </aside>
    <div className="rm-blog-related-box" data-glass-card>
     <h2>
      {lang === "en"
       ? "Related Services & Guides at Revimed PLUS+"
       : lang === "ru"
         ? "Связанные услуги и статьи Revimed PLUS+"
         : lang === "ua"
           ? "Пов’язані послуги та статті Revimed PLUS+"
           : "Servicii și articole utile la Revimed PLUS+"}
     </h2>
     <div className="rm-quick-links-bar" style={{ marginTop: 10 }}>
      <Link href={withLang("/dr-igor-revenco/", lang)} className="btn btn-outline-primary btn-sm">
       Dr. Igor Revenco
      </Link>
      {getRelatedClinicalPagesForPost(post.slug, post.title, post.excerpt, lang, 6).map((cp) => (
       <Link key={cp.href} href={cp.href} className="btn btn-outline-primary btn-sm">
        {cp.label}
       </Link>
      ))}
      <Link href={withLang("/servicii/consultatii-neurologice/", lang)} className="btn btn-outline-primary btn-sm">
       {lang === "ru" ? "Невролог Кишинёв" : lang === "ua" ? "Невролог Кишинів" : lang === "en" ? "Neurology" : "Consultații neurologice"}
      </Link>
      <Link href={withLang("/servicii/consultatii-neurochirurgie/", lang)} className="btn btn-outline-primary btn-sm">
       {lang === "ru" ? "Нейрохирург" : lang === "ua" ? "Нейрохірург" : lang === "en" ? "Neurosurgery" : "Neurochirurgie"}
      </Link>
      <Link href={withLang("/servicii/fizioterapie-si-reabilitare/", lang)} className="btn btn-outline-primary btn-sm">
       {lang === "ru" ? "Физиотерапия" : lang === "ua" ? "Фізіотерапія" : lang === "en" ? "Physiotherapy" : "Fizioterapie"}
      </Link>
      <Link href={withLang("/preturi/", lang)} className="btn btn-outline-primary btn-sm">
       {text.prices}
      </Link>
      <Link href={withLang("/contact/", lang)} className="btn btn-primary btn-sm">
       {text.contact}
      </Link>
     </div>
     <ul style={{ marginTop: 14, marginBottom: 0, paddingLeft: 18 }}>
      {getRelatedBlogPostsForPost(post.slug, lang, 6).map((rel) => (
       <li key={rel.slug} style={{ marginBottom: 6 }}>
        <Link href={rel.href} style={{ color: "#075f9e", fontWeight: 600 }}>
         {rel.title}
        </Link>
       </li>
      ))}
     </ul>
    </div>
    <div style={{ marginTop: 24 }}>
     <Link href={blogPath} className="rm-back-link" aria-label={text.blog}>←</Link>
    </div>
   </ReadingCard></ContentSection>
  </>
 );
}

export function ContactTemplate({ lang }: { lang: Lang }) {
 const text = t(lang);
 const contact = getContact(lang);
 const hero = getContentBlock(lang, "contact", "hero");
 const contactPath = `${withLang("/contact", lang)}/`;

 return (
  <>
   <JsonLd data={breadcrumbJsonLd([
    { name: text.home, path: withLang("/", lang) },
    { name: text.contact, path: contactPath }
   ])} />
   <JsonLd data={contactPageJsonLd({
    name: hero?.title || text.contactTitle,
    description: hero?.text || text.contactSubtitle,
    path: contactPath
   })} />
   <PageHeading>
    <div>
     <p className="crumb">{text.home} / {text.contact}</p>
     <h1>{hero?.title || text.contactTitle}</h1>
     <p className="lead">{hero?.text || text.contactSubtitle}</p>
    </div>
   </PageHeading>

   <section className="rmSection contactModernSection">
    <div className="rmShell" style={{ marginBottom: 20 }}>
     <aside className="rm-citable-summary">
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{text.contact} · Revimed PLUS+ Chișinău (Ciocana)</span>
       <span className="rm-citable-date">Str. Mircea cel Bătrân 13/2, MD-2044 · 022 60 50 60</span>
      </div>
      <p style={{ margin: 0 }}>
       {lang === "en"
        ? "Contact & appointments for Revimed PLUS+ Medical Center in Chișinău: Address: Str. Mircea cel Bătrân 13/2, Ciocana sector, MD-2044 (GPS: 47.0477461, 28.8887469). Phone: 022 60 50 60 and +373 79 422 908 (WhatsApp available). Working hours: Monday - Friday 09:00 - 15:00. Public transport on Mircea cel Bătrân Blvd.: trolleybuses 12, 13, 23, 24, 26; buses 5, 23; minibuses 113, 191. Primary consultation with Dr. Igor Revenco: 500 MDL."
        : lang === "ru"
          ? "Контакты и запись в медицинский центр Revimed PLUS+ в Кишинёве: Адрес: сектор Чеканы, ул. Мирча чел Бэтрын 13/2, MD-2044 (GPS: 47.0477461, 28.8887469). Телефоны: 022 60 50 60 и +373 79 422 908 (доступен WhatsApp). График работы: Понедельник - Пятница 09:00 - 15:00. Общественный транспорт по бул. Мирча чел Бэтрын: троллейбусы 12, 13, 23, 24, 26; автобусы 5, 23; маршрутки 113, 191. Первичная консультация д-ра Игоря Ревенко: 500 MDL."
          : lang === "ua"
            ? "Контакти та запис до медичного центру Revimed PLUS+ у Кишиневі: Адреса: сектор Чокана, вул. Мірча чел Бетрин 13/2, MD-2044 (GPS: 47.0477461, 28.8887469). Телефони: 022 60 50 60 та +373 79 422 908 (доступний WhatsApp). Графік роботи: Понеділок - П’ятниця 09:00 - 15:00. Громадський транспорт по бул. Мірча чел Бетрин: тролейбуси 12, 13, 23, 24, 26; автобуси 5, 23; маршрутки 113, 191. Первинна консультація д-ра Ігоря Ревенка: 500 MDL."
            : "Date de contact și programări la Centrul Medical Revimed PLUS+ din Chișinău: Adresă: Str. Mircea cel Bătrân 13/2, sectorul Ciocana, MD-2044 (GPS: 47.0477461, 28.8887469). Telefoane recepție: 022 60 50 60 și +373 79 422 908 (inclusiv WhatsApp). Program de lucru: Luni - Vineri 09:00 - 15:00. Acces direct cu transportul public pe bd. Mircea cel Bătrân: troleibuzele 12, 13, 23, 24, 26, autobuzele 5, 23 și microbuzele 113, 191. Consultație primară Dr. Igor Revenco: 500 MDL."}
      </p>
     </aside>
    </div>
    <div className="rmShell contactModernGrid">
     <div className="contactPrimaryCard">
      <span className="contactBadge">Revimed PLUS+</span>
      <h2>{text.contact}</h2>
      <p className="contactIntro">{text.contactSubtitle}</p>

      <div className="contactInfoList">
       {contact.fixed_phone && (
        <a href={`tel:${contact.fixed_phone.replaceAll(" ", "")}`}>
         <IconVisual src="phone" alt="phone" className="contactSmallIcon" />
         <div><b>Fix</b><strong>{contact.fixed_phone}</strong></div>
        </a>
       )}
       {contact.phone && contact.phone.replaceAll(" ", "") !== contact.fixed_phone.replaceAll(" ", "") && (
        <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>
         <IconVisual src="iphone" alt="phone" className="contactSmallIcon" />
         <div><b>Mobil</b><strong>{contact.phone}</strong></div>
        </a>
       )}
       {contact.phone_alt && (
        <a href={`tel:${contact.phone_alt.replaceAll(" ", "")}`}>
         <IconVisual src="iphone" alt="phone" className="contactSmallIcon" />
         <div><b>Alt</b><strong>{contact.phone_alt}</strong></div>
        </a>
       )}
       {contact.email && (
        <a href={`mailto:${contact.email}`}>
         <IconVisual src="email" alt="email" className="contactSmallIcon" />
         <div><b>Email</b><strong>{contact.email}</strong></div>
        </a>
       )}
       {contact.address && (
        <div className="contactInfoStatic">
         <IconVisual src="marker" alt="address" className="contactSmallIcon" />
         <div><b>{lang === "en" ? "Address" : lang === "ru" ? "Адрес" : lang === "ua" ? "Адреса" : "Adresă"}</b><strong>{contact.address}</strong></div>
        </div>
       )}
      </div>

      <ContactActionsBar
       lang={lang}
       callLabel={text.callNow}
       mapLabel={text.openMap}
       fixedPhone={contact.fixed_phone}
       mobilePhone={contact.phone}
       altPhone={contact.phone_alt}
       mapEmbed={contact.map_embed}
       mapLink={contact.map_link}
      />
     </div>

     <aside className="contactSidePanel">
      <div className="contactMiniCard">
       <h3>{text.workHours}</h3>
       <p>{contact.hours_week}</p>
       <p>{contact.hours_weekend}</p>
      </div>

      <div className="contactMiniCard">
       <h3>{text.transport}</h3>
       <div className="transportModern rm-transport-list">
        {contact.trolleybus && (
         <div className="rm-transport-row">
          <IconVisual src="trolleybus" alt="trolleybus" className="contactSmallIcon" />
          <div>
           <b>{lang === "en" ? "Trolleybus" : lang === "ru" ? "Троллейбус" : lang === "ua" ? "Тролейбус" : "Troleibuz"}</b>
           <strong>{contact.trolleybus}</strong>
          </div>
         </div>
        )}
        {contact.bus && (
         <div className="rm-transport-row">
          <IconVisual src="bus" alt="bus" className="contactSmallIcon" />
          <div>
           <b>{lang === "en" ? "Bus" : lang === "ru" ? "Автобус" : lang === "ua" ? "Автобус" : "Autobuz"}</b>
           <strong>{contact.bus}</strong>
          </div>
         </div>
        )}
        {contact.tram && (
         <div className="rm-transport-row">
          <IconVisual src="taxi" alt="minibus" className="contactSmallIcon" />
          <div>
           <b>{lang === "en" ? "Minibus" : lang === "ru" ? "Маршрутка" : lang === "ua" ? "Маршрутка" : "Microbuz"}</b>
           <strong>{contact.tram}</strong>
          </div>
         </div>
        )}
       </div>
      </div>

      {(contact.image_one || contact.image_two) && (
       <ContactPhotoLightbox
        lang={lang}
        photos={[
         ...(contact.image_one && contact.image_one !== "/images/6.jpg"
          ? [{ src: toWebpSrc(contact.image_one), alt: "Revimed PLUS+" }]
          : []),
         ...(contact.image_two
          ? [{ src: toWebpSrc(contact.image_two), alt: "Revimed PLUS+: Localizare" }]
          : [])
        ]}
       />
      )}
     </aside>
    </div>
    <div className="rmShell" style={{ marginTop: 20, maxWidth: "min(1120px, 100%)", marginInline: "auto" }}>
     <article className="rm-seo-bento-shell" data-glass-card>
      <h2 style={{ marginTop: 0 }}>
       {lang === "en"
        ? "Location, Directions & Consultation Preparation — Ciocana, Chișinău"
        : lang === "ru"
          ? "Как добраться и подготовиться к приёму — Кишинёв, Чеканы"
          : lang === "ua"
            ? "Як дістатися та підготуватися до прийому — Кишинів, Чекани"
            : "Acces, localizare și pregătire pentru consultație — Chișinău, Ciocana"}
      </h2>
      <p style={{ maxWidth: "none", marginBottom: 16 }}>
       {lang === "en"
        ? "Revimed PLUS+ Medical Center is located on Str. Mircea cel Bătrân 13/2 (MD-2044, Ciocana sector, Chișinău), with convenient public transit access. Please bring any previous MRI, CT, X-ray images (CD/film) and medication lists for consultations with Dr. Igor Revenco."
        : lang === "ru"
          ? "Медицинский центр Revimed PLUS+ расположен в Кишинёве (сектор Чеканы, ул. Мирча чел Бэтрын 13/2, MD-2044) с удобным доступом на общественном транспорте. На приём к д-ру Игорю Ревенко желательно взять снимки/диски МРТ, КТ и список лекарств."
          : lang === "ua"
            ? "Медичний центр Revimed PLUS+ розташований у Кишиневі (сектор Чекани, вул. Мірча чел Бетрин 13/2, MD-2044). На прийом до д-ра Ігоря Ревенка бажано взяти знімки/диски МРТ, КТ та список ліків."
            : "Centrul Medical Revimed PLUS+ se află pe Str. Mircea cel Bătrân 13/2 (MD-2044, sectorul Ciocana, Chișinău), cu acces direct la transport public. Pentru consultațiile cu Dr. Igor Revenco, aduceți imaginile RMN/CT (CD sau film) și lista tratamentelor anterioare, dacă le aveți."}
      </p>
      <div className="rm-quick-links-bar">
       <Link href={withLang("/dr-igor-revenco/", lang)} className="btn btn-primary btn-sm">{lang === "ru" ? "Д-р Игорь Ревенко — профиль и публикации →" : lang === "ua" ? "Д-р Ігор Ревенко — профіль і публікації →" : lang === "en" ? "Dr. Igor Revenco — Profile & Publications →" : "Dr. Igor Revenco — Profil & Publicații →"}</Link>
       <Link href={lang === "ru" ? "/ru/meditsinskiy-tsentr-chekany-kishinev/" : "/centru-medical-ciocana-chisinau/"} className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Медцентр Чеканы" : lang === "ua" ? "Медцентр Чокана" : lang === "en" ? "Ciocana Medical Center" : "Centru Medical Ciocana"}</Link>
       <Link href={lang === "ru" ? "/ru/zapis-tseny-medtsentr-chekany-kishinev/" : "/programare-preturi-centru-medical-ciocana-chisinau/"} className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Запись без направления" : lang === "ua" ? "Запис без направлення" : lang === "en" ? "Book Without Referral" : "Programare fără trimitere"}</Link>
       <Link href={withLang("/servicii/consultatii-neurologice/", lang)} className="btn btn-outline-primary btn-sm">{lang === "ru" ? "Невролог Кишинёв" : lang === "ua" ? "Невролог Кишинів" : lang === "en" ? "Neurology" : "Consultații neurologice"}</Link>
       <Link href={withLang("/preturi/", lang)} className="btn btn-outline-primary btn-sm">{text.prices}</Link>
       <Link href="/intrebari/" className="btn btn-outline-primary btn-sm">FAQ</Link>
      </div>
     </article>
    </div>
   </section>
  </>
 );
}
