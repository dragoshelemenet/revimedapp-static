import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/evaluare-amp-screening-fara-ac-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/evaluare-amp-screening-fara-ac-ciocana-chisinau/", ru: "/ru/ekspress-diagnostika-amp-chekany-kishinev/", "x-default": "/evaluare-amp-screening-fara-ac-ciocana-chisinau/" },
 title: "Screening AMP 117 Fără Ac Ciocana Chișinău",
 description: "Analizator neinvaziv Biopromin AMP-Tech (117 indici) fără înțepătură în Ciocana, Chișinău: 1000 MDL orientativ. Screening rapid complementar pentru copii și adulți. Tel: 022 60 50 60."
});

export default function EvaluareAmpScreeningFaraAcCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/evaluare-amp-screening-fara-ac-ciocana-chisinau"
   crumbLabel="Screening AMP 117 Ciocana"
   h1="Evaluare Neinvazivă AMP 117 Indici Fără Ac în Ciocana, Chișinău"
   lead="Screening funcțional rapid prin senzori de suprafață pe str. Mircea cel Bătrân 13/2 (1000 MDL orientativ): metodă complementară nedureroasă fără recoltare de sânge."
   directAnswer="La Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2), evaluarea neinvazivă cu analizatorul Biopromin AMP-Tech oferă 117 indici orientativi metabolici, circulatori și funcționali fără înțepătură, la tariful orientativ de 1000 MDL. Metoda este nedureroasă, potrivită pentru adulți și copii ca screening complementar înainte sau alături de consultația Dr. Igor Revenco, și nu substituie analizele biochimice standard de laborator sau investigațiile imagistice atunci când medicul le consideră necesare. Programări: 022 60 50 60."
   introParagraph="Mulți pacienți: inclusiv copii sau persoane cu teamă de ace: caută în Ciocana o metodă orientativă de evaluare rapidă a echilibrului metabolic și vascular fără stres. Senzorii AMP analizează parametrii biofizici în câteva minute."
   symptomsHeading="Ce evaluează orientativ sistemul Biopromin AMP-Tech (117 indici)"
   symptoms={[
    "Indicatori orientativi ai circulației centrale, periferice și microcirculației;",
    "Profil orientativ metabolic, electrolitic, oxigenare tisulară și echilibru hidric;",
    "Parametri funcționali de stres oxidativ, capacitate de adaptare și sistem nervos vegetativ;",
    "Suport informațional rapid pentru orientarea spre consultație neurologică, ecografie (250 MDL) sau analize țintite."
]}
   approachHeading="Transparență clinică: rolul complementar al evaluării AMP"
   approachParagraphs={[
    "Evaluarea AMP este un instrument orientativ de screening neinvaziv: ajută medicul să observe tendințele funcționale ale organismului fără disconfort și să recomande investigații suplimentare exact acolo unde apar devieri.",
    "Nu formulăm promisiuni nerealiste și subliniem transparent că valorile AMP au caracter orientativ și nu substituie hemoleucograma sau analizele biochimice standard de laborator. Tariful orientativ este 1000 MDL."
]}
   customDecisionTable={{
    "heading": "Evaluare neinvazivă AMP vs. analize de sânge: cum se completează",
    "columns": [
        "Criteriu",
        "Analize de sânge în laborator",
        "Screening neinvaziv AMP (Revimed PLUS+)"
    ],
    "rows": [
        [
            "Mod de efectuare",
            "Recoltare venoasă cu ac",
            "Senzori de contact externi, fără înțepătură"
        ],
        [
            "Timp până la rezultat",
            "De la câteva ore la câteva zile",
            "Rezultat orientativ pe loc în cadrul vizitei"
        ],
        [
            "Scop medical",
            "Diagnostic de laborator de referință",
            "Evaluare funcțională orientativă complementară"
        ],
        [
            "Unde se face în Ciocana",
            "Puncte de recoltare",
            "Revimed PLUS+, Mircea cel Bătrân 13/2 (1000 MDL)"
        ]
    ]
}}
   equipmentHeading="Tehnologii complementare pe loc în Ciocana"
   equipmentCards={[
    {
        "slug": "aparat-amp",
        "title": "Biopromin AMP-Tech",
        "image": "/images/equipment/aparat-amp.webp",
        "desc": "Analizator neinvaziv cu 117 indici funcționali și metabolici orientativi (1000 MDL)."
    },
    {
        "slug": "rheotest",
        "title": "RHEOTEST Vascular",
        "image": "/images/equipment/rheotest.webp",
        "desc": "Completare instrumentală pentru circulația cerebrală (500 MDL)."
    },
    {
        "slug": "detox-spa-bio",
        "title": "ION-DETOX Bio",
        "image": "/images/equipment/detox-spa-bio.webp",
        "desc": "Procedură complementară de relaxare și echilibru metabolic (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Cum te pregătești pentru evaluarea AMP",
    "steps": [
        "Evită consumul de cafea, alcool și mese grele cu 2-3 ore înainte de măsurare;",
        "Îndepărtează accesoriile metalice (ceas, brățări) de pe zonele de contact ale senzorilor;",
        "Stai liniștit 10 minute înainte de înregistrare pentru valori stabile."
    ]
}}
   redFlagsNotice={{
    "heading": "Atenție la stările acute: apelează 112",
    "items": [
        "Evaluarea AMP nu este destinată urgențelor medicale (dureri toracice acute, sângerări, pierderi de cunoștință);",
        "Pentru orice urgență medicală sunați imediat la 112."
    ]
}}
   faqs={[
    {
        "q": "Cât costă evaluarea cu analizatorul AMP 117 indici în Ciocana?",
        "a": "Tariful orientativ este 1000 MDL la Centrul Medical Revimed PLUS+, str. Mircea cel Bătrân 13/2."
    },
    {
        "q": "Se înțeapă degetul sau vena în timpul procedurii?",
        "a": "Nu. Procedura este complet neinvazivă și nedureroasă, folosind senzori aplicați pe piele."
    },
    {
        "q": "Poate fi folosit și pentru copii?",
        "a": "Da, tocmai lipsa acelor face procedura confortabilă și pentru copii sau adolescenți."
    },
    {
        "q": "Substituie analiza AMP testele de sânge prescrise de medic?",
        "a": "Nu, este o evaluare funcțională orientativă complementară care ajută la orientarea clinică, fără a substitui investigațiile standard de laborator."
    },
    {
        "q": "Cât durează testarea și când primesc rezultatul?",
        "a": "Măsurarea și raportul complet se obțin pe loc, în aproximativ 20-30 de minute."
    },
    {
        "q": "Pot combina AMP cu ECG sau ecografia în aceeași dimineață?",
        "a": "Da, la programarea prin 022 60 50 60 le puteți face pe toate într-un singur drum."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/diagnostic-amp-chisinau/",
        "label": "Diagnostic AMP Chișinău"
    },
    {
        "href": "/ecografie-ecg-diagnostic-ciocana-chisinau/",
        "label": "Ecografie & ECG Ciocana"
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
