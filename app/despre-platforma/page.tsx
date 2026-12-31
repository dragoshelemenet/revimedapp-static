import PageHeading from "@/components/PageHeading";
import { JsonLd, absoluteUrl, breadcrumbJsonLd, makeMetadata, siteUrl } from "@/lib/seo";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/despre-platforma",
 localized: false,
 title: "Despre platforma digitală Revimed PLUS+",
 description: "Cum a fost construită platforma digitală revimed.site în 4 limbi, cu ghiduri medicale, pagini de investigații și aplicații informative pentru pacienții din Chișinău."
});

export default function AboutPlatformPage() {
 return (
  <>
   <JsonLd
    data={breadcrumbJsonLd([
     { name: "Acasă", path: "/" },
     { name: "Despre platformă", path: "/despre-platforma/" }
    ])}
   />
   <JsonLd
    data={{
     "@context": "https://schema.org",
     "@type": "WebPage",
     name: "Despre platforma digitală Revimed PLUS+",
     url: absoluteUrl("/despre-platforma/"),
     publisher: { "@id": `${siteUrl}/#medical-clinic` }
    }}
   />
   <PageHeading>
    <div>
     <p className="crumb">Acasă / Despre platformă</p>
     <h1>Despre platforma digitală Revimed PLUS+</h1>
     <p className="lead">
      Cum am structurat site-ul clinicii din Chișinău ca pacienții să găsească rapid specialitățile, investigațiile și programările în patru limbi.
     </p>
    </div>
   </PageHeading>

   <section className="rmSection legalSection">
    <article className="rmShell legalCard" data-glass-card>
     <aside className="rm-citable-summary" style={{ marginBottom: 20 }}>
      <div className="rm-citable-summary-head">
       <span className="rm-citable-pill">Platformă medicală multilingvă</span>
       <span className="rm-citable-date">S.R.L. REVIMED PLUS · Chișinău</span>
      </div>
      <p style={{ margin: 0 }}>
       Site-ul revimed.site a fost dezvoltat pe o arhitectură statică Next.js pentru a oferi pacienților din Chișinău și din diasporă acces rapid la informații despre neurologie, neurochirurgie, fizioterapie și investigații EEG sau REG.
      </p>
     </aside>

     <h2>Ce am construit pe revimed.site</h2>
     <p>
      Când un pacient caută un neurolog, o investigație EEG sau recuperare după AVC în Chișinău, nu are răbdare cu pagini lente sau meniuri complicate. Site-ul a fost refăcut de la zero împreună cu studioul WSOD.PROD ca să se deschidă instant pe telefon și să păstreze clară distincția dintre informarea medicală și consultația reală din clinică.
     </p>

     <details open style={{ margin: "18px 0", padding: "14px 18px", border: "1px solid rgba(15,23,42,0.12)", borderRadius: 12 }}>
      <summary style={{ fontWeight: 700, cursor: "pointer" }}>Structură în 4 limbi (RO, RU, EN și UA)</summary>
      <p style={{ marginTop: 10 }}>
       Toate paginile principale de servicii, investigații și contact sunt organizate curat în română, rusă, engleză și ucraineană, cu legături hreflang corecte și adrese canonice separate, astfel încât fiecare pacient să citească în limba lui fără pagini duplicate.
      </p>
     </details>

     <details style={{ margin: "18px 0", padding: "14px 18px", border: "1px solid rgba(15,23,42,0.12)", borderRadius: 12 }}>
      <summary style={{ fontWeight: 700, cursor: "pointer" }}>Ghiduri medicale și secțiune de aplicații informative</summary>
      <p style={{ marginTop: 10 }}>
       Pe lângă prezentarea clinicii de pe bd. Mircea cel Bătrân 13/2, platforma include articole explicative despre durerile de spate, amețeli, reoencefalografie, recuperare post-AVC și o secțiune dedicată de instrumente informative, cu politici stricte de confidențialitate și consimțământ.
      </p>
     </details>

     <details style={{ margin: "18px 0", padding: "14px 18px", border: "1px solid rgba(15,23,42,0.12)", borderRadius: 12 }}>
      <summary style={{ fontWeight: 700, cursor: "pointer" }}>SEO tehnic, date structurate MedicalClinic și transparență</summary>
      <p style={{ marginTop: 10 }}>
       Platforma folosește export static rapid, date structurate JSON-LD cu identitatea legală S.R.L. REVIMED PLUS (IDNO 1011600011964), sitemap generat automat și fișier llms.txt pentru indexare curată în Google și în motoarele de căutare AI.
      </p>
     </details>

     <p style={{ marginTop: 24 }}>
      Dezvoltarea web, arhitectura tehnică și optimizarea SEO pentru revimed.site sunt realizate împreună cu echipa{" "}
      <a href="https://wsod.cloud/" style={{ fontWeight: 700, textDecoration: "underline" }}>wsod.cloud</a>.
     </p>
    </article>
   </section>
  </>
 );
}
