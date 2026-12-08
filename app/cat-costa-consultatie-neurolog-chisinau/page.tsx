import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/cat-costa-consultatie-neurolog-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/cat-costa-consultatie-neurolog-chisinau/","ru":"/ru/skolko-stoit-konsultatsiya-nevrologa-kishinev/","x-default":"/cat-costa-consultatie-neurolog-chisinau/"},
  title: "Preț Consultație Neurolog Chișinău (500 MDL)",
  description: "Cât costă consultația la neurolog în Chișinău: 500 MDL primară, 400 MDL repetată la Revimed PLUS+ Ciocana (vs. 600-800 MDL media). EEG 1600 MDL, fizio 100 MDL."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/cat-costa-consultatie-neurolog-chisinau",
  "crumbLabel": "Cât costă consultația la neurolog",
  "h1": "Cât Costă o Consultație la Neurolog în Chișinău: Prețuri 2026 în MDL",
  "lead": "Răspuns direct și complet: ce plătești pentru consultația la neurolog, ce teste sunt incluse în examenul neurologic, la ce să te aștepți din investigații și fizioterapie, cu tarifele Revimed PLUS+ din Ciocana.",
  "directAnswer": "La Revimed PLUS+ din Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2), consultația primară la neurolog, neurochirurg sau neuropediatru cu Dr. Igor Revenco (doctor în neurochirurgie USMF, 35+ ani experiență, membru EANS) costă 500 MDL, iar controlul repetat 400 MDL, mai accesibil decât media clinicilor private din Chișinău (600-800 MDL). Investigațiile se tarifază separat: EEG 19 canale 1600 MDL, cartografiere 3D 600 MDL, REG Rheotest 500 MDL, EHO-EG 250 MDL, AMP 1000 MDL. Fizioterapie aparat: 100 MDL / 30 min. Programări: 022 60 50 60.",
  "introParagraph": "Prețul unei consultații la neurolog în Chișinău diferă între clinici (de obicei între 400 și 850 MDL), în funcție de gradul medicului, experiență și investigațiile incluse. Aici găsești tarifele publice complete ale Centrului Medical Revimed PLUS+ din Ciocana, ca să știi exact ce include consultația și cât costă fiecare pas.",
  "symptomsHeading": "Ce prețuri trebuie să știi înainte de vizită",
  "symptoms": [
    "Consultație primară neurolog, neurochirurg sau neuropediatru: 500 MDL",
    "Consultație repetată (control): 400 MDL",
    "EEG 19 canale: 1600 MDL; cartografiere cerebrală 3D: 600 MDL",
    "REG Rheotest: 500 MDL; EHO-EG: 250 MDL; Electrospondilografie ESG: 500 MDL; analizator AMP: 1000 MDL",
    "Ședință de fizioterapie cu aparat: 100 MDL / 30 min (curs 5 ședințe: 500 MDL); masaj terapeutic 200 MDL / 60 min; kinetoterapie 250 MDL"
  ],
  "approachHeading": "Ce teste neurologice sunt incluse și cum eviți costurile ascunse",
  "approachParagraphs": [
    "Examenul neurologic inclus în cei 500 MDL cuprinde anamneza detaliată, testarea nervilor cranieni, reflexelor osteotendinoase, forței musculare, sensibilității, coordonării, echilibrului și semnelor meningeale sau radiculare, plus analiza RMN/CT aduse de pacient.",
    "Investigațiile suplimentare (EEG, REG, EHO-EG) și procedurile de fizioterapie se recomandă doar dacă sunt necesare și se tarifază transparent, cu prețul comunicat înainte. Un curs de fizioterapie are de regulă 5-10 ședințe (500-1000 MDL). Controlul după curs costă 400 MDL. Pentru o estimare personalizată sunați la 022 60 50 60.",
    "Prețurile sunt exprimate în MDL și au caracter orientativ. Cele valabile sunt cele confirmate la recepție în ziua vizitei."
  ],
  "equipmentHeading": "Investigații și proceduri cu tarif afișat",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest: 500 MDL",
      "desc": "Evaluare neinvazivă a circulației cerebrale."
    },
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls: 100 MDL / 30 min",
      "desc": "Fizioterapie cu curenți modulați."
    },
    {
      "slug": "aparat-amp",
      "image": "/images/equipment/aparat-amp.webp",
      "title": "Analizator AMP: 1000 MDL",
      "desc": "Screening neinvaziv 117 indici metabolici și sanguini."
    }
  ],
  "faqs": [
    {
      "q": "Cât costă o consultație la neurolog în Chișinău?",
      "a": "În Chișinău prețul variază între 400 și 850 MDL. La Revimed PLUS+ Ciocana consultația primară la Dr. Igor Revenco costă 500 MDL, iar controlul repetat 400 MDL, fără costuri ascunse."
    },
    {
      "q": "Ce teste neurologice sunt incluse în examenul neurologic?",
      "a": "Examenul clinic neurologic inclus în consultație evaluează starea de conștiență și memoria, nervii cranieni, reflexele, forța musculară, sensibilitatea, echilibrul, coordonarea, mersul și semnele de compresie radiculară."
    },
    {
      "q": "Cât costă EEG-ul și investigațiile funcționale?",
      "a": "EEG-ul cu 19 canale costă 1600 MDL, cartografierea cerebrală 3D 600 MDL, REG Rheotest 500 MDL, EHO-EG 250 MDL și analizatorul neinvaziv AMP 1000 MDL."
    },
    {
      "q": "Cât costă fizioterapia și recuperarea?",
      "a": "O ședință cu aparat costă 100 MDL / 30 min (curs 5 ședințe 500 MDL; 10 ședințe 1000 MDL), masajul terapeutic 200 MDL / 60 min și kinetoterapia 250 MDL."
    },
    {
      "q": "Se plătește în MDL sau este nevoie de asigurare?",
      "a": "Clinica activează privat, fără bilet CNAM, cu plată în MDL la recepție conform tarifelor din ziua serviciului."
    },
    {
      "q": "Consultația repetată este mai ieftină?",
      "a": "Da. Controlul repetat costă 400 MDL, față de 500 MDL consultația primară."
    },
    {
      "q": "Cum aflu prețul exact înainte să vin?",
      "a": "Sunați la 022 60 50 60 sau +373 79 422 908, Luni - Vineri 09:00 - 15:00, sau consultați pagina de prețuri cu toate cele 96 de servicii."
    }
  ],
  "relatedLinks": [
    {
      "href": "/preturi/",
      "label": "Lista completă de prețuri"
    },
    {
      "href": "/neurolog-chisinau/",
      "label": "Neurolog Chișinău"
    },
    {
      "href": "/neurolog-ciocana-chisinau/",
      "label": "Neurolog Ciocana"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    },
    {
      "href": "/eeg-ciocana-chisinau/",
      "label": "EEG Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
