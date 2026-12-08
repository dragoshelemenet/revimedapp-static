import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/ce-sa-aduc-la-consultatia-neurologica-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/ce-sa-aduc-la-consultatia-neurologica-chisinau/","ru":"/ru/chto-vzyat-na-priem-nevrologa-kishinev/","x-default":"/ce-sa-aduc-la-consultatia-neurologica-chisinau/"},
  title: "Ce Aduc la Neurolog Chișinău: Lista Pași",
  description: "Ce aduc la consultația la neurolog: RMN/CT pe CD, analize, lista medicamentelor, carnetul copilului. Lista completă și cum te pregătești. Chișinău, Ciocana."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/ce-sa-aduc-la-consultatia-neurologica-chisinau",
  "crumbLabel": "Ce aduc la consultația neurologică",
  "h1": "Ce Aduc la Consultația Neurologică: Lista Completă și Pregătire",
  "lead": "Listă scurtă, pe categorii, cu ce pui în geantă pentru consultația la neurolog sau neurochirurg, plus cum descrii simptomele ca medicul să primească informațiile potrivite din primele minute.",
  "directAnswer": "La consultația neurologică aduci actul de identitate, imagistica pe CD sau film (RMN, CT), analizele recente, lista medicamentelor cu doze și o notiță despre simptome (de când, cât de des, ce le agravează). Pentru copii adaugi carnetul de sănătate. Consultația la Revimed PLUS+ Ciocana costă 500 MDL (repetată 400 MDL). Programări: 022 60 50 60.",
  "introParagraph": "O consultație bine pregătită scurtează diagnosticul și evită repetarea investigațiilor. Medicul are nevoie de imagini, nu doar de rapoarte, și de un istoric clar al simptomelor, care se poate scrie în cinci minute acasă.",
  "symptomsHeading": "Lista de aduși la consultație",
  "symptoms": [
    "Actul de identitate și, la copii, carnetul de sănătate",
    "Imagistica pe CD, stick sau film (RMN, CT, radiografii), nu doar descrierea",
    "Analizele și rapoartele medicale recente, inclusiv externări",
    "Lista medicamentelor și suplimentelor cu dozele și durata",
    "Notiță despre simptome: de când, cât de des, ce le agravează sau le ameliorează",
    "Pentru EEG: păr curat și uscat, fără gel sau fixativ"
  ],
  "approachHeading": "Cum scrii notița despre simptome",
  "approachParagraphs": [
    "Notează: când a început simptomul, dacă este constant sau în episoade, cât durează un episod, ce îl declanșează, ce îl ameliorează, dacă a apărut după un efort, un traumatism sau o boală. Adaugă orice alte simptome, chiar dacă par fără legătură.",
    "Spune sincer ce tratamente ai încercat și cu ce rezultat. Pentru dureri de cap ajută un jurnal de câteva săptămâni cu zilele și intensitatea. Pentru amețeli notează dacă apar la schimbarea poziției.",
    "Dacă simptomul este acut sau brusc (slăbiciune pe o parte, tulburări de vorbire, pierderea cunoștinței), nu pregătiți nimic: apelați 112."
  ],
  "equipmentHeading": "Investigații care se pot face în aceeași vizită",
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
      "slug": "electrosomn-3",
      "image": "/images/equipment/electrosomn-3.webp",
      "title": "Electrosomn (100 MDL / 30 min)",
      "desc": "Neurostimulare blândă pentru somn și stres."
    }
  ],
  "faqs": [
    {
      "q": "Ce aduc la prima consultație la neurolog?",
      "a": "Actul de identitate, imagistica pe CD (RMN/CT), analizele recente, lista medicamentelor și o notiță despre simptome."
    },
    {
      "q": "Trebuie să aduc RMN-ul pe CD?",
      "a": "Da, este recomandat. Medicul evaluează imaginile, iar raportul scris singur nu este suficient."
    },
    {
      "q": "Ce aduc pentru un copil?",
      "a": "Carnetul de sănătate, eventualele analize sau imagistică, lista medicamentelor și o notiță despre somn, comportament și motivul vizitei."
    },
    {
      "q": "Cum mă pregătesc pentru EEG?",
      "a": "Veniți cu părul curat și uscat, fără gel sau fixativ, și mâncați normal. Aduceți lista medicamentelor."
    },
    {
      "q": "Trebuie să vin nemâncat?",
      "a": "Nu este nevoie pentru consultație. Dacă medicul recomandă analize care cer asta, vă spune înainte."
    },
    {
      "q": "Ce teste neurologice sunt incluse în examenul neurologic?",
      "a": "Examenul neurologic verifică conștiența și memoria, nervii cranieni, reflexele, forța musculară, sensibilitatea, coordonarea, mersul și semnele de compresie vertebrală."
    },
    {
      "q": "Cât costă consultația?",
      "a": "500 MDL consultația primară și 400 MDL cea repetată, la Revimed PLUS+."
    }
  ],
  "relatedLinks": [
    {
      "href": "/programare-neurolog-fara-bilet-trimitere-chisinau/",
      "label": "Programare fără trimitere"
    },
    {
      "href": "/cat-costa-consultatie-neurolog-chisinau/",
      "label": "Cât costă consultația"
    },
    {
      "href": "/neurolog-ciocana-chisinau/",
      "label": "Neurolog Ciocana"
    },
    {
      "href": "/eeg-ciocana-chisinau/",
      "label": "EEG Ciocana"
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
