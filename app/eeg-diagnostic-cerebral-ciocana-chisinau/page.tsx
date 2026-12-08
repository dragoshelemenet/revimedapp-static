import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/eeg-diagnostic-cerebral-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/eeg-diagnostic-cerebral-ciocana-chisinau/", ru: "/ru/eeg-diagnostika-mozga-chekany-kishinev/", "x-default": "/eeg-diagnostic-cerebral-ciocana-chisinau/" },
 title: "EEG & Diagnostic Cerebral Ciocana Chișinău",
 description: "EEG adulți și copii (1600 MDL), Cartografiere creier 3D (600 MDL), REG vascular (500 MDL), EHO-EG (250 MDL) și RUNO (500 MDL) în Ciocana, Chișinău. Mircea cel Bătrân 13/2. 022 60 50 60."
});

export default function EegDiagnosticCerebralCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/eeg-diagnostic-cerebral-ciocana-chisinau"
   crumbLabel="EEG & Diagnostic Cerebral Ciocana"
   h1="EEG, REG și Cartografiere Cerebrală în Ciocana, Chișinău: Diagnostic Neurologic pe Loc"
   lead="Electroencefalografie 19 canale (1600 MDL), Cartografiere cerebrală 3D (600 MDL), Reoencefalografie REG (500 MDL) și EHO-EG (250 MDL) chiar pe Mircea cel Bătrân 13/2."
   directAnswer="În sectorul Ciocana, Chișinău (str. Mircea cel Bătrân 13/2), Centrul Medical Revimed PLUS+ realizează pachet complet de diagnostic funcțional cerebral fără bilet de trimitere: EEG 19 canale pentru adulți și copii (1600 MDL), Cartografierea creierului 3D (600 MDL), Reoencefalografie REG Rheotest (500 MDL), EHO-Encefalografie (250 MDL), Termalgometrie RUNO a sistemului nervos vegetativ (500 MDL) și evaluare neuropsihologică (700 MDL), cu interpretare directă de Dr. Igor Revenco. Tarife orientative. Tel: 022 60 50 60."
   introParagraph="Pacienții care caută unde pot face EEG în Ciocana sau un test al circulației cerebrale fără cozi în policlinici pot realiza întreaga baterie funcțională într-un singur cabinet, cu corelare clinică imediată."
   symptomsHeading="Când este indicat diagnosticul cerebral (EEG / REG / 3D Brain Mapping)"
   symptoms={[
    "Episoade de pierdere a cunoștinței, convulsii, ticuri sau suspiciune de epilepsie (EEG 1600 MDL);",
    "Migrene persistente, amețeli, tinitus sau recuperare după traumatism / comoție cerebrală (REG 500 MDL + EHO-EG 250 MDL);",
    "Întârziere de vorbire, tulburări de somn sau dificultăți școlare la copii și adolescenți;",
    "Tulburări vegetative, atacuri de panică sau deteriorare cognitivă și de memorie (Cartografiere 3D 600 MDL + RUNO 500 MDL)."
]}
   approachHeading="Cum alegi corect între EEG, REG, EHO-EG și RMN"
   approachParagraphs={[
    "Fiecare investigație răspunde la o întrebare clinică precisă: EEG măsoară activitatea electrică a scoarței cerebrale, REG evaluează tonusul și fluxul vaselor cerebrale, EHO-EG estimează rapid structurile mediane, iar RMN oferă imagine anatomică structurală.",
    "Dr. Igor Revenco interpretează traseele EEG și REG în contextul simptomelor tale și decide dacă este necesară suplimentarea cu RMN sau inițierea imediată a tratamentului. Toate tarifele au caracter orientativ."
]}
   customDecisionTable={{
    "heading": "Comparație investigații cerebrale disponibile în Ciocana",
    "columns": [
        "Metodă",
        "Ce arată",
        "Indicație principală",
        "Tarif orientativ"
    ],
    "rows": [
        [
            "EEG 19 canale",
            "Activitatea bioelectrică a creierului",
            "Epilepsie, leșin, tulburări vorbire/somn",
            "1600 MDL"
        ],
        [
            "Cartografiere 3D",
            "Harta frecvențelor și simetria corticală",
            "Anxietate, insomnie, declin cognitiv",
            "600 MDL"
        ],
        [
            "REG Rheotest",
            "Debit și elasticitate vase cerebrale",
            "Migrene, vertij, hipertensiune",
            "500 MDL"
        ],
        [
            "EHO-EG",
            "Deplasări structuri mediane / tensiune",
            "Cefalee pediatrică / post-traumă",
            "250 MDL"
        ],
        [
            "Termalgometrie RUNO",
            "Echilibrul sistemului nervos vegetativ",
            "Distonie vegetovasculară, stres cronic",
            "500 MDL"
        ]
    ]
}}
   equipmentHeading="Aparatura de neurodiagnostic din Ciocana"
   equipmentCards={[
    {
        "slug": "rheotest",
        "title": "RHEOTEST Computerizat",
        "image": "/images/equipment/rheotest.webp",
        "desc": "Evaluare rapidă a circulației arteriale și venoase cerebrale fără radiații (500 MDL)."
    },
    {
        "slug": "aparat-amp",
        "title": "Analizator AMP",
        "image": "/images/equipment/aparat-amp.webp",
        "desc": "Screening metabolic complementar în aceeași vizită (1000 MDL)."
    },
    {
        "slug": "mdm-101",
        "title": "Terapie MDM-101",
        "image": "/images/equipment/mdm-101.webp",
        "desc": "Modulare mezodiencefalică pentru echilibrare neurovegetativă post-diagnostic (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Pregătire înainte de EEG sau REG în Ciocana",
    "steps": [
        "Spală părul seara sau dimineața și nu aplica fixativ, spumă sau uleiuri;",
        "Nu opri singur tratamentul antiepileptic fără acordul medicului, dar menționează ora ultimei doze;",
        "Evită cofeina și energizantele în dimineața testului REG și EEG."
    ]
}}
   redFlagsNotice={{
    "heading": "Simptome acute neurologice: apelează 112",
    "items": [
        "Crize convulsive repetate fără revenirea stării de conștiență;",
        "Paralizie bruscă, tulburare bruscă de vorbire sau traumă craniană severă: sunați de urgență la 112."
    ]
}}
   faqs={[
    {
        "q": "Cât costă un EEG în Ciocana și cât durează?",
        "a": "EEG 19 canale costă orientativ 1600 MDL; înregistrarea și interpretarea durează în medie 30-45 minute."
    },
    {
        "q": "Faceți EEG și la copii mici?",
        "a": "Da, efectuăm EEG atât pentru adulți, cât și pentru copii în condiții blânde, fără sedare invazivă."
    },
    {
        "q": "Care este diferența între EEG și REG?",
        "a": "EEG analizează undele electrice cerebrale (util în convulsii, somn), iar REG (500 MDL) măsoară fluxul și tonusul vascular cerebral (amețeli, migrene)."
    },
    {
        "q": "Pot combina EEG sau REG cu consultația neurologului în aceeași zi?",
        "a": "Da, la programarea telefonică la 022 60 50 60 stabilim o singură fereastră continuă."
    },
    {
        "q": "Eliberați rezultatul și concluzia scrisă pe loc?",
        "a": "Da, concluzia cu hărțile EEG/REG se eliberează în aceeași zi."
    },
    {
        "q": "Este periculos pentru femeile însărcinate?",
        "a": "Nu, EEG, REG și EHO-EG nu folosesc radiații ionizante."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/eeg-chisinau/",
        "label": "EEG Chișinău"
    },
    {
        "href": "/cartografierea-creierului-chisinau/",
        "label": "Cartografierea Creierului 3D"
    },
    {
        "href": "/reoencefalografie-chisinau/",
        "label": "Reoencefalografie REG"
    },
    {
        "href": "/neuropediatru-ciocana-chisinau/",
        "label": "Neuropediatru Ciocana"
    }
]}
  />
 );
}
