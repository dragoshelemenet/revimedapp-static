import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/fizioterapie-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/fizioterapie-ciocana-chisinau/", ru: "/ru/fizioterapiya-chekany-kishinev/", "x-default": "/fizioterapie-ciocana-chisinau/" },
 title: "Fizioterapie Ciocana, Chișinău: 100 MDL",
 description: "Centru de fizioterapie, kinetoterapie, masaj terapeutic și recuperare medicală în Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): 25 aparate 100 MDL / 30 min, kinetoterapie 250 MDL. 022 60 50 60."
});

export default function FizioterapieCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/fizioterapie-ciocana-chisinau"
   crumbLabel="Fizioterapie Ciocana"
   h1="Fizioterapie, Kinetoterapie și Masaj Terapeutic în Sectorul Ciocana, Chișinău"
   lead="Centru medical de recuperare pentru maturi și copii pe bd. Mircea cel Bătrân 13/2 (Ciocana): 25 de aparate de fizioterapie la 100 MDL / 30 min, masaj terapeutic 200 MDL și kinetoterapie 250 MDL, sub coordonarea neurologului și neurochirurgului Dr. Igor Revenco."
   directAnswer="Centrul Medical Revimed PLUS+ este situat în sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2, MD-2044). Cele 43 de proceduri cu aparataj (electroforeză medicamentoasă, Amplipuls SMT, magnetoterapie, laser Spectr-LC, Electrosomn, Transair TES, Bi-LENAR, ultrasunete, Bioptron, JAD-masaj) au tariful orientativ de 100 MDL / 30 min (curs 5 ședințe: 500 MDL; 10 ședințe: 1000 MDL), masajul terapeutic 200 MDL / 60 min și kinetoterapia 250 MDL. Consultația la specialist costă 500 MDL (repetată 400 MDL). Programări: 022 60 50 60."
   introParagraph="În sectorul Ciocana există mai multe săli de kinetoterapie sau masaj fără medic neurolog pe loc. La Revimed PLUS+, locuitorii din Ciocana, Rîșcani și Poșta Veche beneficiază în aceeași clădire de consultație neurologică și neurochirurgicală (evaluare RMN/CT), diagnostic funcțional (EEG, REG, EHO-EG, ESG) și o bază medicală completă cu 25 de aparate de fizioterapie."
   symptomsHeading="Proceduri de fizioterapie și recuperare disponibile în Ciocana"
   symptoms={[
    "Electroterapie și neurostimulare: Electroforeză medicamentoasă, Amplipuls-4/5/6, Electrosomn-3/4T, Transair TES, Bi-LENAR, MDM (100 MDL / 30 min);",
    "Magnetoterapie, laserterapie Spectr-LC, fototerapie Bioptron, Lampa Solux, ultrasunete și Darsonvalizare (100 MDL / 30 min);",
    "Masaj terapeutic profund (200 MDL / 60 min), pat cu pietre de jad, vibromasaj KDJ (100 MDL / 30 min) și kinetoterapie (250 MDL);",
    "Recuperare pentru dureri de spate, hernie de disc, sciatică, post-AVC, gonartroză, coxartroză, scolioză și recuperare pediatrică;",
    "Acupunctură, reflexoterapie, peșteră de sare (100 MDL/oră) și băi curative cu nămol Saki (150 MDL/sesiune)."
   ]}
   approachHeading="Acces rapid cu transportul public în Ciocana (Str. Mircea cel Bătrân 13/2)"
   approachParagraphs={[
    "Clinica este amplasată direct pe bd. Mircea cel Bătrân 13/2 (troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23, microbuzele 113 și 191), cu program de luni până vineri între 09:00 și 15:00.",
    "Toate procedurile se efectuează pe baza unui plan individual stabilit de medic sau conform recomandării scrise aduse de pacient, verificând contraindicațiile (stimulator cardiac, stări febrile, sarcină). Pentru urgențe acute apelați 112."
   ]}
   equipmentHeading="Dotarea bazei de fizioterapie din Ciocana"
   equipmentCards={[
    {
     slug: "amplipuls-6",
     title: "Amplipuls-6 & Electroforeză (100 MDL)",
     image: "/images/equipment/amplipuls-6.webp",
     desc: "Recuperare pentru dureri de spate, sciatică, hernie de disc și articulații: 100 MDL / 30 min."
    },
    {
     slug: "spectr-lc",
     title: "Spectr-LC Laser & Magnet (100 MDL)",
     image: "/images/equipment/spectr-lc.webp",
     desc: "Terapie cu laser și magnet în Ciocana pentru inflamații și artroze: 100 MDL / 30 min."
    },
    {
     slug: "kandadzia-kang-da-jia-lqx-2000a",
     title: "Vibromasaj & Pat cu Jad (100 MDL)",
     image: "/images/equipment/kandadzia-kang-da-jia-lqx-2000a.webp",
     desc: "Relaxare musculară paravertebrală și stimulare plantară: 100 MDL / 30 min."
    }
   ]}
   customDecisionTable={{
    heading: "Prețuri și opțiuni de recuperare în Ciocana (Revimed PLUS+)",
    columns: ["Tip de procedură", "Indicație principală", "Tarif orientativ 2026"],
    rows: [
     [
      "Fizioterapie aparat (25 dispozitive medicale)",
      "Amplipuls, Electroforeză, Electrosomn, Laser, Magnet, Ultrasunete, Solux",
      "100 MDL / 30 min (5 ședințe: 500 MDL; 10 ședințe: 1000 MDL)"
     ],
     [
      "Masaj terapeutic & Kinetoterapie",
      "Dureri cervicale/lombare, scolioză, recuperare post-traumatică maturi și copii",
      "Masaj 60 min: 200 MDL | Kinetoterapie: 250 MDL"
     ],
     [
      "Evaluare RMN/CT + plan de recuperare la medic",
      "Consult Dr. Igor Revenco înainte de începerea cursului de proceduri",
      "500 MDL primară / 400 MDL repetată"
     ]
    ]
   }}
   faqs={[
    { q: "Unde exact în Ciocana se află centrul de fizioterapie Revimed PLUS+?", a: "Ne aflăm pe Str. Mircea cel Bătrân 13/2, MD-2044, sectorul Ciocana, Chișinău. Telefon recepție: 022 60 50 60 / +373 79 422 908." },
    { q: "Cât costă procedurile de fizioterapie și kinetoterapie în Ciocana?", a: "Procedurile pe cele 25 de aparate medicale costă 100 MDL / 30 min (curs de 5 ședințe: 500 MDL; 10 ședințe: 1000 MDL). Masajul terapeutic de 60 min costă 200 MDL, iar kinetoterapia 250 MDL." },
    { q: "Ce diferențiază Revimed PLUS+ de un cabinet obișnuit de kinetoterapie sau masaj?", a: "La Revimed PLUS+ procedurile se fac sub supravegherea unui medic neurolog și neurochirurg cu 35+ ani de experiență, având pe loc atât 25 de aparate de electro/magneto/laser-terapie, cât și evaluare clinică a imaginilor RMN." },
    { q: "Oferiți recuperare pentru maturi și copii?", a: "Da. Pregătim protocoale adaptate atât pentru maturi (hernie de disc, sciatică, recuperare post-AVC, artroză), cât și pentru copii (postură, scolioză, somn)." },
    { q: "Pot veni la fizioterapie fără consult inițial dacă am deja prescripție?", a: "Da, puteți aduce prescripția medicului dumneavoastră curant sau puteți programa o evaluare completă la Dr. Igor Revenco (500 MDL)." },
    { q: "Care este programul și cum ajung cu transportul public?", a: "Luni - Vineri, 09:00 - 15:00. Pe bd. Mircea cel Bătrân ajung troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191." },
    { q: "Câte ședințe durează un curs de fizioterapie?", a: "De obicei un curs include 5 - 10 ședințe, stabilite de medic în funcție de diagnostic și evoluție." }
   ]}
   relatedLinks={[
    { href: "/centru-medical-ciocana-chisinau/", label: "Centru Medical Ciocana" },
    { href: "/recuperare-medicala-ciocana-chisinau/", label: "Recuperare Medicală Ciocana" },
    { href: "/neurolog-ciocana-chisinau/", label: "Neurolog Ciocana" },
    { href: "/hernie-de-disc-operatie-sau-fizioterapie-chisinau/", label: "Hernie: Operație sau Fizio" },
    { href: "/dureri-de-spate-ciocana-chisinau/", label: "Dureri de Spate Ciocana" },
    { href: "/fizioterapie-chisinau/", label: "Fizioterapie Chișinău" },
    { href: "/kinetoterapie-chisinau/", label: "Kinetoterapie Chișinău" },
    { href: "/preturi/", label: "Prețuri (96 servicii)" }
   ]}
  />
 );
}
