import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/ecografie-ecg-diagnostic-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/ecografie-ecg-diagnostic-ciocana-chisinau/", ru: "/ru/uzi-ekg-diagnostika-chekany-kishinev/", "x-default": "/ecografie-ecg-diagnostic-ciocana-chisinau/" },
 title: "Ecografie & ECG Ciocana Chișinău: Revimed",
 description: "Ecografie organe interne (250 MDL) și ECG computerizată (200 MDL) în sectorul Ciocana, Chișinău (str. Mircea cel Bătrân 13/2). Fără bilet de trimitere, rezultate pe loc. 022 60 50 60."
});

export default function EcografieEcgDiagnosticCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/ecografie-ecg-diagnostic-ciocana-chisinau"
   crumbLabel="Ecografie & ECG Ciocana"
   h1="Ecografie și ECG Computerizată în Sectorul Ciocana, Chișinău: Investigații pe Loc"
   lead="Verificare rapidă a organelor interne (250 MDL) și electrocardiografie computerizată (200 MDL) pe str. Mircea cel Bătrân 13/2, fără liste lungi de așteptare."
   directAnswer="La Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2), efectuați ecografie a organelor interne la tariful orientativ de 250 MDL și ECG computerizată la 200 MDL, fără bilet de trimitere, Luni-Vineri 09:00-15:00. În aceeași vizită puteți adăuga EHO-Encefalografie (250 MDL), Uro-test (200 MDL), REG (500 MDL) sau evaluare AMP 117 indici (1000 MDL). Rezultatele sunt eliberate pe loc. Programări: 022 60 50 60."
   introParagraph="Când cauți o ecografie sau o electrocardiogramă aproape de casă în Ciocana, nu trebuie să aștepți două săptămâni la policlinică. La Revimed PLUS+ beneficiezi de programare rapidă în aceeași săptămână, interpretare imediată și posibilitatea consultului medical pe loc."
   symptomsHeading="Ce investigații poți combina într-o singură vizită la Ciocana"
   symptoms={[
    "Ecografie organe interne (250 MDL orientativ): ficat, vezică biliară, pancreas, splină, rinichi;",
    "ECG computerizată cu interpretare imediată (200 MDL orientativ): ritm cardiac, ischemie, palpitații, control pre-fizioterapie;",
    "EHO-Encefalografie (250 MDL) și Reoencefalografie REG (500 MDL) pentru dureri de cap și circulație cerebrală;",
    "Uro-test (200 MDL) și analizator neinvaziv AMP 117 parametri orientativi (1000 MDL)."
]}
   approachHeading="Avantajul investigației integrate cu neurologul în Ciocana"
   approachParagraphs={[
    "Înainte de anumite proceduri de fizioterapie sau la apariția palpitațiilor, vertijului ori durerilor lombare care pot mima afecțiuni renale, un ECG (200 MDL) și o ecografie a organelor interne (250 MDL) clarifică imediat tablou clinic.",
    "Nu este necesar bilet de trimitere, iar rezultatele se eliberează în aceeași dimineață. Toate tarifele au caracter orientativ și nu constituie ofertă publică fermă."
]}
   customDecisionTable={{
    "heading": "Tarife orientative și indicații pentru ecografie & ECG în Ciocana",
    "columns": [
        "Investigație pe loc",
        "Ce evaluează",
        "Pregătire necesară",
        "Tarif orientativ"
    ],
    "rows": [
        [
            "Ecografie organe interne",
            "Ficat, colecist, pancreas, splină, rinichi",
            "Repaus alimentar 4-6 ore / apă după caz",
            "250 MDL"
        ],
        [
            "ECG computerizată",
            "Ritm cardiac, conducere, repolarizare",
            "10 minute repaus înainte",
            "200 MDL"
        ],
        [
            "EHO-Encefalografie",
            "Structuri cerebrale mediane / presiune",
            "Fără pregătire specială",
            "250 MDL"
        ],
        [
            "Uro-test",
            "Screening urinar orientativ",
            "Fără restricții complexe",
            "200 MDL"
        ]
    ]
}}
   equipmentHeading="Baza de diagnostic funcțional din str. Mircea cel Bătrân 13/2"
   equipmentCards={[
    {
        "slug": "aparat-amp",
        "title": "Screening AMP 117 indici",
        "image": "/images/equipment/aparat-amp.webp",
        "desc": "Evaluare neinvazivă complementară a parametrilor circulatori și metabolici (1000 MDL)."
    },
    {
        "slug": "rheotest",
        "title": "RHEOTEST Cerebral",
        "image": "/images/equipment/rheotest.webp",
        "desc": "Completare vasculară pentru pacienții cu amețeli, hipertensiune sau dureri de cap (500 MDL)."
    },
    {
        "slug": "electrosomn-3",
        "title": "Electrosomn & Recuperare",
        "image": "/images/equipment/electrosomn-3.webp",
        "desc": "Acces direct la proceduri de relaxare vegetativă după verificare ECG (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Pregătirea corectă pentru ecografie și ECG",
    "steps": [
        "Pentru ecografia organelor abdominale este recomandat repaus alimentar de 4-6 ore (evită băuturile carbogazoase înainte);",
        "Pentru ECG poți mânca normal, dar evită cafeaua tare sau efortul fizic imediat înainte de înregistrare;",
        "Adu ecografiile și electrocardiogramele anterioare pentru comparație în dinamică."
    ]
}}
   redFlagsNotice={{
    "heading": "Durere toracică acută: apelează 112",
    "items": [
        "Durere puternică în piept care iradiază în braț, maxilar sau spate cu transpirații reci: nu veni pe jos, sună imediat la 112;",
        "Colică renală cu febră mare și frisoane necesită evaluare urgentă la spital."
    ]
}}
   faqs={[
    {
        "q": "Cât costă ecografia și ECG în sectorul Ciocana la Revimed PLUS+?",
        "a": "Tariful orientativ este 250 MDL pentru ecografia organelor interne și 200 MDL pentru ECG computerizată."
    },
    {
        "q": "Este nevoie de trimitere pentru ecografie sau ECG?",
        "a": "Nu, ambele investigații se efectuează la cerere și pe bază de programare telefonică la 022 60 50 60."
    },
    {
        "q": "Primesc rezultatul imediat?",
        "a": "Da, descrierea și concluzia scrisă sunt eliberate pe loc după finalizarea procedurii."
    },
    {
        "q": "Pot face ECG înainte de fizioterapie în aceeași zi?",
        "a": "Da, la programarea de dimineață puteți efectua ECG și începe planul de recuperare dacă nu există contraindicații."
    },
    {
        "q": "Ce program aveți pentru investigații?",
        "a": "Luni-Vineri între 09:00 și 15:00 pe str. Mircea cel Bătrân 13/2."
    },
    {
        "q": "Este necesară programarea prealabilă pentru ecografie sau ECG?",
        "a": "Da, examinările ecografice, ECG și evaluările neurologice sunt disponibile cu programare prealabilă telefonică."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/ecografie-ecg-chisinau/",
        "label": "Ecografie & ECG Chișinău"
    },
    {
        "href": "/evaluare-amp-screening-fara-ac-ciocana-chisinau/",
        "label": "Evaluare AMP Fără Ac"
    },
    {
        "href": "/eeg-diagnostic-cerebral-ciocana-chisinau/",
        "label": "EEG & REG Ciocana"
    },
    {
        "href": "/programare-preturi-centru-medical-ciocana-chisinau/",
        "label": "Programare & Prețuri Ciocana"
    }
]}
  />
 );
}
