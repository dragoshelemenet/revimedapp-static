import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/hernie-de-disc-operatie-sau-fizioterapie-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/hernie-de-disc-operatie-sau-fizioterapie-chisinau/","ru":"/ru/gryzha-diska-operatsiya-ili-fizioterapiya-kishinev/","x-default":"/hernie-de-disc-operatie-sau-fizioterapie-chisinau/"},
  title: "Hernie de Disc Chișinău: Operație sau Fizio",
  description: "Hernie de disc în Chișinău: când se tratează cu fizioterapie (100 MDL) și când este necesară operația? Evaluare RMN la neurochirurg Dr. Igor Revenco (500 MDL). 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/hernie-de-disc-operatie-sau-fizioterapie-chisinau",
  "crumbLabel": "Hernie: operație sau fizioterapie",
  "h1": "Hernie de Disc: Când Se Tratează cu Fizioterapie și Când Este Necesară Operația?",
  "lead": "Analiză obiectivă a imaginilor RMN și a reflexelor neurologice în Ciocana, Chișinău: de ce majoritatea herniilor de disc răspund inițial la tratament conservator și care sunt semnele clare când se recomandă chirurgia.",
  "directAnswer": "Majoritatea herniilor de disc fără deficit motor progresiv sau sindrom de coadă de cal se tratează inițial conservator (fără operație) prin fizioterapie, medicație antiinflamatoare și kinetoterapie. La Revimed PLUS+ Chișinău (Ciocana, Str. Mircea cel Bătrân 13/2), evaluarea RMN la neurochirurgul Dr. Igor Revenco (membru EANS, 35+ ani experiență) costă 500 MDL, iar procedurile conservatoare pe 25 de aparate costă 100 MDL / 30 min. Urgențele chirurgicale (retenție urinară, paralizie bruscă) impun 112.",
  "introParagraph": "Întrebarea pacientului cu un RMN proaspăt de coloană este aproape mereu aceeași: am hernie de disc, trebuie neapărat operație sau se poate recupera cu fizioterapie? Răspunsul corect nu vine din dimensiunea în milimetri de pe foaie, ci din corelarea imaginilor RMN cu examenul neurologic clinic.",
  "symptomsHeading": "Criterii clinice: fizioterapie conservatoare vs. indicație chirurgicală",
  "symptoms": [
    "Tratament conservator (fizioterapie și kinetoterapie): durere lombară sau cervicală, sciatică fără pierderea forței musculare",
    "Evaluare neurochirurgicală de a doua opinie: hernie sau protruzie pe RMN cu durere persistentă peste 4-6 săptămâni",
    "Indicație chirurgicală relativă: durere radiculară severă care nu răspunde la un curs complet de tratament conservator",
    "Indicație urgentă (112 / spital): slăbiciune motorie progresivă (picior căzut), scăpare de obiecte din mână",
    "Urgență absolută (112): sindrom de coadă de cal cu retenție de urină, incontinență sau amorțeală perineală"
  ],
  "approachHeading": "De ce ajută o evaluare unică la neurolog și neurochirurg",
  "approachParagraphs": [
    "Avantajul pacienților la Revimed PLUS+ este evaluarea obiectivă de către Dr. Igor Revenco (doctor în neurochirurgie USMF, membru EANS, medic neurolog): dacă nu există compresie severă cu deficit motor, clinica dispune chiar pe loc de Amplipuls SMT, electroforeză medicamentoasă, laser, magnetoterapie și kinetoterapie.",
    "Astfel nu se pierde timp cu drumuri între un cabinet chirurgical și un centru de fizioterapie, iar dacă operația devine necesară, pacientul primește o indicație argumentată clar.",
    "Centrul lucrează în ambulatoriu, fără bloc operator propriu și fără servicii de urgență (pentru urgențe majore apelați 112)."
  ],
  "equipmentHeading": "Metode conservatoare folosite la Revimed PLUS+",
  "equipmentCards": [
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls SMT (100 MDL / 30 min)",
      "desc": "Reduce durerea radiculară și contractura paravertebrală."
    },
    {
      "slug": "aparat-electroforeza-medicamentoasa",
      "image": "/images/equipment/aparat-electroforeza-medicamentoasa.webp",
      "title": "Electroforeză medicamentoasă",
      "desc": "Transport local antiinflamator, fără injecții dureroase."
    },
    {
      "slug": "lampa-solux",
      "image": "/images/equipment/lampa-solux.webp",
      "title": "Lampă Solux",
      "desc": "Relaxare termică profundă a musculaturii lombare și cervicale."
    }
  ],
  "faqs": [
    {
      "q": "Orice hernie de disc se operează?",
      "a": "Nu. În absența unui deficit neurologic progresiv sau a sindromului de coadă de cal, ghidurile moderne recomandă tratamentul conservator (medicație, fizioterapie, kinetoterapie) ca primă linie."
    },
    {
      "q": "Ce aduc la consultația pentru hernie de disc?",
      "a": "Aduceți RMN-ul sau CT-ul pe CD sau film (nu doar concluzia scrisă), analizele recente și lista medicamentelor administrate."
    },
    {
      "q": "Cât costă evaluarea RMN și fizioterapia la Revimed PLUS+?",
      "a": "Consultația neurochirurgicală sau neurologică costă 500 MDL (repetată 400 MDL), iar ședința de fizioterapie cu aparat costă 100 MDL / 30 min."
    },
    {
      "q": "Când devine operația o urgență?",
      "a": "Când apare pierderea bruscă a controlului urinar sau al scaunului, amorțeală în zona perineală ori slăbiciune bruscă în picior. În aceste cazuri apelați imediat 112."
    },
    {
      "q": "Pot începe fizioterapia în aceeași zi?",
      "a": "Dacă medicul stabilește că nu există contraindicații sau semne chirurgicale urgente, planul conservator se poate iniția în aceeași clinică din Ciocana."
    },
    {
      "q": "Se fac operații de hernie de disc în clinică?",
      "a": "Nu. Revimed PLUS+ oferă consultații neurochirurgicale de evaluare, diagnostic funcțional și recuperare conservatoare ambulatorie."
    }
  ],
  "relatedLinks": [
    {
      "href": "/hernie-de-disc-chisinau/",
      "label": "Hernie de Disc Chișinău"
    },
    {
      "href": "/neurochirurg-ciocana-chisinau/",
      "label": "Neurochirurg Ciocana"
    },
    {
      "href": "/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau/",
      "label": "Neurolog sau Neurochirurg"
    },
    {
      "href": "/recuperare-medicala-ciocana-chisinau/",
      "label": "Recuperare Medicală Ciocana"
    },
    {
      "href": "/dureri-de-spate-ciocana-chisinau/",
      "label": "Dureri de Spate Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
