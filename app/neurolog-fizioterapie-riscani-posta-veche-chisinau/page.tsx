import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/neurolog-fizioterapie-riscani-posta-veche-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/neurolog-fizioterapie-riscani-posta-veche-chisinau/", ru: "/ru/nevrolog-fizioterapiya-ryshkanovka-staraya-pochta-kishinev/", "x-default": "/neurolog-fizioterapie-riscani-posta-veche-chisinau/" },
 title: "Neurolog Rîșcani, Poșta Veche: Chișinău",
 description: "Centru medical aproape de Rîșcani, Poșta Veche, Bubuieci, Budești, Tohatin și Colonița: Revimed PLUS+ Ciocana (Mircea cel Bătrân 13/2). Neurolog, ecografie, ECG, fizioterapie. 022 60 50 60."
});

export default function NeurologFizioterapieRiscaniPostaVecheChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/neurolog-fizioterapie-riscani-posta-veche-chisinau"
   crumbLabel="Rîșcani, Poșta Veche & Suburbii"
   h1="Centru Medical, Neurolog și Fizioterapie pentru Rîșcani, Poșta Veche, Bubuieci, Budești și Tohatin"
   lead="Acces rapid la doar 10-15 minute spre str. Mircea cel Bătrân 13/2 (Ciocana): fără ambuteiajul din centru și fără bilet de trimitere."
   directAnswer="Pentru locuitorii din Rîșcani, Poșta Veche, Ciocana și suburbiile Bubuieci, Budești, Tohatin, Colonița, Cruzești, Stăuceni și Vadul lui Vodă, Centrul Medical Revimed PLUS+ de pe str. Mircea cel Bătrân 13/2 este cel mai accesibil centru integrat de neurologie, neurochirurgie, recuperare medicală, ecografie (250 MDL), ECG (200 MDL), EEG (1600 MDL), AMP (1000 MDL) și fizioterapie (100 MDL / 30 min), fără bilet de trimitere și fără aglomerația din centrul orașului. Programări: 022 60 50 60."
   introParagraph="Dacă locuiești în nord-estul Chișinăului sau în suburbiile estice și cauți un neurolog bun sau o bază completă de fizioterapie aproape de casă, nu e necesar să pierzi timp în traficul spre Centru. Pe bulevardul Mircea cel Bătrân 13/2 ajungi direct și ușor."
   symptomsHeading="Cum ajungi rapid din Rîșcani, Poșta Veche și suburbiile de est"
   symptoms={[
    "Din Rîșcani: 8-12 minute pe str. Alecu Russo direct până la bulevardul Mircea cel Bătrân 13/2 (troleibuze 13, 24, 26; autobuz 5, 23; microbuz 113, 191);",
    "Din Poșta Veche & Stăuceni: legătură rapidă pe str. Calea Orheiului / Alecu Russo spre Ciocana, evitând ambuteiajele centrului istoric;",
    "Din Bubuieci, Budești, Tohatin, Colonița, Cruzești și Vadul lui Vodă: acces direct la intrarea estică în Ciocana, imediat spre bulevardul Mircea cel Bătrân;",
    "Toate consultațiile (500 MDL primară / 400 MDL repetată), ecografiile (250 MDL), ECG (200 MDL), EEG (1600 MDL) și cele 43 proceduri de fizioterapie (100 MDL / 30 min) se fac fără trimitere."
]}
   approachHeading="Consultație, investigații și tratament într-un singur drum din suburbii"
   approachParagraphs={[
    "Pentru pacienții care vin din Bubuieci, Budești, Tohatin, Colonița, Stăuceni sau Vadul lui Vodă, organizăm vizita astfel încât consultația Dr. Igor Revenco să poată fi urmată pe loc de REG, ECG, ecografie sau primele proceduri de fizioterapie în aceeași dimineață.",
    "Clinica activează Luni-Vineri 09:00-15:00 cu programare telefonică clară. Tarifele afișate au caracter orientativ și nu constituie ofertă publică fermă."
]}
   customDecisionTable={{
    "heading": "Timp estimat și rute de transport spre Revimed PLUS+ (Mircea cel Bătrân 13/2)",
    "columns": [
        "Zonă de plecare",
        "Rute de transport / traseu auto",
        "Durată estimată",
        "Avantaj cheie"
    ],
    "rows": [
        [
            "Rîșcani (str. Alecu Russo / Moscovei)",
            "Troleibuz 13, 24, 26; Microbuz 113, 191",
            "8-12 min",
            "Fără schimb de transport"
        ],
        [
            "Poșta Veche & Stăuceni",
            "Str. Calea Orheiului -> Alecu Russo -> Ciocana",
            "12-18 min",
            "Eviți traficul din Centru"
        ],
        [
            "Bubuieci, Budești, Tohatin, Colonița",
            "Autobuz suburban / auto spre bd. Mircea cel Bătrân",
            "10-20 min",
            "La intrarea în sectorul Ciocana"
        ],
        [
            "Ciocana (orice micro-zonă)",
            "Troleibuz 12, 13, 23, 24, 26; Autobuz 5, 23",
            "5-10 min",
            "Direct pe artera principală"
        ]
    ]
}}
   equipmentHeading="Servicii complexe imediat la intrarea în Ciocana"
   equipmentCards={[
    {
        "slug": "rheotest",
        "title": "Diagnostic Vascular REG",
        "image": "/images/equipment/rheotest.webp",
        "desc": "Evaluare rapidă în aceeași zi pentru pacienții veniți din suburbii și sectoare vecine (500 MDL)."
    },
    {
        "slug": "electrosomn-4t",
        "title": "Neurostimulare Electrosomn",
        "image": "/images/equipment/electrosomn-4t.webp",
        "desc": "Recuperare nemedicamentoasă pentru stres, somn și migrene (100 MDL / 30 min)."
    },
    {
        "slug": "amplipuls-5",
        "title": "Fizioterapie Amplipuls-5",
        "image": "/images/equipment/amplipuls-5.webp",
        "desc": "Analgezie eficientă pentru dureri de spate și articulații într-un singur drum (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Recomandări pentru pacienții din sectoare vecine și suburbii",
    "steps": [
        "Menționează recepției la 022 60 50 60 dacă vii din suburbii și dorești să combini consultul cu ecografia, ECG sau EEG într-o singură deplasare;",
        "Adu toate discurile RMN/CT sau analizele recente;",
        "Planifică sosirea cu 10 minute înainte de ora programată."
    ]
}}
   redFlagsNotice={{
    "heading": "Urgențe medicale: apelează 112",
    "items": [
        "Nu porni la drum cu simptome acute de AVC (asimetrie facială, vorbire neclară, paralizie) sau infarct (durere intensă în piept): apelează imediat 112."
    ]
}}
   faqs={[
    {
        "q": "Care este cea mai apropiată clinică de neurologie și fizioterapie pentru Rîșcani și Poșta Veche?",
        "a": "Centrul Medical Revimed PLUS+ pe str. Mircea cel Bătrân 13/2 (Ciocana), la doar 8-15 minute pe str. Alecu Russo."
    },
    {
        "q": "Primiți pacienți din Bubuieci, Budești, Tohatin, Colonița și Stăuceni fără viză de Ciocana?",
        "a": "Da, fiind clinică privată fără bilet de trimitere, primim pacienți din orice sector sau suburbie a Chișinăului și din întreaga țară."
    },
    {
        "q": "Pot face consultația, ecografia și prima ședință de fizioterapie într-o singură zi?",
        "a": "Da, la programarea telefonică la 022 60 50 60 organizăm totul secvențial."
    },
    {
        "q": "Ce mijloace de transport circulă din Rîșcani spre str. Mircea cel Bătrân 13/2?",
        "a": "Troleibuzele 13, 24, 26, autobuzele 5 și 23, microbuzele 113 și 191."
    },
    {
        "q": "Cât costă consultația și procedurile?",
        "a": "Consultație primară 500 MDL (repetată 400 MDL), ECG 200 MDL, Ecografie 250 MDL, aparate fizioterapie 100 MDL / 30 min."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/neurolog-ciocana-chisinau/",
        "label": "Neurolog Ciocana"
    },
    {
        "href": "/fizioterapie-ciocana-chisinau/",
        "label": "Fizioterapie Ciocana"
    },
    {
        "href": "/ecografie-ecg-diagnostic-ciocana-chisinau/",
        "label": "Ecografie & ECG"
    },
    {
        "href": "/programare-preturi-centru-medical-ciocana-chisinau/",
        "label": "Programare & Prețuri"
    }
]}
  />
 );
}
