import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/programare-neurolog-fara-bilet-trimitere-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/programare-neurolog-fara-bilet-trimitere-chisinau/","ru":"/ru/zapis-k-nevrologu-bez-napravleniya-kishinev/","x-default":"/programare-neurolog-fara-bilet-trimitere-chisinau/"},
  title: "Neurolog Fără Bilet Trimitere Chișinău",
  description: "Programare la neurolog fără bilet de trimitere în Chișinău: telefon, program, preț 500 MDL, ce spui la telefon. Revimed PLUS+ Ciocana, 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/programare-neurolog-fara-bilet-trimitere-chisinau",
  "crumbLabel": "Programare neurolog fără trimitere",
  "h1": "Programare la Neurolog Fără Bilet de Trimitere în Chișinău: Cum Funcționează",
  "lead": "Pași concreți pentru o programare directă la neurolog, în clinică privată din Ciocana: ce număr suni, ce spui, ce program are clinica, cât costă și ce aduci la prima vizită.",
  "directAnswer": "La Revimed PLUS+ din Ciocana te programezi direct la neurolog, fără bilet de trimitere, la 022 60 50 60 sau +373 79 422 908, Luni - Vineri 09:00 - 15:00. Consultația primară costă 500 MDL, cea repetată 400 MDL, plătibile în MDL la recepție. Adresa: Str. Mircea cel Bătrân 13/2, MD-2044. Pentru urgențe apelați 112.",
  "introParagraph": "Într-o clinică privată nu este nevoie de bilet de la medicul de familie, deci poți ajunge la neurolog în câteva zile. Mai jos găsești exact ce faci, pas cu pas, de la apel la ieșirea din cabinet.",
  "symptomsHeading": "Pași pentru programare",
  "symptoms": [
    "Sună la 022 60 50 60 sau +373 79 422 908, Luni - Vineri între 09:00 și 15:00",
    "Spune pe scurt motivul vizitei (de exemplu dureri de cap, amorțeli, dureri de spate, copil cu probleme de somn)",
    "Alege ziua și ora disponibile și confirmă prețul consultației",
    "Pregătește actele medicale existente, imagistica pe CD și lista medicamentelor",
    "Vino la Str. Mircea cel Bătrân 13/2, cu 10 minute mai devreme"
  ],
  "approachHeading": "Ce trebuie să știi înainte să suni",
  "approachParagraphs": [
    "Programarea este directă, fără bilet de trimitere și fără cont online. Consultația se plătește în MDL la recepție, la tariful din ziua vizitei. Consultația primară costă 500 MDL, iar controlul 400 MDL.",
    "Clinica lucrează cu programare, în ambulatoriu, și nu oferă servicii de urgență. Dacă simptomele sunt acute (slăbiciune bruscă, pierderea cunoștinței, durere violentă), apelați 112.",
    "La prima vizită medicul poate recomanda investigații pe loc (EEG, REG, EHO-EG) sau fizioterapie, cu prețul comunicat înainte de începere."
  ],
  "equipmentHeading": "Servicii pe care le poți programa în aceeași vizită",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluarea circulației cerebrale, neinvaziv."
    },
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls (100 MDL / 30 min)",
      "desc": "Fizioterapie pentru dureri de spate și gât."
    },
    {
      "slug": "electrosomn-3",
      "image": "/images/equipment/electrosomn-3.webp",
      "title": "Electrosomn (100 MDL / 30 min)",
      "desc": "Neurostimulare blândă pentru somn și stres."
    }
  ],
  "faqs": [
    {
      "q": "Pot merge la neurolog fără bilet de la medicul de familie?",
      "a": "La Revimed PLUS+ da. Programarea este directă, telefonică, fără bilet de trimitere."
    },
    {
      "q": "La ce număr mă programez?",
      "a": "022 60 50 60 sau +373 79 422 908, Luni - Vineri între 09:00 și 15:00."
    },
    {
      "q": "Cât costă consultația?",
      "a": "500 MDL consultația primară și 400 MDL cea repetată, plătibile în MDL la recepție."
    },
    {
      "q": "Cât costă consultația fără bilet de trimitere?",
      "a": "Consultația primară la medic neurolog sau neurochirurg costă 500 MDL (control repetat: 400 MDL) și se programează la aceleași numere."
    },
    {
      "q": "Ce aduc la consultație?",
      "a": "Actul de identitate, rezultatele analizelor sau imagistica existentă (RMN/CT pe CD), lista medicamentelor și o scurtă notiță despre simptome."
    },
    {
      "q": "Ce fac dacă simptomele sunt urgente?",
      "a": "Apelați 112. Clinica lucrează cu programare, în ambulatoriu, fără servicii de urgență."
    }
  ],
  "relatedLinks": [
    {
      "href": "/contact/",
      "label": "Contact și hartă"
    },
    {
      "href": "/neurolog-ciocana-chisinau/",
      "label": "Neurolog Ciocana"
    },
    {
      "href": "/cat-costa-consultatie-neurolog-chisinau/",
      "label": "Cât costă consultația"
    },
    {
      "href": "/ce-sa-aduc-la-consultatia-neurologica-chisinau/",
      "label": "Ce aduc la consultație"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
