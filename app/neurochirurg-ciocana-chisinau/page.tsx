import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/neurochirurg-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/neurochirurg-ciocana-chisinau/","ru":"/ru/neyrohirurg-chekany-kishinev/","x-default":"/neurochirurg-ciocana-chisinau/"},
  title: "Neurochirurg Ciocana, Chișinău: 500 MDL",
  description: "Neurochirurg în Ciocana, Chișinău: analiza RMN/CT, hernie de disc, stenoză, a doua opinie. Consultație 500 MDL, Str. Mircea cel Bătrân 13/2. Tel. 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/neurochirurg-ciocana-chisinau",
  "crumbLabel": "Neurochirurg Ciocana",
  "h1": "Neurochirurg în Ciocana, Chișinău: Hernie de Disc, RMN și A Doua Opinie",
  "lead": "Dr. Igor Revenco, doctor în neurochirurgie (USMF) și membru EANS, analizează direct imaginile RMN/CT ale pacienților din Ciocana și stabilește dacă este nevoie de operație sau de tratament conservator.",
  "directAnswer": "Consultația la neurochirurg în Ciocana, Chișinău, costă 500 MDL (repetată 400 MDL) la Revimed PLUS+, Str. Mircea cel Bătrân 13/2. Medicul analizează imaginile RMN/CT pentru hernie de disc, stenoză de canal spinal și sciatică și spune clar dacă este indicată intervenția sau recuperarea conservatoare (fizioterapie 100 MDL / 30 min). Programări: 022 60 50 60.",
  "introParagraph": "Un diagnostic de hernie de disc nu înseamnă automat operație. Mulți pacienți din Ciocana vin cu un RMN și o concluzie scrisă și vor o părere clară: operez sau nu, ce pot face acasă, la ce semne merg urgent la spital. Aici primești răspunsul de la un neurochirurg care vede imaginile, nu doar raportul.",
  "symptomsHeading": "Când merg la neurochirurg din Ciocana",
  "symptoms": [
    "Durere de spate sau de gât care coboară pe picior ori pe braț și nu cedează la repaus",
    "RMN sau CT cu hernie de disc, protruzie, stenoză de canal spinal sau spondilolistezis",
    "Amorțeli, furnicături sau slăbiciune într-un picior sau o mână",
    "Dorința unei a doua opinii înainte de o decizie despre operație",
    "Recuperare după o intervenție pe coloană sau după un traumatism cranio-cerebral"
  ],
  "approachHeading": "Cum decurge consultația neurochirurgicală",
  "approachParagraphs": [
    "Adu imaginile RMN/CT pe CD, stick sau film, nu doar descrierea. Medicul compară imaginile cu examenul neurologic: reflexe, forța musculară, sensibilitatea, semnele de elongație.",
    "Dacă nu există semne de urgență chirurgicală (deficit motor care crește, tulburări de urinare sau de scaun, durere insuportabilă), se propune un plan conservator în aceeași clinică: fizioterapie, electroforeză, kinetoterapie, cu control repetat (400 MDL). Semnele de alarmă se explică pe înțelesul pacientului.",
    "Dacă este indicată operația, primești recomandarea motivată și pașii următori. Clinica nu efectuează intervenții chirurgicale și nu oferă servicii de urgență. În urgență apelați 112."
  ],
  "equipmentHeading": "Recuperare conservatoare în aceeași clinică",
  "equipmentCards": [
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls (100 MDL / 30 min)",
      "desc": "Curenți modulați pentru dureri radiculare și spasm paravertebral."
    },
    {
      "slug": "aparat-electroforeza-medicamentoasa",
      "image": "/images/equipment/aparat-electroforeza-medicamentoasa.webp",
      "title": "Electroforeză medicamentoasă",
      "desc": "Administrare locală, neinvazivă, a preparatelor indicate de medic."
    },
    {
      "slug": "lampa-solux",
      "image": "/images/equipment/lampa-solux.webp",
      "title": "Lampă Solux",
      "desc": "Căldură infraroșie pentru relaxarea musculaturii înainte de kinetoterapie."
    }
  ],
  "faqs": [
    {
      "q": "Cât costă consultația la neurochirurg în Ciocana?",
      "a": "500 MDL pentru consultația primară și 400 MDL pentru cea repetată, la Revimed PLUS+, Str. Mircea cel Bătrân 13/2."
    },
    {
      "q": "Trebuie să aduc RMN-ul pe CD?",
      "a": "Da, este recomandat. Medicul evaluează secțiunile și compară cu examenul neurologic. Raportul scris este util, dar nu înlocuiește imaginile."
    },
    {
      "q": "Hernia de disc se operează întotdeauna?",
      "a": "Nu. Multe hernii de disc fără deficit motor progresiv se ameliorează cu tratament conservator și fizioterapie. Decizia se ia după examen clinic și imagistică."
    },
    {
      "q": "La ce semne merg urgent la spital?",
      "a": "Slăbiciune care crește într-un picior, pierderea controlului urinar sau al scaunului, amorțeală în zona perineală sau durere insuportabilă. Apelați 112 sau mergeți la o unitate de urgență."
    },
    {
      "q": "Se fac operații în clinică?",
      "a": "Nu. Clinica oferă consultații, diagnostic funcțional și recuperare în ambulatoriu. Dacă este indicată operația, primești recomandarea și pașii următori."
    },
    {
      "q": "Pot veni pentru o a doua opinie?",
      "a": "Da. Adu imaginile și actele medicale existente. Consultația de a doua opinie se tarifează ca o consultație obișnuită, 500 MDL."
    }
  ],
  "relatedLinks": [
    {
      "href": "/neurochirurg-chisinau/",
      "label": "Neurochirurg Chișinău"
    },
    {
      "href": "/hernie-de-disc-chisinau/",
      "label": "Hernie de disc"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    },
    {
      "href": "/fizioterapie-ciocana-chisinau/",
      "label": "Fizioterapie Ciocana"
    },
    {
      "href": "/dureri-de-spate-sciatica-chisinau/",
      "label": "Dureri de spate și sciatică"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
