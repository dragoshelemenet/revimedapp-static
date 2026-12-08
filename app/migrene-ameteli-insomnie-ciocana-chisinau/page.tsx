import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/migrene-ameteli-insomnie-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/migrene-ameteli-insomnie-ciocana-chisinau/", ru: "/ru/migren-golovokruzhenie-bessonnitsa-chekany-kishinev/", "x-default": "/migrene-ameteli-insomnie-ciocana-chisinau/" },
 title: "Migrene, Amețeli & Insomnie Ciocana Chișinău",
 description: "Tratament migrene, amețeli, vertij, tinitus, distonie și insomnie în Ciocana, Chișinău (str. Mircea cel Bătrân 13/2). Neurolog, REG, EEG, Electrosomn, Transair, MDM. 022 60 50 60."
});

export default function MigreneAmeteliInsomnieCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/migrene-ameteli-insomnie-ciocana-chisinau"
   crumbLabel="Migrene, Amețeli & Insomnie Ciocana"
   h1="Tratament Migrene, Amețeli, Distonie și Insomnie în Ciocana, Chișinău"
   lead="Evaluare vasculară cerebrală și neurostimulare nemedicamentoasă pe str. Mircea cel Bătrân 13/2, fără bilet de trimitere."
   directAnswer="La Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2), pacienții cu migrene cronice, amețeli, zgomote în urechi, atacuri vegetative sau insomnie primesc evaluare completă de la Dr. Igor Revenco (consultație primară 500 MDL, repetată 400 MDL), investigare vasculară REG (500 MDL), Termalgometrie RUNO (500 MDL), EEG (1600 MDL) și protocoale blânde de neuromodulare (Electrosomn, Transair TES, MDM-101, acupunctură, ozonoterapie, biofeedback) la 100 MDL / 30 min (tarife orientative). Tel: 022 60 50 60."
   introParagraph="Durerile de cap persistente și vertijul afectează sever randamentul zilnic, iar abuzul de analgezice întreține frecvent cefaleea de rebound. În clinica noastră din Ciocana combinăm diagnosticarea cauzei (vasculară, cervicală sau vegetativă) cu terapii non-medicamentoase blânde."
   symptomsHeading="Simptome frecvent evaluate în Ciocana"
   symptoms={[
    "Migrene cu sau fără aură, cefalee de tensiune și cefalee prin abuz medicamentos;",
    "Amețeli, instabilitate la mers, vertij cervical și sindromul arterei vertebrale;",
    "Zgomote în urechi (tinitus), sensibilitate la lumină/sunete și oboseală matinală;",
    "Insomnie cronică, distonie neurovegetativă, atacuri de panică și epuizare (burnout)."
]}
   approachHeading="Neuromodulare și refacere neurovegetativă pe loc"
   approachParagraphs={[
    "După verificarea circulației cerebrale prin REG Rheotest (500 MDL) și, la nevoie, EEG (1600 MDL) sau testare vegetativă RUNO (500 MDL), schema de recuperare include ședințe pe Electrosomn-3/4T, Transair TES, MDM-101, biofeedback, oxigenoterapie cu ozon sau acupunctură (100 MDL / 30 min).",
    "Scopul este scăderea frecvenței crizelor de migrenă, reglarea somnului natural și reducerea hiperreactivității sistemului nervos simpatic. Toate tarifele au caracter orientativ."
]}
   customDecisionTable={{
    "heading": "Cum investigăm și tratăm migrenele, amețelile și insomnia în Ciocana",
    "columns": [
        "Simptom predominant",
        "Investigație cheie pe loc",
        "Terapii fizice asociate (100 MDL / 30 min)"
    ],
    "rows": [
        [
            "Amețeli și cefalee occipitală",
            "REG Rheotest (500 MDL) + consult neurolog",
            "Ozonoterapie, Amplipuls cervical, acupunctură"
        ],
        [
            "Migrenă cronică și stres",
            "EEG (1600 MDL) / RUNO (500 MDL)",
            "Transair TES, Electrosomn, Fototerapie AVS"
        ],
        [
            "Insomnie și anxietate vegetativă",
            "Cartografiere 3D (600 MDL) / Evaluare cognitivă",
            "Electrosomn-3/4T, MDM-101, Biofeedback"
        ]
    ]
}}
   equipmentHeading="Tehnologii neurovegetative pe str. Mircea cel Bătrân 13/2"
   equipmentCards={[
    {
        "slug": "electrosomn-3",
        "title": "Electrosomn-3",
        "image": "/images/equipment/electrosomn-3.webp",
        "desc": "Reglare blândă a somnului și scăderea stresului vegetativ (100 MDL / 30 min)."
    },
    {
        "slug": "transair-01p-transair-05",
        "title": "Transair TES",
        "image": "/images/equipment/transair.webp",
        "desc": "Stimulare transcraniană pentru diminuarea durerilor migrenoase și echilibrare (100 MDL / 30 min)."
    },
    {
        "slug": "mdm-101",
        "title": "MDM-101",
        "image": "/images/equipment/mdm-101.webp",
        "desc": "Terapie mezodiencefalică pentru refacere neuroendocrină și tonus adaptativ (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Sfaturi utile înainte de consultația pentru migrene sau amețeli",
    "steps": [
        "Ține un scurt jurnal de 3-5 zile cu ora durerii, intensitatea și analgezicele luate;",
        "Notează valorile tensiunii arteriale măsurate dimineața și seara;",
        "Evită cofeina în exces în ziua testării REG și Electrosomn."
    ]
}}
   redFlagsNotice={{
    "heading": "Semne de alarmă la cefalee sau vertij: sună 112",
    "items": [
        "Cefalee bruscă maximală în câteva secunde, febră cu ceafă înțepenită sau vedere dublă bruscă;",
        "Vertij brusc însoțit de vorbire neclară sau slăbiciune pe o parte a corpului: apelează 112."
    ]
}}
   faqs={[
    {
        "q": "Poate un neurolog să distingă migrena de amețeala cauzată de coloana cervicală?",
        "a": "Da, examenul clinic combinat cu REG Rheotest (500 MDL) și evaluarea cervicală diferențiază exact originea."
    },
    {
        "q": "Ajută Electrosomnul și Transair în insomnie și migrene fără medicamente grele?",
        "a": "Da, ședințele de 30 min (100 MDL) sunt utilizate ca terapii adjuvante non-invazive pentru reglarea somnului și reducerea pragului de durere."
    },
    {
        "q": "Cât costă pachetul inițial pentru migrenă sau vertij în Ciocana?",
        "a": "Consultația primară la neurolog este 500 MDL (repetată 400 MDL), REG 500 MDL, iar procedurile de neuromodulare 100 MDL / 30 min."
    },
    {
        "q": "Lucrați fără bilet de trimitere?",
        "a": "Da, programările se fac direct telefonic la 022 60 50 60."
    },
    {
        "q": "Câte ședințe de Electrosomn sunt recomandate de obicei?",
        "a": "În mod orientativ 5-10 ședințe în funcție de răspunsul individual."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/tratament-migrene-chisinau/",
        "label": "Tratament Migrene Chișinău"
    },
    {
        "href": "/ameteli-vertij-chisinau/",
        "label": "Amețeli și Vertij Chișinău"
    },
    {
        "href": "/insomnie-tratament-chisinau/",
        "label": "Insomnie Chișinău"
    },
    {
        "href": "/electrosomn-chisinau/",
        "label": "Electrosomn Chișinău"
    },
    {
        "href": "/distonie-neurovegetativa-chisinau/",
        "label": "Distonie Neurovegetativă"
    }
]}
  />
 );
}
