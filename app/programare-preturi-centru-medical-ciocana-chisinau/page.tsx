import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/programare-preturi-centru-medical-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/programare-preturi-centru-medical-ciocana-chisinau/", ru: "/ru/zapis-tseny-medtsentr-chekany-kishinev/", "x-default": "/programare-preturi-centru-medical-ciocana-chisinau/" },
 title: "Prețuri & Programare Ciocana Chișinău",
 description: "Prețuri transparente și programare fără bilet de trimitere la Centrul Medical Revimed PLUS+ Ciocana (str. Mircea cel Bătrân 13/2). Consultație 500 MDL, ECO 250 MDL, ECG 200 MDL. 022 60 50 60."
});

export default function ProgramarePreturiCentruMedicalCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/programare-preturi-centru-medical-ciocana-chisinau"
   crumbLabel="Prețuri & Programare Ciocana"
   h1="Programare Fără Bilet de Trimitere și Prețuri la Centrul Medical Ciocana"
   lead="Ghid transparent de tarife orientative (96 servicii), program de lucru și rezervare rapidă telefonică pe str. Mircea cel Bătrân 13/2, Chișinău."
   directAnswer="Programarea la Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2) se face telefonic la 022 60 50 60 sau +373 79 422 908 (Luni-Vineri 09:00-15:00), fără bilet de trimitere de la medicul de familie. Principalele tarife orientative: consultație primară neurolog, neurochirurg, fitoterapeut, reflexolog sau acupuncturist: 500 MDL (repetată 400 MDL), ECG: 200 MDL, Ecografie: 250 MDL, EHO-EG: 250 MDL, REG / ESG / RUNO: 500 MDL, Cartografiere 3D: 600 MDL, AMP 117: 1000 MDL, EEG: 1600 MDL, fizioterapie: 150 MDL, masaj: 200 MDL, iar cele 43 proceduri pe aparate și peștera de sare: 100 MDL. Tarifele au caracter orientativ și nu constituie ofertă publică fermă."
   introParagraph="Transparența costurilor înainte de vizită este unul dintre cele mai căutate criterii pentru pacienții din Ciocana. Mai jos găsești centralizate categoriile reale de tarife ale clinicii și răspunsurile la întrebările practice privind programarea."
   symptomsHeading="Structura completă a tarifelor orientative pe categorii (96 servicii)"
   symptoms={[
    "Consultații de specialitate: Neurolog / Neurochirurg / Reflexolog / Acupuncturist 500 MDL primară (400 MDL repetată), Fitoterapeut 500 MDL;",
    "Diagnostic funcțional: ECG (200 MDL), Uro-test (200 MDL), Ecografie organe interne (250 MDL), EHO-Encefalografie (250 MDL), REG Rheotest (500 MDL), Electrospondilografie ESG (500 MDL), RUNO (500 MDL), Cartografiere creier 3D (600 MDL), Evaluare neuropsihologică (700 MDL), Testare cognitivă (800 MDL), Analizator AMP 117 indici (1000 MDL), EEG (1600 MDL);",
    "Fizioterapie, Kinetoterapie & Terapie Balneară: Ședință fizioterapie 30 min (150 MDL), Fizioterapie manuală 45 min (180 MDL), Masaj terapeutic 60 min (200 MDL), Reabilitare post-operatorie (220 MDL), Programe exerciții (300 MDL), Băi cu nămol (150 MDL), Hidroterapie (200 MDL/oră), Saună terapeutică (250 MDL/oră), Masaj cu nămol (300 MDL);",
    "43 Echipamente și metode curative: Amplipuls, electroforeză, Electrosomn, Transair, Bi-LENAR, MDM, laser Spectr-LC, magnetoterapie, ultrasunete, ozonoterapie, acupunctură, Bioptron, KDJ/jad: 100 MDL / 30 min; Peștera de sare: 100 MDL / oră."
]}
   approachHeading="Cum decurge programarea și plata la Revimed PLUS+"
   approachParagraphs={[
    "Sunați la 022 60 50 60 sau +373 79 422 908 de luni până vineri între 09:00 și 15:00. Recepția confirmă disponibilitatea medicului sau a cabinetului de investigații în aceeași săptămână.",
    "Nu este nevoie de bilet de trimitere. Costurile exacte ale pachetului individual sunt comunicate înainte de proceduri, iar informațiile de pe site au caracter orientativ și nu constituie ofertă publică fermă."
]}
   customDecisionTable={{
    "heading": "Rezumat rapid tarife orientative: Centrul Medical Revimed PLUS+ Ciocana",
    "columns": [
        "Categorie",
        "Serviciu reprezentativ",
        "Durată / Detalii",
        "Tarif orientativ"
    ],
    "rows": [
        [
            "Consultație specialist",
            "Neurolog / Neurochirurg / Neuropediatru",
            "Primară / Repetată",
            "500 MDL / 400 MDL"
        ],
        [
            "Diagnostic cardiac & ECO",
            "ECG computerizată / Ecografie organe",
            "Rezultat pe loc",
            "200 MDL / 250 MDL"
        ],
        [
            "Diagnostic cerebral & spinal",
            "EHO-EG / REG / ESG / 3D / EEG",
            "Fără iradiere",
            "250-1600 MDL"
        ],
        [
            "Screening AMP",
            "Biopromin AMP-Tech 117 indici",
            "Fără ac, complementar",
            "1000 MDL"
        ],
        [
            "Fizioterapie & Masaj",
            "Aparate curative / Fizioterapie / Masaj",
            "30 min / 30 min / 60 min",
            "100 / 150 / 200 MDL"
        ]
    ]
}}
   equipmentHeading="Cele mai solicitate servicii la programarea din Ciocana"
   equipmentCards={[
    {
        "slug": "aparat-amp",
        "title": "Evaluare AMP 117 indici",
        "image": "/images/equipment/aparat-amp.webp",
        "desc": "1000 MDL: screening funcțional rapid fără recoltare de sânge."
    },
    {
        "slug": "amplipuls-6",
        "title": "Fizioterapie pe aparate",
        "image": "/images/equipment/amplipuls-6.webp",
        "desc": "100 MDL / 30 min: 43 metode curative pentru coloană, nervi și articulații."
    },
    {
        "slug": "electrosomn-3",
        "title": "Electrosomn & Neuromodulare",
        "image": "/images/equipment/electrosomn-3.webp",
        "desc": "100 MDL / 30 min: susținere nemedicamentoasă pentru somn și stres."
    }
]}
   preparationChecklist={{
    "heading": "Informații esențiale înainte să suni pentru programare",
    "steps": [
        "Pregătește motivul principal al vizitei (consultație adulți/copii, RMN hernie, ecografie/ECG sau recuperare);",
        "Verifică programul clinicii: Luni-Vineri 09:00-15:00 pe str. Mircea cel Bătrân 13/2, Ciocana;",
        "Păstrează numerele directe ale recepției: 022 60 50 60 și +373 79 422 908."
    ]
}}
   redFlagsNotice={{
    "heading": "Când să apelezi 112 în loc de programare ambulatorie",
    "items": [
        "În situații de urgență vitală (AVC acut, durere toracică acută, traumatism sever, convulsii prelungite), nu aștepta programarea: sună imediat la 112."
    ]
}}
   faqs={[
    {
        "q": "Unde vă aflați și care este programul de lucru?",
        "a": "Str. Mircea cel Bătrân 13/2, sectorul Ciocana, Chișinău. Luni-Vineri: 09:00-15:00."
    },
    {
        "q": "Cum mă programez și dacă este nevoie de bilet de trimitere?",
        "a": "Sunați la 022 60 50 60 sau +373 79 422 908. Nu este necesar bilet de trimitere."
    },
    {
        "q": "Prețurile de pe site sunt finale?",
        "a": "Tarifele afișate pe site au caracter orientativ și nu constituie ofertă publică fermă; planul exact se confirmă după evaluarea medicului."
    },
    {
        "q": "Cât costă pachetul complet consultație + ecografie + fizioterapie?",
        "a": "De exemplu, consultația primară (500 MDL) + ecografia (250 MDL) + o procedură pe aparat (100 MDL) pot fi programate transparent fără costuri ascunse."
    },
    {
        "q": "Pot reprograma sau anula telefonic?",
        "a": "Da, anunțați recepția la 022 60 50 60 din timp."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/preturi/",
        "label": "Lista completă de prețuri"
    },
    {
        "href": "/contact/",
        "label": "Contact & Hartă"
    },
    {
        "href": "/neurolog-ciocana-chisinau/",
        "label": "Neurolog Ciocana"
    },
    {
        "href": "/fizioterapie-ciocana-chisinau/",
        "label": "Fizioterapie Ciocana"
    }
]}
  />
 );
}
