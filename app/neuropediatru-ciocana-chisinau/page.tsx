import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/neuropediatru-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/neuropediatru-ciocana-chisinau/","ru":"/ru/detskiy-nevrolog-chekany-kishinev/","x-default":"/neuropediatru-ciocana-chisinau/"},
  title: "Neuropediatru Ciocana, Chișinău: 500 MDL",
  description: "Neuropediatru în Ciocana, Chișinău: somn, vorbire, ticuri, ADHD, cefalee la copii. Consultație 500 MDL, EEG 1600 MDL, Str. Mircea cel Bătrân 13/2. 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/neuropediatru-ciocana-chisinau",
  "crumbLabel": "Neuropediatru Ciocana",
  "h1": "Neuropediatru în Ciocana, Chișinău: Neurolog pentru Copii",
  "lead": "Consultații de neurologie pediatrică în Ciocana, cu Dr. Igor Revenco: evaluare calmă, fără grabă, pentru somn, vorbire, ticuri, atenție, cefalee și monitorizare după traumatisme, cu EEG pentru copii în aceeași clinică.",
  "directAnswer": "Neuropediatrul din Ciocana, Chișinău, consultă copii și adolescenți la Revimed PLUS+, Str. Mircea cel Bătrân 13/2. Consultația primară costă 500 MDL (repetată 400 MDL), EEG 19 canale 1600 MDL, cartografiere 3D 600 MDL. Se evaluează somnul, vorbirea, ticurile, atenția și cefaleea. Programări: 022 60 50 60.",
  "introParagraph": "Părinții din Ciocana întreabă de obicei dacă copilul trebuie dus la neurolog, de la ce vârstă și ce se întâmplă la o consultație. Pe scurt: nu există o vârstă minimă pentru o evaluare, consultația este fără durere, iar dacă medicul recomandă EEG, acesta se face în aceeași clinică.",
  "symptomsHeading": "Când duc copilul la neuropediatru",
  "symptoms": [
    "Vorbește mai târziu decât copiii de aceeași vârstă sau se bâlbâie",
    "Doarme agitat, se trezește des, are coșmaruri sau umblă în somn",
    "Are dureri de cap repetate sau amețeli la școală",
    "Prezintă ticuri, clipit excesiv, hiperactivitate sau dificultăți de concentrare",
    "A avut convulsii cu febră sau o lovitură la cap și are nevoie de monitorizare"
  ],
  "approachHeading": "Cum decurge consultația la neuropediatru",
  "approachParagraphs": [
    "Medicul discută mai întâi cu părintele: dezvoltarea copilului, somnul, comportamentul, antecedentele. Apoi urmează examenul neurologic adaptat vârstei, într-un ritm calm. Copilul nu este înțepat sau speriat.",
    "Dacă este nevoie, se recomandă o investigație neinvazivă: EEG 19 canale (1600 MDL), cartografiere cerebrală 3D (600 MDL) sau EHO-EG (250 MDL). Planul prioritizează metode blânde: igiena somnului, proceduri de relaxare (Electrosomn 100 MDL / 30 min) și colaborare cu logopedul sau psihologul.",
    "Părintele pleacă cu explicații clare și cu un plan. Consultația repetată costă 400 MDL. Pentru urgențe (convulsii active, pierderea cunoștinței) apelați 112."
  ],
  "equipmentHeading": "Diagnostic neinvaziv și proceduri blânde pentru copii",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest",
      "desc": "Evaluare neinvazivă a circulației cerebrale, fără disconfort."
    },
    {
      "slug": "electrosomn-4t",
      "image": "/images/equipment/electrosomn-4t.webp",
      "title": "Electrosomn-4T (protocol blând)",
      "desc": "Relaxare a sistemului nervos pentru somn agitat și hiperexcitabilitate."
    },
    {
      "slug": "aparat-amp",
      "image": "/images/equipment/aparat-amp.webp",
      "title": "Analizator neinvaziv AMP",
      "desc": "Screening rapid, fără înțepături, bine tolerat de copii."
    }
  ],
  "faqs": [
    {
      "q": "La ce vârstă pot duce copilul la neuropediatru?",
      "a": "Nu există o vârstă minimă. Se evaluează copii mici, preșcolari, școlari și adolescenți, în funcție de motivul vizitei: somn, vorbire, cefalee, ticuri, atenție, dezvoltare."
    },
    {
      "q": "Cât costă consultația la neuropediatru în Ciocana?",
      "a": "500 MDL consultația primară și 400 MDL cea repetată, la Revimed PLUS+, Str. Mircea cel Bătrân 13/2."
    },
    {
      "q": "Doare examenul neurologic la copil?",
      "a": "Nu. Examenul este adaptat vârstei și se face calm, fără înțepături. EEG-ul este tot neinvaziv, cu electrozi pe scalp."
    },
    {
      "q": "Se face EEG pentru copii în clinică?",
      "a": "Da. EEG 19 canale costă 1600 MDL, iar cartografierea cerebrală 3D 600 MDL, cu interpretare de către medic în aceeași clinică."
    },
    {
      "q": "Ce aduc la prima consultație?",
      "a": "Carnetul de sănătate, eventuale analize sau imagistică, lista medicamentelor și o scurtă notiță cu ce vă îngrijorează (de când, cât de des)."
    },
    {
      "q": "Copilul meu se bâlbâie. Este nevoie de neurolog?",
      "a": "O evaluare neurologică ajută la excluderea altor cauze și la planificarea alături de logoped. Medicul discută cu familia pașii potriviți vârstei copilului."
    },
    {
      "q": "Se oferă și somn mai bun, fără medicamente?",
      "a": "Planul începe cu igiena somnului și metode blânde. Sedințele de Electrosomn costă 100 MDL / 30 min, după indicația medicului."
    }
  ],
  "relatedLinks": [
    {
      "href": "/neuropediatru-chisinau/",
      "label": "Neuropediatru Chișinău"
    },
    {
      "href": "/eeg-copii-chisinau/",
      "label": "EEG copii"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    },
    {
      "href": "/intarziere-vorbire-copii-neuropediatru-chisinau/",
      "label": "Întârziere de vorbire"
    },
    {
      "href": "/tulburari-de-somn-copii-neuropediatru-chisinau/",
      "label": "Tulburări de somn la copii"
    },
    {
      "href": "/adhd-hiperactivitate-copii-neuropediatru-chisinau/",
      "label": "ADHD și hiperactivitate"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
