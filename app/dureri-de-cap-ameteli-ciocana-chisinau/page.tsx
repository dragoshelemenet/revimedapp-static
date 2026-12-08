import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/dureri-de-cap-ameteli-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/dureri-de-cap-ameteli-ciocana-chisinau/","ru":"/ru/golovnaya-bol-golovokruzhenie-chekany-kishinev/","x-default":"/dureri-de-cap-ameteli-ciocana-chisinau/"},
  title: "Dureri de Cap & Amețeli Ciocana, Chișinău",
  description: "Dureri de cap, migrene și amețeli în Ciocana, Chișinău: consult neurolog 500 MDL, REG Rheotest 500 MDL, EEG 1600 MDL, Electrosomn 100 MDL. Str. Mircea cel Bătrân 13/2."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/dureri-de-cap-ameteli-ciocana-chisinau",
  "crumbLabel": "Dureri de cap și amețeli Ciocana",
  "h1": "Dureri de Cap, Migrene și Amețeli în Ciocana, Chișinău: Neurolog și Diagnostic",
  "lead": "Evaluare neurologică completă, investigație vasculară REG Rheotest (500 MDL), EEG 19 canale (1600 MDL) și terapii neinvazive de neurostimulare (100 MDL / 30 min) pentru migrene și vertij, pe Str. Mircea cel Bătrân 13/2.",
  "directAnswer": "Pentru dureri de cap, migrene sau amețeli în sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2), Revimed PLUS+ oferă consultație la neurologul Dr. Igor Revenco (500 MDL primară, 400 MDL repetată), diagnostic funcțional pe loc (REG Rheotest 500 MDL, EHO-EG 250 MDL, EEG 1600 MDL) și proceduri blânde de neurostimulare (Electrosomn, Transair TES: 100 MDL / 30 min). Durerea bruscă explozivă sau asimetria facială necesită 112.",
  "introParagraph": "Cefaleea recurentă, migrena cu greață și amețeala la schimbarea poziției nu trebuie mascate luni de zile cu analgezice zilnice. La centrul medical din Ciocana evaluăm simultan componenta neurologică, cervicală și vasculară cerebrală.",
  "symptomsHeading": "Simptome frecvente evaluate în cabinet",
  "symptoms": [
    "Migrene recurente cu sensibilitate la lumină, sunet sau aură vizuală",
    "Cefalee de tensiune în ceafă și tâmple după stres sau muncă la ecran",
    "Amețeli, senzație de instabilitate la mers sau vertij asociat cervicalgiei",
    "Cefalee de abuz medicamentos după consum frecvent de calmante",
    "Zgomote în urechi (tinitus) și senzație de cap greu"
  ],
  "approachHeading": "Cum investigăm și tratăm durerea de cap și vertijul în Ciocana",
  "approachParagraphs": [
    "La prima vizită (500 MDL), Dr. Igor Revenco diferențiază migrena, cefaleea de tensiune, nevralgia occipitală și vertijul de origine cervicală sau vestibulară.",
    "Când este util, în aceeași clădire se efectuează Reoencefalografie REG Rheotest (500 MDL) pentru circulația cerebrală, EHO-EG (250 MDL) sau EEG 19 canale (1600 MDL), alături de proceduri nefarmacologice blânde (Electrosomn, Transair TES, Bi-LENAR la 100 MDL / 30 min).",
    "Urgențe care nu așteaptă programarea: durere de cap explozivă bruscă, tulburare de vorbire, vedere dublă sau slăbiciune pe o parte a corpului (apelați 112)."
  ],
  "equipmentHeading": "Diagnostic cerebral și neurostimulare în Ciocana",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluarea neinvazivă a circulației vasculare cerebrale."
    },
    {
      "slug": "electrosomn-3",
      "image": "/images/equipment/electrosomn-3.webp",
      "title": "Electrosomn-3 (100 MDL / 30 min)",
      "desc": "Reduce frecvența crizelor de cefalee și reglează somnul."
    },
    {
      "slug": "electrosomn-4t",
      "image": "/images/equipment/electrosomn-4t.webp",
      "title": "Electrosomn-4T",
      "desc": "Neurostimulare transcraniană blândă pentru tensiune și stres."
    }
  ],
  "faqs": [
    {
      "q": "Cât costă consultația pentru migrene și amețeli în Ciocana?",
      "a": "Consultația primară la neurolog costă 500 MDL, iar controlul repetat 400 MDL la Revimed PLUS+, Str. Mircea cel Bătrân 13/2."
    },
    {
      "q": "Ce investigații se pot face pe loc pentru amețeli și cefalee?",
      "a": "REG Rheotest (500 MDL) pentru fluxul sanguin cerebral, EHO-EG (250 MDL), Cartografiere cerebrală 3D (600 MDL) și EEG 19 canale (1600 MDL)."
    },
    {
      "q": "Există tratamente fără multe medicamente?",
      "a": "Da, acolo unde este sigur medical: neurostimulare blândă (Electrosomn, Transair TES, Bi-LENAR la 100 MDL / 30 min), fizioterapie cervicală și igiena somnului."
    },
    {
      "q": "Când trebuie să merg urgent la spital pentru o durere de cap?",
      "a": "Dacă durerea apare brusc ca un trăsnet sau este însoțită de febră, confuzie, vorbire neclară ori slăbiciune într-un membru: apelați 112."
    },
    {
      "q": "Cum ajung din Ciocana sau Rîșcani la clinică?",
      "a": "Direct pe bd. Mircea cel Bătrân 13/2 (troleibuze 12, 13, 23, 24, 26; autobuze 5, 23; microbuze 113, 191)."
    },
    {
      "q": "Este nevoie de bilet de trimitere?",
      "a": "Nu. Programați direct la 022 60 50 60 sau +373 79 422 908."
    }
  ],
  "relatedLinks": [
    {
      "href": "/tratament-migrene-chisinau/",
      "label": "Tratament Migrene Chișinău"
    },
    {
      "href": "/ameteli-vertij-chisinau/",
      "label": "Amețeli și Vertij"
    },
    {
      "href": "/reoencefalografie-chisinau/",
      "label": "Reoencefalografie REG"
    },
    {
      "href": "/neurolog-ciocana-chisinau/",
      "label": "Neurolog Ciocana"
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
