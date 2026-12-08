import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/centru-medical-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/centru-medical-ciocana-chisinau/","ru":"/ru/meditsinskiy-tsentr-chekany-kishinev/","x-default":"/centru-medical-ciocana-chisinau/"},
  title: "Centru Medical Ciocana, Chișinău: Programare",
  description: "Centru medical în Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): neurolog, neurochirurg, neuropediatru (500 MDL), EEG și 25 aparate fizioterapie (100 MDL). 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/centru-medical-ciocana-chisinau",
  "crumbLabel": "Centru Medical Ciocana",
  "h1": "Centru Medical în Ciocana, Chișinău: Neurologie, Neurochirurgie, Fizioterapie",
  "lead": "Centrul Medical Revimed PLUS+ este o clinică privată de ambulatoriu în sectorul Ciocana, pe Str. Mircea cel Bătrân 13/2 (MD-2044), cu programare directă fără bilet de trimitere pentru neurologie, neurochirurgie, neuropediatrie, diagnostic funcțional și 25 de aparate de fizioterapie.",
  "directAnswer": "Revimed PLUS+ este un centru medical privat din sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2, MD-2044). Consultația primară la neurolog, neurochirurg sau neuropediatru costă 500 MDL (repetată 400 MDL), EEG 19 canale 1600 MDL, REG Rheotest 500 MDL, EHO-EG 250 MDL, AMP 1000 MDL, iar o ședință de fizioterapie costă 100 MDL / 30 min (kinetoterapie 250 MDL, masaj 200 MDL). Program: Luni - Vineri 09:00 - 15:00. Programări fără bilet de trimitere: 022 60 50 60 sau +373 79 422 908. Clinica nu oferă servicii de urgență (apelați 112).",
  "introParagraph": "Cine caută un centru medical în Ciocana întreabă de obicei trei lucruri: ce specialiști sunt aici, cât costă și cum ajunge. Pagina răspunde la toate trei într-un singur loc, cu prețuri în MDL, adresă exactă, transport public și lista investigațiilor făcute pe loc, fără drum prin tot orașul.",
  "symptomsHeading": "Ce poți rezolva într-un singur centru medical din Ciocana",
  "symptoms": [
    "Consultație la medic neurolog pentru dureri de cap, amețeli, amorțeli, insomnie, dureri de spate cu iradiere",
    "Consultație la neurochirurg: analiza imaginilor RMN/CT, hernie de disc, stenoză, a doua opinie",
    "Consultație la neuropediatru pentru copii: somn, vorbire, ticuri, atenție, cefalee",
    "Investigații funcționale pe loc: EEG 19 canale, cartografiere cerebrală 3D, REG Rheotest, EHO-EG, analizator AMP",
    "Fizioterapie și recuperare cu 25 de aparate: Amplipuls, electroforeză, Electrosomn, Transair, magnetoterapie, laser",
    "Masaj terapeutic (200 MDL / 60 min) și kinetoterapie (250 MDL) după indicația medicului"
  ],
  "approachHeading": "Cum funcționează o vizită: de la programare la plan de tratament",
  "approachParagraphs": [
    "Programarea se face telefonic la 022 60 50 60 sau +373 79 422 908, de luni până vineri între 09:00 și 15:00. Nu este necesar bilet de trimitere. La consultație medicul discută simptomele, examinează pacientul neurologic și, dacă este cazul, propune investigația potrivită în aceeași clinică.",
    "După evaluare primești un plan clar: tratament conservator, curs de fizioterapie (de regulă 5-10 ședințe) sau, când situația o cere, îndrumare către investigații imagistice ori internare. Consultația repetată costă 400 MDL și se face cu rezultatele în mână.",
    "Clinica se află pe Str. Mircea cel Bătrân 13/2 (MD-2044). Spre Ciocana circulă troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191. Pentru urgențe medicale (durere acută în piept, paralizie bruscă, pierderea cunoștinței) apelați 112."
  ],
  "equipmentHeading": "Aparatură disponibilă pe loc în Ciocana",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluare neinvazivă a circulației cerebrale, fără înțepături."
    },
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls (100 MDL / 30 min)",
      "desc": "Fizioterapie cu curenți modulați pentru dureri de spate și gât."
    },
    {
      "slug": "electrosomn-3",
      "image": "/images/equipment/electrosomn-3.webp",
      "title": "Electrosomn (100 MDL / 30 min)",
      "desc": "Neurostimulare blândă pentru somn, stres și cefalee."
    }
  ],
  "faqs": [
    {
      "q": "Unde găsesc un centru medical privat de neurologie și fizioterapie în Ciocana?",
      "a": "Centrul Medical Revimed PLUS+ se află în sectorul Ciocana, exact pe Str. Mircea cel Bătrân 13/2, MD-2044, și oferă consultații de neurologie, neurochirurgie și neuropediatrie, plus diagnostic funcțional și 25 aparate de fizioterapie în aceeași clădire."
    },
    {
      "q": "Cât costă o consultație la neurolog în Ciocana?",
      "a": "Consultația primară costă 500 MDL, iar cea repetată 400 MDL. Prețurile sunt orientative, în MDL, și se confirmă la recepție la 022 60 50 60."
    },
    {
      "q": "Am nevoie de bilet de trimitere de la policlinică sau medicul de familie?",
      "a": "Nu. Spre deosebire de policlinicile de stat unde este necesar bilet de trimitere CNAM și programare prin registratură, la Revimed PLUS+ vă programați direct la 022 60 50 60 sau +373 79 422 908, Luni - Vineri 09:00 - 15:00."
    },
    {
      "q": "Cum ajung la clinică cu transportul public din Ciocana, Rîșcani sau Poșta Veche?",
      "a": "Pe bd. Mircea cel Bătrân circulă troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191. Adresa exactă este Str. Mircea cel Bătrân 13/2 (atenție: nr. 13/2, MD-2044). Vin pacienți și din Bubuieci, Colonița, Tohatin și Vadul lui Vodă."
    },
    {
      "q": "Ce program de lucru are centrul medical?",
      "a": "Luni - Vineri, 09:00 - 15:00. Programările se fac telefonic în acest interval."
    },
    {
      "q": "Se fac investigații pe loc, fără drum în altă clinică?",
      "a": "Da. În clinică se fac EEG 19 canale (1600 MDL), cartografiere cerebrală 3D (600 MDL), REG Rheotest (500 MDL), EHO-EG (250 MDL), ESG (500 MDL) și analiza neinvazivă AMP 117 indici (1000 MDL)."
    },
    {
      "q": "Se tratează și copii?",
      "a": "Da. Dr. Igor Revenco consultă copii și adolescenți (neuropediatrie): somn, vorbire, ticuri, atenție, cefalee. Consultația primară costă 500 MDL."
    },
    {
      "q": "Cât costă fizioterapia și kinetoterapia în Ciocana?",
      "a": "O ședință de fizioterapie cu aparat costă 100 MDL / 30 min (curs de 5 ședințe: 500 MDL; 10 ședințe: 1000 MDL), masajul terapeutic 200 MDL / 60 min și kinetoterapia 250 MDL."
    },
    {
      "q": "Clinica oferă servicii de urgență?",
      "a": "Nu. Centrul lucrează cu programare, în ambulatoriu. În caz de urgență (durere acută în piept, paralizie bruscă, convulsii active, suspiciune de AVC) apelați 112."
    },
    {
      "q": "Cine este medicul care consultă?",
      "a": "Dr. Igor Revenco, medic neurolog, neurochirurg și neuropediatru de categorie superioară, doctor în neurochirurgie (USMF), membru EANS, cu peste 35 de ani de experiență clinică."
    }
  ],
  "relatedLinks": [
    {
      "href": "/neurolog-ciocana-chisinau/",
      "label": "Neurolog Ciocana"
    },
    {
      "href": "/fizioterapie-ciocana-chisinau/",
      "label": "Fizioterapie Ciocana"
    },
    {
      "href": "/recuperare-medicala-ciocana-chisinau/",
      "label": "Recuperare Medicală Ciocana"
    },
    {
      "href": "/neurochirurg-ciocana-chisinau/",
      "label": "Neurochirurg Ciocana"
    },
    {
      "href": "/neuropediatru-ciocana-chisinau/",
      "label": "Neuropediatru Ciocana"
    },
    {
      "href": "/eeg-ciocana-chisinau/",
      "label": "EEG Ciocana"
    },
    {
      "href": "/investigatii-neurologice-ciocana-chisinau/",
      "label": "Investigații Ciocana"
    },
    {
      "href": "/cat-costa-consultatie-neurolog-chisinau/",
      "label": "Cât costă consultația"
    },
    {
      "href": "/programare-neurolog-fara-bilet-trimitere-chisinau/",
      "label": "Programare fără trimitere"
    },
    {
      "href": "/preturi/",
      "label": "Toate prețurile"
    },
    {
      "href": "/contact/",
      "label": "Contact și hartă"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
