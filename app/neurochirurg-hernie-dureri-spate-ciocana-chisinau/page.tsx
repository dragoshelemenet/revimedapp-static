import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/neurochirurg-hernie-dureri-spate-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/neurochirurg-hernie-dureri-spate-ciocana-chisinau/", ru: "/ru/neyrohirurg-gryzha-boli-spine-chekany-kishinev/", "x-default": "/neurochirurg-hernie-dureri-spate-ciocana-chisinau/" },
 title: "Neurochirurg & Dureri Spate Ciocana Chișinău",
 description: "Consultație neurochirurg în Ciocana, Chișinău (Dr. Igor Revenco, membru EANS): hernie de disc, sciatică, dureri cervicale/lombare, interpretare RMN, ESG și fizioterapie. 022 60 50 60."
});

export default function NeurochirurgHernieDureriSpateCiocanaChisinauPage() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/neurochirurg-hernie-dureri-spate-ciocana-chisinau"
   crumbLabel="Neurochirurg & Hernie Ciocana"
   h1="Neurochirurg, Hernie de Disc și Dureri de Spate în Ciocana, Chișinău"
   lead="Analiză RMN/CT și recuperare conservatoare a coloanei cu Dr. Igor Revenco (membru EANS, 35+ ani experiență) pe str. Mircea cel Bătrân 13/2."
   directAnswer="La Centrul Medical Revimed PLUS+ din Ciocana, Chișinău (str. Mircea cel Bătrân 13/2), consultațiile de neurochirurgie pentru hernie de disc cervicală sau lombară, sciatică și stenoză de canal spinal sunt susținute de Dr. Igor Revenco (membru EANS). Consultația primară costă orientativ 500 MDL (repetată 400 MDL), electrospondilografia computerizată ESG 500 MDL, ședințele de fizioterapie pe aparate (Amplipuls, electroforeză, laser) 100 MDL / 30 min, fizioterapie manuală 180 MDL, iar masajul terapeutic 200 MDL. Programări fără trimitere: 022 60 50 60."
   introParagraph="Majoritatea pacienților cu hernie sau protruzie discală L4-L5, L5-S1 ori C5-C6 doresc în primul rând o opinie clară: este nevoie de operație sau se poate recupera conservator? La Revimed PLUS+ evaluăm clinic și pe imaginea RMN dacă tratamentul nechirurgical este sigur și eficient."
   symptomsHeading="Afecțiuni vertebrale tratate și monitorizate în Ciocana"
   symptoms={[
    "Protruzii și hernii de disc lombare (L4-L5, L5-S1) cu durere radiantă pe picior (sciatică);",
    "Hernie cervicală (C5-C6, C6-C7) cu durere de gât, amețeli sau amorțeli în degete și braț;",
    "Lumbago acut, spondilolistezis, stenoză spinală, sindrom piriform și dureri intercostale;",
    "Recuperare postoperatorie a coloanei vertebrale (220 MDL/ședință) și kinetoterapie (300 MDL)."
]}
   approachHeading="Protocol integrat fără operație când nu există compresie critică"
   approachParagraphs={[
    "Atunci când examenul neurologic și RMN-ul exclud deficitul motor progresiv sau sindromul cozii de cal, asocierea de Electrospondilografie ESG (500 MDL), Amplipuls-5/6 (100 MDL), electroforeză (100 MDL), laser (100 MDL), masaj terapeutic (200 MDL) și băi cu nămol (150 MDL) reduce inflamația și relaxează musculatura paravertebrală.",
    "Când intervenția neurochirurgicală este totuși indicată medical, pacientul primește îndrumare obiectivă bazată pe criteriile EANS, fără amânări riscante. Tarifele afișate au caracter orientativ."
]}
   customDecisionTable={{
    "heading": "Tratament conservator vs. indicație chirurgicală în hernia de disc",
    "columns": [
        "Tablou clinic",
        "Conduită evaluată de neurochirurg",
        "Resurse pe loc în Ciocana"
    ],
    "rows": [
        [
            "Durere radiculară / contractură fără slăbiciune severă",
            "Abordare conservatoare și recuperare ghidată",
            "Amplipuls, electroforeză, laser, kinetoterapie, nămol"
        ],
        [
            "Amorțeli ușoare și protruzii L4-L5 / C5-C6",
            "Evaluare RMN + monitorizare clinică și ESG",
            "ESG (500 MDL) + fizioterapie țintită"
        ],
        [
            "Deficit motor progresiv / cădere a labei piciorului",
            "Consultație neurochirurgicală urgentă",
            "Îndrumare prioritară către chirurgie spinală"
        ],
        [
            "Tulburări sfinicteriene / amorțeală în șa",
            "Urgență chirurgicală: apel 112",
            "Spitalizare de urgență"
        ]
    ]
}}
   equipmentHeading="Aparate de recuperare spinală în Ciocana"
   equipmentCards={[
    {
        "slug": "amplipuls-5",
        "title": "Amplipuls-5 SMT",
        "image": "/images/equipment/amplipuls-5.webp",
        "desc": "Decompresie musculară și analgezie profundă în lombosciatică (100 MDL / 30 min)."
    },
    {
        "slug": "aparat-electroforeza-medicamentoasa",
        "title": "Electroforeză medicamentoasă",
        "image": "/images/equipment/aparat-electroforeza-medicamentoasa.webp",
        "desc": "Administrare locală direcționată a substanțelor antiinflamatoare în zona afectată (100 MDL / 30 min)."
    },
    {
        "slug": "kandadzia-kang-da-jia-lqx-2000a",
        "title": "KDJ & Pat cu pietre de Jad",
        "image": "/images/equipment/kandadzia-kang-da-jia-lqx-2000a.webp",
        "desc": "Încălzire profundă și decontracturare paravertebrală blândă (100 MDL / 30 min)."
    }
]}
   preparationChecklist={{
    "heading": "Ce să aduci la consultația de neurochirurgie",
    "steps": [
        "Discul CD/DVD/stick sau imaginile RMN/CT și concluzia scrisă (este esențial pentru evaluare completă);",
        "Extrasele de spitalizare sau operații anterioare, dacă au existat;",
        "Încălțăminte și haine comode pentru testarea reflexelor și mobilității coloanei."
    ]
}}
   redFlagsNotice={{
    "heading": "Urgențe spinale: apelează 112 imediat",
    "items": [
        "Pierderea bruscă a controlului urinar sau intestinal însoțită de amorțeală perineală (sindrom cauda equina);",
        "Slăbiciune bruscă severă la unul sau ambele picioare ori după un traumatism de coloană: apelează 112."
    ]
}}
   faqs={[
    {
        "q": "Analizează Dr. Igor Revenco imaginile RMN ale coloanei?",
        "a": "Da, în cadrul consultației de 500 MDL (repetată 400 MDL) dr. Igor Revenco examinează direct imaginile RMN/CT corelate cu reflexele clinice."
    },
    {
        "q": "Este posibil tratamentul herniei de disc fără operație?",
        "a": "În absența compresiei neurologice critice, multe protruzii și hernii răspund favorabil la recuperare combinată (electroterapie, fizioterapie, masaj, kinetoterapie)."
    },
    {
        "q": "Cât costă electrospondilografia ESG și procedurile de recuperare pentru spate?",
        "a": "ESG costă orientativ 500 MDL, fizioterapia pe aparate (Amplipuls, electroforeză, laser) 100 MDL / 30 min, masajul terapeutic 200 MDL / 60 min, iar kinetoterapia 300 MDL."
    },
    {
        "q": "Unde în Ciocana are loc consultația neurochirurgicală?",
        "a": "Pe str. Mircea cel Bătrân 13/2, Chișinău, Luni-Vineri 09:00-15:00."
    },
    {
        "q": "Aveți nevoie de bilet de trimitere pentru neurochirurg?",
        "a": "Nu, programarea este directă telefonic la 022 60 50 60."
    },
    {
        "q": "Primiți și pacienți după operație de hernie pentru reabilitare?",
        "a": "Da, ședința de reabilitare post-operatorie 60 min are tariful orientativ de 220 MDL."
    }
]}
   relatedLinks={[
    {
        "href": "/centru-medical-ciocana-chisinau/",
        "label": "Centru Medical Ciocana"
    },
    {
        "href": "/neurochirurg-chisinau/",
        "label": "Neurochirurg Chișinău"
    },
    {
        "href": "/hernie-de-disc-chisinau/",
        "label": "Hernie de disc Chișinău"
    },
    {
        "href": "/fizioterapie-ciocana-chisinau/",
        "label": "Fizioterapie Ciocana"
    },
    {
        "href": "/electrospondilografie-chisinau/",
        "label": "Electrospondilografie ESG"
    },
    {
        "href": "/recuperare-postoperatorie-coloana-chisinau/",
        "label": "Recuperare postoperatorie"
    }
]}
  />
 );
}
