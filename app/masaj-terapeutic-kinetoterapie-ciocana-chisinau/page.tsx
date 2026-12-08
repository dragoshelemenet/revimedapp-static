import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/masaj-terapeutic-kinetoterapie-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/masaj-terapeutic-kinetoterapie-ciocana-chisinau/", ru: "/ru/lechebnyy-massazh-lfk-chekany-kishinev/", "x-default": "/masaj-terapeutic-kinetoterapie-ciocana-chisinau/" },
 title: "Masaj, Kinetoterapie & Sare Ciocana Chișinău",
 description: "Masaj terapeutic 60 min (200 MDL), fizioterapie manuală (180 MDL), kinetoterapie (300 MDL), peșteră de sare (100 MDL/oră) și băi cu nămol (150 MDL) în Ciocana, Chișinău. 022 60 50 60."
});

export default function MasajTerapeuticKinetoterapieCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/masaj-terapeutic-kinetoterapie-ciocana-chisinau"
   crumbLabel="Masaj, Kineto & Sare Ciocana"
   h1="Masaj Terapeutic, Kinetoterapie, Peșteră de Sare și Nămol în Ciocana, Chișinău"
   lead="Recuperare musculară, articulară și respiratorie cu supraveghere medicală la Revimed PLUS+ (str. Mircea cel Bătrân 13/2, Ciocana)."
   directAnswer="Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2) oferă masaj terapeutic 60 min la 200 MDL, fizioterapie manuală 45 min la 180 MDL, programe de exerciții / kinetoterapie la 300 MDL, reabilitare post-operatorie 60 min la 220 MDL, reabilitare coordonată la 250 MDL, aeroionoterapie în peștera de sare la 100 MDL/oră, băi curative cu nămol la 150 MDL/sesiune, hidroterapie la 200 MDL/oră, saună terapeutică la 250 MDL/oră, masaj cu nămol 60 min la 300 MDL și pat cu pietre de jad / vibromasaj KDJ la 100 MDL / 30 min (tarife orientative). Tel: 022 60 50 60."
   introParagraph="Combinarea masajului terapeutic cu kinetoterapia și procedurile balneare în aceeași clinică neurologică accelerează decontracturarea spatelui, redă mobilitatea articulațiilor și susține sistemul respirator în sezonul rece fără drumuri la sanatoriu."
   symptomsHeading="Proceduri de masaj, mișcare și terapie balneară în Ciocana"
   symptoms={[
    "Masaj terapeutic 60 min (200 MDL) și masaj cu nămol curativ 60 min (300 MDL) pentru dureri cervicale și lombare;",
    "Kinetoterapie / programe exerciții (300 MDL) și fizioterapie manuală 45 min (180 MDL) pentru scolioză, postură și artroze;",
    "Reabilitare post-operatorie 60 min (220 MDL) și reabilitare coordonată (250 MDL);",
    "Aeroionoterapie în peștera de sare (100 MDL/oră), băi cu nămol (150 MDL), hidroterapie (200 MDL/oră), saună terapeutică (250 MDL/oră) și pat cu pietre de jad (100 MDL / 30 min)."
]}
   approachHeading="Diferența recuperării într-un centru medical din Ciocana"
   approachParagraphs={[
    "Înainte de masaj profund sau exerciții pentru coloană, verificarea medicală exclude contracturile de protecție din hernii acute sau contraindicațiile vasculare, adaptând presiunea și unghiurile de lucru.",
    "Poți alterna ședințele de masaj și kinetoterapie cu electroterapie blândă (Amplipuls, ultrasunete 100 MDL / 30 min) sau peșteră de sare. Tarifele afișate au caracter orientativ."
]}
   customDecisionTable={{
    "heading": "Tarife orientative pentru masaj, kinetoterapie și balneoterapie în Ciocana",
    "columns": [
        "Procedură",
        "Durată orientativă",
        "Recomandare principală",
        "Tarif orientativ"
    ],
    "rows": [
        [
            "Masaj terapeutic",
            "60 min",
            "Contracturi cervicale, dorsale, lombare",
            "200 MDL"
        ],
        [
            "Fizioterapie manuală",
            "45 min",
            "Mobilizare articulară și postură",
            "180 MDL"
        ],
        [
            "Programe exerciții (kinetoterapie)",
            "Ședință ghidată",
            "Scolioză, stabilizare lombară, postură",
            "300 MDL"
        ],
        [
            "Peștera de sare (aeroionoterapie)",
            "60 min",
            "Bronșite, alergii, recuperare copii/adulți",
            "100 MDL"
        ],
        [
            "Băi curative cu nămol",
            "Sesiune",
            "Artroză, dureri articulare cronice",
            "150 MDL"
        ],
        [
            "Masaj cu nămol",
            "60 min",
            "Recuperare miofascială și articulară",
            "300 MDL"
        ]
    ]
}}
   equipmentHeading="Aparate de sprijin pentru masaj și recuperare termică"
   equipmentCards={[
    {
        "slug": "kandadzia-kang-da-jia-lqx-2000a",
        "title": "Pat cu Jad & Vibromasaj KDJ",
        "image": "/images/equipment/kandadzia-kang-da-jia-lqx-2000a.webp",
        "desc": "Masaj paravertebral și relaxare termică progresivă (100 MDL / 30 min)."
    },
    {
        "slug": "lampa-solux",
        "title": "Terapie termică Solux",
        "image": "/images/equipment/lampa-solux.webp",
        "desc": "Pregătire musculară blândă prin lumină infraroșie înainte de kinetoterapie (100 MDL / 30 min)."
    },
    {
        "slug": "amplipuls-6",
        "title": "Amplipuls-6",
        "image": "/images/equipment/amplipuls-6.webp",
        "desc": "Asociere frecventă pentru reducerea spasmului muscular rebel (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Pregătirea pentru masaj, kinetoterapie sau peștera de sare",
    "steps": [
        "Ia haine sport lejere pentru kinetoterapie și șosete curate de schimb pentru peștera de sare;",
        "Nu veni imediat după o masă copioasă la ședința de masaj terapeutic sau nămol;",
        "Anunță specialistul dacă ai hipertensiune oscilantă, varice pronunțate sau hernie acută."
    ]
}}
   redFlagsNotice={{
    "heading": "Contraindicații acute și urgențe 112",
    "items": [
        "Nu efectua masaj puternic sau saună în febră, infecții acute sau tromboflebită acută;",
        "Pentru dureri bruște severe în piept sau slăbiciune bruscă la membre, sună la 112."
    ]
}}
   faqs={[
    {
        "q": "Cât costă masajul terapeutic și kinetoterapia în Ciocana?",
        "a": "Tarife orientative: masaj terapeutic 60 min: 200 MDL, fizioterapie manuală 45 min: 180 MDL, programe de exerciții: 300 MDL, reabilitare post-operatorie: 220 MDL."
    },
    {
        "q": "Aveți și peșteră de sare sau nămol în sectorul Ciocana?",
        "a": "Da, pe str. Mircea cel Bătrân 13/2 avem aeroionoterapie în peștera de sare (100 MDL/oră), băi cu nămol (150 MDL/sesiune), hidroterapie (200 MDL/oră) și saună terapeutică (250 MDL/oră)."
    },
    {
        "q": "Pot face masaj și electroterapie în aceeași zi?",
        "a": "Da, asocierea lor este frecvent recomandată pentru decontracturare mai rapidă."
    },
    {
        "q": "Primiți și copii la peștera de sare sau exerciții de postură?",
        "a": "Da, peștera de sare și exercițiile pentru scolioză sunt potrivite și pentru copii."
    },
    {
        "q": "Cum mă programez pentru masaj sau salină?",
        "a": "Sunați la 022 60 50 60 sau +373 79 422 908, Luni-Vineri 09:00-15:00."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/fizioterapie-ciocana-chisinau/",
        "label": "Fizioterapie Ciocana"
    },
    {
        "href": "/masaj-terapeutic-chisinau/",
        "label": "Masaj Terapeutic Chișinău"
    },
    {
        "href": "/kinetoterapie-chisinau/",
        "label": "Kinetoterapie Chișinău"
    },
    {
        "href": "/camera-salina-bai-namol-chisinau/",
        "label": "Peștera de Sare & Nămol"
    }
]}
  />
 );
}
