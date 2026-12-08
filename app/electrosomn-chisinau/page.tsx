import Link from "next/link";
import PageHeading from "@/components/PageHeading";
import LiteYouTubeEmbed from "@/components/LiteYouTubeEmbed";
import { ContentSection, ReadingCard } from "@/components/ContentLayout";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, makeMetadata, siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/electrosomn-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/electrosomn-chisinau/", ru: "/ru/elektroson-kishinev/", "x-default": "/electrosomn-chisinau/" },
 title: "Electrosomn & Transair TES Chișinău: Insomnie, Stres & Migrene",
 description:
  "Terapie prin Electrosomn (Electrosomn-3, 4T, 5) și stimulare transcraniană Transair TES în Chișinău la Revimed PLUS+. Proceduri blânde pentru insomnie, stres, migrene și distonie."
});

const faqs = [
 {
  q: "Este dureroasă procedura de Electrosomn sau Transair TES?",
  a: "Nu. Impulsurile electrice sunt de intensitate foarte mică și joasă frecvență (Electrosomn) sau 60–100 Hz (Transair TES), percepute ca o senzație blândă și relaxantă sub supraveghere medicală."
 },
 {
  q: "Câte ședințe de Electrosomn sunt recomandate și cât durează o ședință?",
  a: "Primele 2–3 ședințe de adaptare durează 20–30 de minute, crescând treptat în funcție de recomandarea medicului. Un curs complet cuprinde de regulă 5–12 ședințe stabilite individual. Tarif orientativ: 100 MDL / 30 min."
 },
 {
  q: "Care sunt contraindicațiile terapiei prin Electrosomn?",
  a: "Aplicarea oculo-mastoidiană este contraindicată în afecțiuni inflamatorii oculare acute (conjunctivită, blefarită, iridociclită), glaucom cu unghi închis, dezlipire de retină sau miopie severă (în aceste cazuri se utilizează doar aplicarea fronto-mastoidiană sau se alege altă procedură), precum și în dermatită pe locul electrozilor, arahnoidită posttraumatică severă sau HTA stadiul IIB–III decompensată."
 }
];

export default function ElectrosomnChisinauPage() {
 return (
  <>
   <JsonLd data={breadcrumbJsonLd([{ name: "Acasă", path: "/" }, { name: "Utilaj", path: "/utilaj/" }, { name: "Electrosomn Chișinău", path: "/electrosomn-chisinau/" }])} />
   <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalWebPage",
     datePublished: "2026-11-21",
     dateModified: "2026-11-21",
     lastReviewed: "2026-11-21", name: "Electrosomn și Transair TES Chișinău — Revimed PLUS+", url: absoluteUrl("/electrosomn-chisinau/"), about: { "@id": `${siteUrl}/#medical-clinic` }, reviewedBy: { "@id": `${siteUrl}/dr-igor-revenco/#physician` },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".rm-citable-summary"] },
      creator: { "@type": "Person", "@id": `${siteUrl}/dr-igor-revenco/#physician`, name: "Dr. Igor Revenco" }
     }} />
   <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "VideoObject",
     name: "Terapia Electrosomn în Chișinău (100 MDL / 30 min) — Tratament Insomnie, Stres & Migrene | Revimed PLUS+",
     description: "Prezentarea aparatului fizioterapeutic Electrosomn-5 (ES-10-5) la Centrul Medical Revimed PLUS+ din Chișinău (Ciocana): indicații, cum decurge ședința, Dr. Igor Revenco și prețuri 2026.",
     thumbnailUrl: absoluteUrl("/images/equipment/electrosomn-5-es-10-5.webp"),
     uploadDate: "2026-11-21T20:43:00+02:00",
     duration: "PT2M4S",
     contentUrl: "https://www.youtube.com/watch?v=6GGtiONz4pE",
     embedUrl: "https://www.youtube-nocookie.com/embed/6GGtiONz4pE",
     creator: { "@type": "Person", "@id": `${siteUrl}/dr-igor-revenco/#physician`, name: "Dr. Igor Revenco" },
     publisher: { "@id": `${siteUrl}/#medical-clinic` }
    }}
   />
   <PageHeading>
    <div>
     <p><Link href="/">Acasă</Link> / Electrosomn Chișinău</p>
     <h1>Electrosomn &amp; Transair TES în Chișinău: Terapie Blândă pentru Somn și Stres</h1>
     <p>Proceduri neinvazive de neurostimulare și relaxare a sistemului nervos central cu aparataj clinic dedicat (Electrosomn-3/4T/5, Transair, Bi-LENAR, MDM).</p>
    </div>
   </PageHeading>
   <ContentSection narrow>
    <ReadingCard>
     <div className="rm-trust-banner">
      <div className="rm-trust-banner-meta">
       <strong>Dr. Igor Revenco</strong> · Medic Neurolog & Neurochirurg · Membru EANS · 35+ ani · Luni - Vineri 09:00 - 15:00 · Ciocana
      </div>
      <div className="rm-trust-banner-actions">
       <a href="tel:022605060" className="btn btn-primary btn-sm">Sună: 022 60 50 60</a>
       <a href="https://wa.me/37379422908" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-whatsapp-soft">WhatsApp</a>
       <Link href="/preturi/" className="btn btn-outline-primary btn-sm">Prețuri (100 MDL)</Link>
      </div>
     </div>
     <aside
      className="rm-citable-summary"
      aria-label="Pe scurt - date cheie si preturi"
      style={{
       padding: "14px 18px",
       marginBottom: 18,
       borderRadius: 16,
       background: "rgba(240, 248, 255, 0.85)",
       borderLeft: "4px solid #0b8fd8",
       fontSize: 14.5,
       lineHeight: 1.58,
       color: "#0b2545"
      }}
     >
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6, marginBottom: 6, fontSize: 12.5, fontWeight: 700, color: "#075f9e" }}>
       <span>Pe scurt — date cheie și prețuri</span>
       <span>Actualizat medical: Noiembrie 2026</span>
      </div>
      <p style={{ margin: 0 }}>Terapia Electrosomn la Centrul Medical Revimed PLUS+ din Chișinău (Ciocana, Str. Mircea cel Bătrân 13/2) are tariful orientativ de 100 MDL / 30 min și se efectuează pe aparate medicale dedicate (Electrosomn-4T, Electrosomn-5, Transair TES, Bi-LENAR) după evaluare neurologică (500 MDL) cu Dr. Igor Revenco. Procedura este neinvazivă și recomandată pentru insomnie, stres cronic, migrene și distonie neurovegetativă. Programări: 022 60 50 60.</p>
     </aside>
     <h2>Prezentare video: Aparatul Electrosomn-5 la Revimed PLUS+ Chișinău</h2>
     <LiteYouTubeEmbed
      videoId="6GGtiONz4pE"
      title="Terapia Electrosomn în Chișinău (100 MDL / 30 min): Revimed PLUS+"
      priority
     />
     <h2>Indicații frecvente pentru Electrosomn și stimulare transcraniană</h2>
     <ul>
      <li>Insomnie funcțională, adormire dificilă, treziri nocturne și somn superficial;</li>
      <li>Stres cronic, suprasolicitare nervoasă, anxietate și epuizare (burnout);</li>
      <li>Migrene, cefalee de tensiune, sindrom astenic și distonie neurovegetativă;</li>
      <li>Hipertensiune arterială în stadii incipiente (I–IIA) pe fond de stres și ticuri/hiperexcitabilitate la copii și adolescenți;</li>
      <li>Recuperare neurologică blândă în completarea planului stabilit de medic.</li>
     </ul>
     <h2>Cum acționează terapia prin Electrosomn: cele 2 faze fiziologice</h2>
     <p>Spre deosebire de somniferele chimice care forțează sedarea și pot da somnolență reziduală sau dependență, terapia neurotropă prin Electrosomn (aparatele <strong>Electrosomn-3, Electrosomn-4T și Electrosomn-5 / ES-10-5</strong>) acționează în două faze naturale asupra structurilor subcorticale, hipotalamusului și sistemului limbic:</p>
     <ul>
      <li><strong>Faza 1 — Inhibiție și relaxare protectoare (în timpul procedurii):</strong> impulsurile dreptunghiulare de joasă frecvență și intensitate slabă induc o stare de liniștire profundă, ațipire sau somn fiziologic, cu normalizarea pulsului, a tensiunii arteriale și a tonusului vegetativ.</li>
      <li><strong>Faza 2 — Dez-inhibiție și activare funcțională (după procedură):</strong> la finalul ședinței apare o stare de prospețime, limpezime mentală, tonus vital crescut și capacitate de concentrare, iar seara adormirea naturală devine mai rapidă și mai profundă.</li>
     </ul>
     <h2>Diferența dintre Electrosomn și Transair TES (stimularea endorfinelor)</h2>
     <p>La Revimed PLUS+ dispunem atât de linia clasică <strong>Electrosomn (3, 4T, 5)</strong>, cât și de aparatele de electroanalgezie și stimulare transcraniană <strong>Transair-01P / 01S / 04 / 05, Etrans-1/2/3, Bi-LENAR și MDM-K</strong>. În timp ce Electrosomnul folosește frecvențe joase adaptate fazei de relaxare și somn (prin electrozi aplicați fronto-mastoidian sau oculo-mastoidian pe tampoane umezite), terapia <strong>Transair TES</strong> utilizează un regim selectiv de <strong>60–100 Hz</strong> care stimulează sinteza naturală de <strong>β-endorfine și serotonină</strong> în trunchiul cerebral — cu efect analgezic, anti-stres și vasocorector demonstrat clinic.</p>
     <h2>Protocolul ședinței și siguranța medicală (100 MDL / 30 min)</h2>
     <p>Primele 2–3 ședințe au rol de adaptare și durează <strong>20–30 de minute</strong>, după care durata crește la <strong>45–60 de minute</strong> în funcție de răspunsul pacientului. Înainte de începerea cursului, Dr. Igor Revenco verifică absența contraindicațiilor locale (afecțiuni inflamatorii oculare, glaucom, miopie severă sau dermatită facială — situații în care se evită montajul ocular sau se alege o altă procedură fizioterapeutică).</p>
     <h2>Întrebări frecvente: Electrosomn Chișinău</h2>
     {faqs.map((f) => (
      <details key={f.q} style={{ marginBottom: 10, padding: "12px 14px", borderRadius: 14, background: "rgba(240, 248, 255, 0.72)", border: "1px solid rgba(11, 143, 216, 0.16)" }}>
       <summary style={{ fontWeight: 700, color: "#08234a", cursor: "pointer" }}>{f.q}</summary>
       <p style={{ margin: "8px 0 0", color: "#334e68" }}>{f.a}</p>
      </details>
     ))}
     <div className="rm-quick-links-bar">
      <Link href="/utilaj/electrosomn-3/" className="btn btn-outline-primary btn-sm">Electrosomn-3</Link>
      <Link href="/utilaj/transair-01p-transair-05/" className="btn btn-outline-primary btn-sm">Transair TES</Link>
      <Link href="/fizioterapie-chisinau/" className="btn btn-outline-primary btn-sm">Fizioterapie Chișinău</Link>
      <Link href="/preturi/" className="btn btn-outline-primary btn-sm">Prețuri</Link>
      <Link href="/contact/" className="btn btn-primary btn-sm">Programare: 022 60 50 60</Link>
     </div>
    </ReadingCard>
   </ContentSection>
  </>
 );
}
