import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/recuperare-medicala-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/recuperare-medicala-ciocana-chisinau/","ru":"/ru/meditsinskaya-reabilitatsiya-chekany-kishinev/","x-default":"/recuperare-medicala-ciocana-chisinau/"},
  title: "Recuperare Medicală Ciocana, Chișinău: Kineto",
  description: "Centru de recuperare medicală și kinetoterapie în Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): 25 aparate fizioterapie 100 MDL, masaj 200 MDL, kinetoterapie 250 MDL."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/recuperare-medicala-ciocana-chisinau",
  "crumbLabel": "Recuperare Medicală Ciocana",
  "h1": "Recuperare Medicală și Kinetoterapie în Ciocana, Chișinău (Maturi și Copii)",
  "lead": "Centru de reabilitare pentru maturi și copii în Ciocana sub supravegherea medicului neurolog și neurochirurg Dr. Igor Revenco: 25 de aparate medicale (100 MDL / 30 min), kinetoterapie (250 MDL) și masaj terapeutic (200 MDL).",
  "directAnswer": "La Revimed PLUS+ din sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2), recuperarea medicală îmbină consultul neurologului/neurochirurgului (500 MDL primar, 400 MDL repetat) cu 25 de aparate de fizioterapie la 100 MDL / 30 min (curs 5 ședințe 500 MDL, 10 ședințe 1000 MDL), masaj terapeutic 200 MDL / 60 min și kinetoterapie 250 MDL. Programări fără trimitere: 022 60 50 60.",
  "introParagraph": "Spre deosebire de sălile simple de exerciții, un program sigur de recuperare medicală după hernie de disc, blocaj acut de spate, AVC sau intervenții chirurgicale începe cu examinarea neurologică a reflexelor, forței și imaginilor RMN. În Ciocana, pe bd. Mircea cel Bătrân 13/2, diagnosticul și procedurile se fac în aceeași clădire.",
  "symptomsHeading": "Indicații frecvente pentru recuperare medicală în Ciocana",
  "symptoms": [
    "Recuperare conservatoare în hernie de disc, protruzii lombare/cervicale și sciatică",
    "Reabilitare post-operatorie a coloanei vertebrale și recuperare post-traumatică",
    "Recuperare neuro-motorie după AVC (accident vascular cerebral) în fază ambulatorie",
    "Dureri articulare, gonartroză, coxartroză, periartrită scapulo-humerală și tendinite",
    "Tulburări de postură și scolioză la maturi și copii, kinetoterapie și fizioterapie"
  ],
  "approachHeading": "Avantajul recuperării coordonate de medic specialist",
  "approachParagraphs": [
    "Fiecare program de reabilitare este alcătuit de Dr. Igor Revenco (35+ ani experiență, doctor în neurochirurgie USMF, membru EANS), adaptat vârstei, toleranței și eventualelor contraindicații.",
    "Baza clinicii include 25 de aparate medicale (Amplipuls SMT, electroforeză medicamentoasă, magnetoterapie, laser Spectr-LC, ultrasunete, Electrosomn, Transair TES, Lampa Solux) la 100 MDL / 30 min, completate cu masaj terapeutic (200 MDL / 60 min) și kinetoterapie (250 MDL).",
    "Recuperarea este ambulatorie, pe baza programării (Luni - Vineri, 09:00 - 15:00). Pentru urgențe neurologice sau post-traumatice acute apelați 112."
  ],
  "equipmentHeading": "Aparatură și terapii de recuperare în Ciocana",
  "equipmentCards": [
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls-5 (100 MDL / 30 min)",
      "desc": "Curenți modulați pentru decontracturare și dureri radiculare."
    },
    {
      "slug": "aparat-electroforeza-medicamentoasa",
      "image": "/images/equipment/aparat-electroforeza-medicamentoasa.webp",
      "title": "Electroforeză medicamentoasă",
      "desc": "Administrare locală nedureroasă a preparatelor prescrise."
    },
    {
      "slug": "lampa-solux",
      "image": "/images/equipment/lampa-solux.webp",
      "title": "Lampă Solux & Termoterapie",
      "desc": "Pregătirea musculaturii înainte de masaj și kinetoterapie."
    }
  ],
  "faqs": [
    {
      "q": "Cât costă fizioterapia și kinetoterapia în Ciocana la Revimed PLUS+?",
      "a": "O ședință de fizioterapie cu aparat costă 100 MDL / 30 min (curs de 5 ședințe: 500 MDL; 10 ședințe: 1000 MDL). Masajul terapeutic de 60 min costă 200 MDL, iar kinetoterapia 250 MDL."
    },
    {
      "q": "Prin ce diferă recuperarea la Revimed PLUS+ față de un cabinet obișnuit de masaj sau fitness?",
      "a": "Planul este stabilit și monitorizat de un medic neurolog și neurochirurg cu peste 35 de ani de experiență, pe baza RMN/CT și a 25 de aparate medicale de fizioterapie, la tarife publice transparente."
    },
    {
      "q": "Oferiți recuperare pentru maturi și copii?",
      "a": "Da. Avem protocoale adaptate atât pentru adulți (spate, articulații, recuperare post-AVC), cât și pentru copii și adolescenți (postură, scolioză, neuro-recuperare)."
    },
    {
      "q": "Pot veni cu recomandare de la alt medic reabilitolog sau ortoped?",
      "a": "Da. Puteți efectua cursul recomandat de medicul dumneavoastră sau puteți programa o evaluare inițială la 500 MDL."
    },
    {
      "q": "Câte ședințe sunt necesare de obicei?",
      "a": "De regulă 5 până la 10 ședințe, în funcție de vechimea afecțiunii și răspunsul organismului."
    },
    {
      "q": "Cum mă programez în Ciocana?",
      "a": "Telefonic la 022 60 50 60 sau +373 79 422 908, Luni - Vineri 09:00 - 15:00, Str. Mircea cel Bătrân 13/2."
    }
  ],
  "relatedLinks": [
    {
      "href": "/fizioterapie-ciocana-chisinau/",
      "label": "Fizioterapie Ciocana"
    },
    {
      "href": "/kinetoterapie-chisinau/",
      "label": "Kinetoterapie Chișinău"
    },
    {
      "href": "/masaj-terapeutic-chisinau/",
      "label": "Masaj Terapeutic (200 MDL)"
    },
    {
      "href": "/dureri-de-spate-ciocana-chisinau/",
      "label": "Dureri de Spate Ciocana"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru Medical Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
