import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import { ContentSection, ReadingCard } from "@/components/ContentLayout";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, siteUrl } from "@/lib/seo";
import { revimedReviews } from "@/lib/revimedReviews";
import { getClusterMeshForClinicalPage } from "@/lib/topicClusterLinks";
import {
 detectClinicalDomain,
 getEnrichedDecisionTable,
 getEnrichedPreparationChecklist,
 getEnrichedRedFlagsNotice,
 getEnrichedInteractiveTool,
 getEnrichedResearchCitations,
 getEnrichedFaqs
} from "@/lib/clinicalConditionEnrichment";

 export type LocalLandingProps = {
 lang: "ro" | "ru";
 path: string;
 crumbLabel: string;
 h1: string;
 lead: string;
 directAnswer?: string;
 introParagraph: string;
 symptomsHeading: string;
 symptoms: string[];
 approachHeading: string;
 approachParagraphs: string[];
 equipmentHeading: string;
 equipmentCards: { slug: string; title: string; image: string; desc: string }[];
 customDecisionTable?: {
  heading: string;
  columns: string[];
  rows: string[][];
 };
 preparationChecklist?: {
  heading: string;
  steps: string[];
 };
 redFlagsNotice?: {
  heading: string;
  items: string[];
 };
 interactiveTool?: {
  href: string;
  label: string;
  desc: string;
 };
 researchCitations?: {
  year: string;
  title: string;
  source: string;
  url: string;
 }[];
 faqs: { q: string; a: string }[];
 relatedLinks: { href: string; label: string }[];
};

export default function LocalConditionLanding(p: LocalLandingProps) {
 const isRu = p.lang === "ru";
 const cleanPath = p.path.replace(/\/+$/, "");
 const homePath = isRu ? "/ru/" : "/";
 const homeLabel = isRu ? "Главная" : "Acasă";
 const utilajBase = isRu ? "/ru/utilaj/" : "/utilaj/";
 const doctorHref = isRu ? "/ru/dr-igor-revenco/" : "/dr-igor-revenco/";
 const pricesHref = isRu ? "/ru/preturi/" : "/preturi/";
 const contactHref = isRu ? "/ru/contact/" : "/contact/";
 const clusterMesh = getClusterMeshForClinicalPage(
  cleanPath,
  p.h1,
  p.lead,
  p.lang,
  p.relatedLinks.map((rl) => rl.href)
 );
 const domain = detectClinicalDomain(cleanPath, p.h1);
 const decisionTable = getEnrichedDecisionTable(p, domain);
 const prepChecklist = getEnrichedPreparationChecklist(p, domain);
 const redFlags = getEnrichedRedFlagsNotice(p, domain);
 const interactiveTool = getEnrichedInteractiveTool(p, domain);
 const researchCitations = getEnrichedResearchCitations(p, domain);
 const allFaqs = getEnrichedFaqs(p);

 return (
  <>
   <JsonLd
    data={breadcrumbJsonLd([
     { name: homeLabel, path: homePath },
     { name: p.crumbLabel, path: `${cleanPath}/` }
    ])}
   />
   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "MedicalWebPage",
     "@id": `${absoluteUrl(`${cleanPath}/`)}#webpage`,
     name: p.h1,
     description: p.lead,
     url: absoluteUrl(`${cleanPath}/`),
     inLanguage: isRu ? "ru" : "ro",
     datePublished: "2026-11-21",
     dateModified: "2026-12-08",
     lastReviewed: "2026-12-08",
     medicalAudience: "Patient",
     specialty: ["Neurology", "PhysicalTherapy"],
     isPartOf: { "@id": `${siteUrl}/#website` },
     provider: { "@id": `${siteUrl}/#medical-clinic` },
     speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".rm-citable-summary"]
     },
     about: { "@id": `${siteUrl}/#medical-clinic` },
     reviewedBy: { "@id": `${siteUrl}/dr-igor-revenco/#physician` },
     author: { "@id": `${siteUrl}/dr-igor-revenco/#physician` },
     mainEntity: {
      "@type": "MedicalCondition",
      "@id": `${absoluteUrl(`${cleanPath}/`)}#condition`,
      name: p.crumbLabel,
      description: p.lead,
      ...(p.symptoms?.length
       ? {
          signOrSymptom: p.symptoms.slice(0, 4).map((s) => ({
           "@type": "MedicalSignOrSymptom",
           name: s.replace(/[;.]+$/, "")
          }))
         }
       : {}),
      ...(p.equipmentCards?.length
       ? {
          possibleTreatment: p.equipmentCards.map((eq) => ({
           "@type": "MedicalTherapy",
           name: eq.title,
           url: absoluteUrl(`${utilajBase}${eq.slug}/`)
          }))
         }
       : {})
     },
     ...(researchCitations.length
      ? {
         citation: researchCitations.map((c) => ({
          "@type": "ScholarlyArticle",
          name: c.title,
          datePublished: c.year,
          url: c.url,
          author: { "@id": `${siteUrl}/dr-igor-revenco/#physician`, "@type": "Person", name: "Dr. Igor Revenco" }
         }))
        }
      : {})
    }}
   />
   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "FAQPage",
     mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
     }))
    }}
   />

   <PageHeading>
    <div>
     <p>
      <Link href={homePath}>{homeLabel}</Link> / {p.crumbLabel}
     </p>
     <h1>{p.h1}</h1>
     <p>{p.lead}</p>
    </div>
   </PageHeading>

   <ContentSection narrow>
    <ReadingCard>
     <div className="rm-trust-banner">
      <div className="rm-trust-banner-meta">
       <strong>Dr. Igor Revenco</strong> ·{" "}
       {isRu
        ? "Невролог и нейрохирург · Член EANS · 35+ лет опыта · Пн-Пт 09:00-15:00 · Чеканы"
        : "Medic Neurolog & Neurochirurg · Membru EANS · 35+ ani · Luni-Vineri 09:00-15:00 · Ciocana"}
      </div>
      <div className="rm-trust-banner-actions">
       <a href="tel:022605060" className="btn btn-primary btn-sm">
        {isRu ? "Позвонить: 022 60 50 60" : "Sună: 022 60 50 60"}
       </a>
       <a
        href="https://wa.me/37379422908"
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm btn-whatsapp-soft"
       >
        WhatsApp
       </a>
       <Link href={pricesHref} className="btn btn-outline-primary btn-sm">
        {isRu ? "Цены (96 услуг)" : "Prețuri (96)"}
       </Link>
       <Link
        href={isRu ? "/ru/aplicatii/teste-si-instrumente/screening-neurologic/" : "/aplicatii/teste-si-instrumente/screening-neurologic/"}
        className="btn btn-outline-primary btn-sm"
       >
        {isRu ? "Тест 2 мин →" : "Test 2 min →"}
       </Link>
      </div>
     </div>

     <div className="rm-kpi-strip" aria-label={isRu ? "Ключевые показатели клиники" : "Indicatori cheie Revimed PLUS+"}>
      <div className="rm-kpi-card">
       <strong>500 / 400 MDL</strong>
       <span>{isRu ? "Невролог · Нейрохирург" : "Neurolog · Neurochirurg"}</span>
      </div>
      <div className="rm-kpi-card">
       <strong>100 MDL · 25</strong>
       <span>{isRu ? "Процедуры 30 мин · аппаратов" : "Proceduri 30 min · aparate medicale"}</span>
      </div>
      <div className="rm-kpi-card">
       <strong>35+ {isRu ? "лет · EANS" : "ani · EANS"}</strong>
       <span>{isRu ? "Д-р Игорь Ревенко · Чеканы" : "Dr. Igor Revenco · Ciocana"}</span>
      </div>
     </div>

     <aside className="rm-citable-summary" aria-label={isRu ? "Краткий ответ и цены" : "Pe scurt: date cheie și prețuri"}>
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">{isRu ? "Кратко: ключевые факты" : "Pe scurt: date cheie Revimed PLUS+"}</span>
       <span className="rm-citable-date">{isRu ? "Обновлено: Ноябрь 2026" : "Actualizat medical: Noiembrie 2026"}</span>
      </div>
      <p style={{ margin: 0 }}>
       {p.directAnswer ||
        (isRu
         ? `В медицинском центре Revimed PLUS+ (Кишинёв, Чеканы, ул. Мирча чел Бэтрын 13/2) первичный приём невролога стоит 500 MDL (повторный 400 MDL), нейрохирурга 500 MDL (повторный 400 MDL), а процедуры из раздела лечебных методов (Электросон, Амплипульс, Электрофорез) стоят 100 MDL / 30 мин. Приём ведёт д-р Игорь Ревенко (35+ лет опыта, член EANS). Запись: 022 60 50 60.`
         : `La Centrul Medical Revimed PLUS+ din Chișinău (Ciocana, Str. Mircea cel Bătrân 13/2), consultația primară la neurolog costă 500 MDL (repetată 400 MDL), la neurochirurg 500 MDL (repetată 400 MDL), iar procedurile din lista de metode curative (Electrosomn, Amplipuls, Electroforeză) costă 100 MDL / 30 min. Consultațiile sunt realizate de Dr. Igor Revenco (35+ ani experiență, membru EANS). Programări: 022 60 50 60.`)}
      </p>
     </aside>

     <p>{p.introParagraph}</p>

     <h2>{p.symptomsHeading}</h2>
     <ul>
      {p.symptoms.map((s) => (
       <li key={s}>{s}</li>
      ))}
     </ul>

     <h2>{p.approachHeading}</h2>
     {p.approachParagraphs.map((para) => (
      <p key={para}>{para}</p>
     ))}

     <h2>{p.equipmentHeading}</h2>
     <div className="rm-home-services-grid" style={{ marginBottom: 22 }}>
      {p.equipmentCards.map((eq, eqIdx) => (
       <Link
        key={eq.slug}
        href={`${utilajBase}${eq.slug}/`}
        className="rm-home-service-card"
        data-glass-card
       >
        <img
         src={eq.image}
         alt={`${eq.title}: Revimed PLUS+`}
         width={480}
         height={360}
         loading={eqIdx === 0 ? "eager" : "lazy"}
         fetchPriority={eqIdx === 0 ? "high" : "auto"}
         decoding="async"
         style={{ width: "100%", height: 130, objectFit: "cover", borderRadius: 12, marginBottom: 6 }}
        />
        <h3>{eq.title}</h3>
        <p>{eq.desc}</p>
       </Link>
      ))}
     </div>

     <h2>{isRu ? "Ориентировочная стоимость курса (2026)" : "Cost estimativ transparent (2026)"}</h2>
     <div className="rm-price-advantage-grid">
      <div className="rm-price-adv-card">
       <span className="rm-adv-tag">{isRu ? "Консультация" : "Consultație"}</span>
       <strong>500 / 400 MDL</strong>
       <span>{isRu ? "Первичный приём 500 MDL · Повторный 400 MDL (ниже среднего по Кишинёву 600-650 MDL)" : "Consultație primară 500 MDL · Repetată 400 MDL (sub media din Chișinău 600-650 MDL)"}</span>
      </div>
      <div className="rm-price-adv-card">
       <span className="rm-adv-tag">{isRu ? "Курс 5 сеансов" : "Curs 5 ședințe"}</span>
       <strong>500 MDL</strong>
       <span>{isRu ? "5 процедур Электросна / Амплипульса / лазера (по 100 MDL / 30 мин)" : "5 proceduri Electrosomn / Amplipuls / laser (100 MDL / 30 min)"}</span>
      </div>
      <div className="rm-price-adv-card">
       <span className="rm-adv-tag">{isRu ? "Курс 10 сеансов" : "Curs 10 ședințe"}</span>
       <strong>1000 MDL</strong>
       <span>{isRu ? "Курс из 10 аппаратных процедур (100 MDL / 30 мин) · Лечебный массаж 200 MDL" : "Curs de 10 proceduri aparat (100 MDL / 30 min) · Masaj terapeutic 60 min: 200 MDL"}</span>
      </div>
     </div>

     <details
      style={{
       marginBottom: 14,
       padding: "12px 14px",
       borderRadius: 14,
       background: "rgba(240, 248, 255, 0.72)",
       border: "1px solid rgba(11, 143, 216, 0.16)"
      }}
     >
      <summary style={{ fontWeight: 700, color: "#08234a", cursor: "pointer", fontSize: "1.08rem" }}>
       {decisionTable.heading}
      </summary>
      <div className="rm-decision-table-wrap" style={{ marginTop: 12 }}>
       <table className="rm-decision-table">
        <thead>
         <tr>
          {decisionTable.columns.map((col) => (
           <th key={col}>{col}</th>
          ))}
         </tr>
        </thead>
        <tbody>
         {decisionTable.rows.map((row, rIdx) => (
          <tr key={rIdx} style={rIdx < decisionTable.rows.length - 1 ? { borderBottom: "1px solid rgba(11, 143, 216, 0.14)" } : undefined}>
           {row.map((cell, cIdx) => (
            <td key={cIdx} style={{ padding: "10px 12px" }}>
             {cIdx === 0 ? <strong>{cell}</strong> : cell}
            </td>
           ))}
          </tr>
         ))}
        </tbody>
       </table>
      </div>
     </details>

     <details
      style={{
       marginBottom: 20,
       padding: "12px 14px",
       borderRadius: 14,
       background: "rgba(240, 248, 255, 0.72)",
       border: "1px solid rgba(11, 143, 216, 0.16)"
      }}
     >
      <summary style={{ fontWeight: 700, color: "#08234a", cursor: "pointer", fontSize: "1.08rem" }}>
       {prepChecklist.heading}
      </summary>
      <ol style={{ paddingLeft: 20, marginTop: 10, marginBottom: 4 }}>
       {prepChecklist.steps.map((step) => (
        <li key={step} style={{ marginBottom: 6 }}>{step}</li>
       ))}
      </ol>
     </details>

     <aside
      className="rm-citable-summary"
      style={{ borderLeft: "4px solid #d97706", marginBottom: 20 }}
      aria-label={redFlags.heading}
     >
      <strong style={{ display: "block", marginBottom: 6, color: "#92400e" }}>{redFlags.heading}</strong>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
       {redFlags.items.map((item) => (
        <li key={item} style={{ marginBottom: 4 }}>{item}</li>
       ))}
      </ul>
     </aside>

     <div className="rm-citable-summary" style={{ marginBottom: 22 }}>
      <p style={{ margin: "0 0 10px" }}>{interactiveTool.desc}</p>
      <Link href={interactiveTool.href} className="btn btn-outline-primary btn-sm">
       {interactiveTool.label}
      </Link>
     </div>

     <h2>{isRu ? "Отзывы пациентов Revimed PLUS+ (Google Maps)" : "Recenzii reale ale pacienților (Google Maps)"}</h2>
     <div className="rm-home-services-grid" style={{ marginBottom: 22 }}>
      {(isRu
       ? [
          { name: "R. R.", text: "Место, где тебя действительно слышат. Д-р Игорь Ревенко внимательный и терпеливый специалист, подробно объяснил каждый шаг лечения." },
          { name: "I. B.", text: "Профессионализм, чуткость и заметный результат! Д-р Ревенко отличный специалист по проблемам позвоночника, индивидуальный план помог даже при грыже диска." },
          { name: "D. T.", text: "Очень опытный невролог. Для нашей семьи это врач, который реально помог детям нормально развиваться и чувствовать себя уверенно." }
         ]
       : revimedReviews.slice(0, 3)
      ).map((rev) => (
       <blockquote
        key={rev.name}
        className="rm-home-service-card"
        data-glass-card
        style={{ margin: 0 }}
       >
        <span className="rm-home-service-badge">★★★★★ · Google</span>
        <p style={{ fontStyle: "italic" }}>„{rev.text}”</p>
        <footer style={{ fontSize: 12.5, fontWeight: 700, color: "#075f9e" }}>{rev.name}</footer>
       </blockquote>
      ))}
     </div>

     {researchCitations.length > 0 && (
      <aside
       className="rm-citable-summary"
       style={{ marginBottom: 22 }}
       aria-label={isRu ? "Публикации д-ра Игоря Ревенко по теме" : "Publicații ale Dr. Igor Revenco pe această temă"}
      >
       <div className="rm-citable-summary-head">
        <span className="rm-citable-pill">
         {isRu ? "Публикации д-ра Игоря Ревенко (USMF / IBN)" : "Publicații Dr. Igor Revenco (USMF / IBN)"}
        </span>
        <Link href={doctorHref} style={{ fontSize: 12.5, fontWeight: 700, color: "#075f9e" }}>
         {isRu ? "Профиль врача →" : "Profil medic →"}
        </Link>
       </div>
       <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
        {researchCitations.map((cit) => (
         <li key={cit.url} style={{ marginBottom: 6, fontSize: "0.92rem", lineHeight: 1.5 }}>
          <a href={cit.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: "#08234a" }}>
           {cit.title}
          </a>{" "}
          <span style={{ color: "#486581" }}>
           ({cit.year}, {cit.source})
          </span>
         </li>
        ))}
       </ul>
      </aside>
     )}

     <h2>{isRu ? "Частые вопросы пациентов" : "Întrebări frecvente ale pacienților"}</h2>
     {allFaqs.map((f) => (
      <details
       key={f.q}
       style={{
        marginBottom: 10,
        padding: "12px 14px",
        borderRadius: 14,
        background: "rgba(240, 248, 255, 0.72)",
        border: "1px solid rgba(11, 143, 216, 0.16)"
       }}
      >
       <summary style={{ fontWeight: 700, color: "#08234a", cursor: "pointer" }}>{f.q}</summary>
       <p style={{ margin: "8px 0 0", color: "#334e68" }}>{f.a}</p>
      </details>
     ))}

     {clusterMesh.blogGuides.length > 0 && (
      <aside
       className="rm-citable-summary"
       style={{ marginTop: 20, marginBottom: 18 }}
       aria-label={isRu ? "Клинические статьи и руководства по теме" : "Ghiduri clinice și articole medicale pe această temă"}
      >
       <div className="rm-citable-summary-head">
        <span className="rm-citable-pill">
         {isRu ? "Клинические статьи и руководства по теме" : "Ghiduri clinice și articole pe această temă"}
        </span>
        <Link href={isRu ? "/ru/blog/" : "/blog/"} style={{ fontSize: 12.5, fontWeight: 700, color: "#075f9e" }}>
         {isRu ? "Все статьи →" : "Toate articolele →"}
        </Link>
       </div>
       <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
        {clusterMesh.blogGuides.map((bg) => (
         <li key={bg.href} style={{ marginBottom: 6, fontSize: "0.93rem", lineHeight: 1.5 }}>
          <Link href={bg.href} style={{ fontWeight: 600, color: "#075f9e" }}>
           {bg.title}
          </Link>
         </li>
        ))}
       </ul>
      </aside>
     )}

     <div className="rm-quick-links-bar" style={{ marginTop: 22 }}>
      <Link href={doctorHref} className="btn btn-outline-primary btn-sm">
       {isRu ? "Д-р Игорь Ревенко" : "Dr. Igor Revenco"}
      </Link>
      {p.relatedLinks.map((rl) => (
       <Link key={rl.href} href={rl.href} className="btn btn-outline-primary btn-sm">
        {rl.label}
       </Link>
      ))}
      {clusterMesh.siblingPages.map((sp) => (
       <Link key={sp.href} href={sp.href} className="btn btn-outline-primary btn-sm">
        {sp.label}
       </Link>
      ))}
      <Link href={contactHref} className="btn btn-primary btn-sm">
       {isRu ? "Записаться на приём" : "Programare & Hartă"}
      </Link>
     </div>
    </ReadingCard>
   </ContentSection>
  </>
 );
}
