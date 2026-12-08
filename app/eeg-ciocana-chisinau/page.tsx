import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/eeg-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/eeg-ciocana-chisinau/","ru":"/ru/eeg-chekany-kishinev/","x-default":"/eeg-ciocana-chisinau/"},
  title: "EEG Ciocana, Chișinău: 19 Canale, Copii",
  description: "EEG în Ciocana, Chișinău: electroencefalografie 19 canale 1600 MDL, adulți și copii, cu interpretare de medic. Str. Mircea cel Bătrân 13/2. Programări 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/eeg-ciocana-chisinau",
  "crumbLabel": "EEG Ciocana",
  "h1": "EEG în Ciocana, Chișinău: Electroencefalografie pentru Adulți și Copii",
  "lead": "Electroencefalografie cu 19 canale la Revimed PLUS+, în Ciocana: investigație neinvazivă, fără durere, pentru adulți și copii, cu interpretarea rezultatului de către medicul neurolog în aceeași zi.",
  "directAnswer": "EEG-ul cu 19 canale în Ciocana, Chișinău, costă 1600 MDL la Revimed PLUS+, Str. Mircea cel Bătrân 13/2. Este o investigație neinvazivă, fără durere, pentru adulți și copii, cu interpretare de către medic. Cartografierea cerebrală 3D costă 600 MDL, EHO-EG 250 MDL. Programări: 022 60 50 60.",
  "introParagraph": "Cine caută EEG în Ciocana vrea să știe în principal trei lucruri: cât costă, dacă doare și dacă are nevoie de recomandare. Răspunsurile sunt pe scurt: 1600 MDL, nu doare, iar programarea se face direct, fără bilet de trimitere.",
  "symptomsHeading": "Când este recomandat EEG-ul",
  "symptoms": [
    "Convulsii, episoade de pierdere a conștienței sau absențe",
    "Dureri de cap repetate, amețeli, leșinuri fără cauză clară",
    "Tulburări de somn sau episoade în timpul somnului",
    "La copii: întârziere de vorbire, ticuri, hiperactivitate, convulsii cu febră",
    "Monitorizare după traumatisme cranio-cerebrale sau la recomandarea medicului"
  ],
  "approachHeading": "Cum decurge investigația",
  "approachParagraphs": [
    "Se așază electrozi pe scalp cu un gel special, fără înțepături. Înregistrarea durează de regulă 20-40 de minute, în stare de relaxare, cu ochii deschiși și închiși, uneori cu teste simple de activare. Părul trebuie să fie curat și uscat, fără gel sau fixativ.",
    "Interpretarea o face medicul neurolog și se discută rezultatul. Dacă este nevoie, se completează cu cartografiere cerebrală 3D (600 MDL) sau EHO-EG (250 MDL).",
    "Pentru copii se creează un cadru calm, iar părintele poate rămâne alături. EEG-ul nu este o urgență. Dacă are loc un episod acut (convulsii active, pierderea cunoștinței), apelați 112."
  ],
  "equipmentHeading": "Investigații funcționale disponibile pe loc",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluarea circulației cerebrale, neinvaziv."
    },
    {
      "slug": "aparat-amp",
      "image": "/images/equipment/aparat-amp.webp",
      "title": "Analizator AMP (1000 MDL)",
      "desc": "Evaluare neinvazivă a parametrilor metabolici."
    },
    {
      "slug": "electrosomn-4t",
      "image": "/images/equipment/electrosomn-4t.webp",
      "title": "Electrosomn-4T",
      "desc": "Terapie blândă pentru somn și stres, după indicație medicală."
    }
  ],
  "faqs": [
    {
      "q": "Cât costă EEG în Ciocana?",
      "a": "EEG-ul cu 19 canale costă 1600 MDL la Revimed PLUS+. Cartografierea cerebrală 3D costă 600 MDL."
    },
    {
      "q": "Doare EEG-ul?",
      "a": "Nu. Se așază electrozi pe scalp cu gel, fără înțepături. Persoana stă relaxată, iar înregistrarea durează de regulă 20-40 de minute."
    },
    {
      "q": "Am nevoie de recomandare sau bilet de trimitere?",
      "a": "Nu. Programarea se face direct la 022 60 50 60 sau +373 79 422 908, Luni - Vineri 09:00 - 15:00."
    },
    {
      "q": "Cum mă pregătesc pentru EEG?",
      "a": "Veniți cu părul curat și uscat, fără gel sau fixativ. Mâncați normal și luați medicamentele doar dacă medicul vă spune altfel. Aduceți lista medicamentelor."
    },
    {
      "q": "Se face EEG și la copii?",
      "a": "Da. Se creează un cadru calm, iar părintele poate rămâne alături. Medicul alege protocolul potrivit vârstei."
    },
    {
      "q": "Primesc interpretarea în aceeași zi?",
      "a": "Interpretarea o face medicul neurolog și se discută rezultatul la sfârșitul vizitei, conform programului clinicii."
    }
  ],
  "relatedLinks": [
    {
      "href": "/eeg-chisinau/",
      "label": "EEG Chișinău"
    },
    {
      "href": "/eeg-copii-chisinau/",
      "label": "EEG copii"
    },
    {
      "href": "/cartografierea-creierului-chisinau/",
      "label": "Cartografiere cerebrală 3D"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    },
    {
      "href": "/neuropediatru-ciocana-chisinau/",
      "label": "Neuropediatru Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
