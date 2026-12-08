import LocalConditionLanding from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/neurolog-ciocana-chisinau",
 localized: false,
 alternatesLanguages: { ro: "/neurolog-ciocana-chisinau/", ru: "/ru/nevrolog-chekany-kishinev/", "x-default": "/neurolog-ciocana-chisinau/" },
 title: "Neurolog Ciocana, Chișinău: Consult 500 MDL",
 description:
  "Medic neurolog, neurochirurg și neuropediatru în sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): Dr. Igor Revenco, 35+ ani experiență, consultație 500 MDL, fără bilet de trimitere. 022 60 50 60."
});

export default function Page() {
 return (
  <LocalConditionLanding
   lang="ro"
   path="/neurolog-ciocana-chisinau"
   crumbLabel="Neurolog Ciocana Chișinău"
   h1="Neurolog, Neurochirurg și Fizioterapie în Sectorul Ciocana, Chișinău"
   lead="Centrul Medical Revimed PLUS+ pe Str. Mircea cel Bătrân 13/2 (Ciocana, MD-2044): consultații neurologice pentru adulți și copii fără bilet de trimitere, interpretare RMN/CT, diagnostic funcțional și 25 de aparate de recuperare în aceeași clădire."
   directAnswer="La Centrul Medical Revimed PLUS+ din sectorul Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2, MD-2044), consultațiile neurologice pentru adulți și copii și evaluările neurochirurgicale sunt realizate de Dr. Igor Revenco (categorie superioară, doctor în neurochirurgie USMF, membru EANS, 35+ ani experiență). Consultația primară costă 500 MDL (repetată 400 MDL), fără bilet de trimitere, iar în aceeași clădire sunt disponibile EEG 19 canale (1600 MDL), REG Rheotest (500 MDL), EHO-EG (250 MDL), analizator AMP (1000 MDL) și 25 aparate de fizioterapie (100 MDL / 30 min). Programări: 022 60 50 60."
   introParagraph="Locuiești în Ciocana, Rîșcani, Poșta Veche sau în suburbiile apropiate (Bubuieci, Colonița, Tohatin, Vadul lui Vodă) și cauți un neurolog fără săptămâni de așteptare la policlinică sau drumuri prin tot Chișinăul? Revimed PLUS+ oferă evaluarea neurologică, investigațiile funcționale și fizioterapia pe același bulevard Mircea cel Bătrân 13/2."
   symptomsHeading="Ce rezolvi într-un singur loc la cabinetul de neurologie din Ciocana"
   symptoms={[
    "Consultații neurologice pentru adulți: dureri de cap, migrene, amețeli, amorțeli, insomnie, nevralgii, dureri de spate și sciatică;",
    "Consultații de neurochirurgie cu analiza directă a imaginilor RMN/CT (hernie de disc, stenoză, a doua opinie);",
    "Neuropediatrie (neurolog pentru copii): vorbire, somn agitat, ticuri, cefalee școlară, atenție, convulsii febrile;",
    "Diagnostic funcțional neinvaziv pe loc: EEG 19 canale (1600 MDL), Cartografiere 3D (600 MDL), REG Rheotest (500 MDL), EHO-EG (250 MDL), AMP (1000 MDL);",
    "Fizioterapie cu 25 de aparate (100 MDL / 30 min), masaj terapeutic (200 MDL / 60 min) și kinetoterapie (250 MDL) sub supraveghere medicală."
   ]}
   approachHeading="Acces rapid din Ciocana și tot Chișinăul (Str. Mircea cel Bătrân 13/2)"
   approachParagraphs={[
    "Clinica este situată pe Str. Mircea cel Bătrân 13/2 (atenție la numărul exact: 13/2, MD-2044), cu acces direct prin troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191. Program de lucru: Luni - Vineri, 09:00 - 15:00.",
    "Spre deosebire de centrele unde neurologul este într-o locație, EEG în alt sector și fizioterapia într-o sală separată, la Revimed PLUS+ medicul stabilește diagnosticul și urmărește personal recuperarea conservatoare. Pentru urgențe medicale majore (paralizie bruscă, pierderea conștienței) apelați 112."
   ]}
   equipmentHeading="Echipamente disponibile pe loc în Ciocana"
   equipmentCards={[
    { slug: "aparat-amp", title: "Analizator AMP (1000 MDL)", image: "/images/equipment/aparat-amp.webp", desc: "Evaluare expres neinvazivă a 117 indici clinici și metabolici, fără înțepături." },
    { slug: "electrosomn-3", title: "Electrosomn-3 (100 MDL / 30 min)", image: "/images/equipment/electrosomn-3.webp", desc: "Neurostimulare blândă pentru insomnie, stres, migrene și reglare neurovegetativă." },
    { slug: "amplipuls-5", title: "Amplipuls-5 (100 MDL / 30 min)", image: "/images/equipment/amplipuls-5.webp", desc: "Fizioterapie SMT pentru dureri de spate, sciatică, articulații și spasm muscular." }
   ]}
   customDecisionTable={{
    heading: "Ghid rapid pentru pacienții din Ciocana: ce alegi și cât costă",
    columns: ["Nevoia pacientului", "Soluția pe loc la Revimed PLUS+ (Mircea cel Bătrân 13/2)", "Tarif orientativ (MDL)"],
    rows: [
     [
      "Consult neurolog adulți / copii sau a doua opinie RMN neurochirurg",
      "Programare directă fără bilet de trimitere la Dr. Igor Revenco (35+ ani experiență, EANS)",
      "500 MDL primară / 400 MDL repetată"
     ],
     [
      "Investigații funcționale fără drum în alt sector",
      "EEG 19 canale, Cartografiere 3D, REG Rheotest, ESG coloană, EHO-EG, AMP 117 indici",
      "250 - 1600 MDL (conform indicației)"
     ],
     [
      "Fizioterapie, masaj și kinetoterapie sub control medical",
      "25 aparate (Electrosomn, Amplipuls, electroforeză, laser, magnet), masaj, kinetoterapie",
      "100 MDL / 30 min (curs 5 ședințe 500 MDL), masaj 200 MDL, kineto 250 MDL"
     ],
     [
      "Urgență acută (paralizie bruscă, vorbire neclară, convulsii)",
      "Clinica activează în ambulatoriu cu programare, fără cameră de gardă",
      "Apelați imediat 112"
     ]
    ]
   }}
   faqs={[
    { q: "Care este adresa exactă a clinicii din Ciocana?", a: "Str. Mircea cel Bătrân 13/2, MD-2044, sectorul Ciocana, Chișinău. Harta interactivă este disponibilă pe pagina Contact." },
    { q: "Cât costă consultația la neurolog în Ciocana la Revimed PLUS+?", a: "Consultația primară la neurolog, neurochirurg sau neuropediatru costă 500 MDL, iar controlul repetat 400 MDL, tarife mai accesibile decât media multor centre private (600 - 800 MDL)." },
    { q: "Am nevoie de bilet de trimitere de la medicul de familie sau policlinică?", a: "Nu. Spre deosebire de policlinicile publice unde este necesar bilet de trimitere, la Revimed PLUS+ vă programați direct la recepție." },
    { q: "Cum mă programez telefonic și care este programul?", a: "Sunați la 022 60 50 60 sau +373 79 422 908, Luni - Vineri, 09:00 - 15:00." },
    { q: "Cum ajung cu transportul public în Ciocana?", a: "Pe bd. Mircea cel Bătrân circulă troleibuzele 12, 13, 23, 24, 26, autobuzele 5 și 23 și microbuzele 113 și 191. Este acces rapid și din Rîșcani, Poșta Veche, Bubuieci, Colonița și Tohatin." },
    { q: "Consultați și copii în Ciocana?", a: "Da. Dr. Igor Revenco are peste 35 de ani de experiență clinică inclusiv în neurologie și neurochirurgie pediatrică, iar EEG pentru copii se face pe loc." },
    { q: "Se fac fizioterapie și EEG în aceeași clădire?", a: "Da. Pe Str. Mircea cel Bătrân 13/2 funcționează cabinetul de consult, diagnosticul funcțional (EEG 1600 MDL, REG 500 MDL, EHO-EG 250 MDL) și baza cu 25 de aparate de fizioterapie (100 MDL / 30 min)." }
   ]}
   relatedLinks={[
    { href: "/centru-medical-ciocana-chisinau/", label: "Centru Medical Ciocana" },
    { href: "/fizioterapie-ciocana-chisinau/", label: "Fizioterapie Ciocana" },
    { href: "/neurochirurg-ciocana-chisinau/", label: "Neurochirurg Ciocana" },
    { href: "/neuropediatru-ciocana-chisinau/", label: "Neuropediatru Ciocana" },
    { href: "/eeg-ciocana-chisinau/", label: "EEG Ciocana" },
    { href: "/cat-costa-consultatie-neurolog-chisinau/", label: "Cât costă consultația" },
    { href: "/programare-neurolog-fara-bilet-trimitere-chisinau/", label: "Programare fără trimitere" },
    { href: "/neurolog-chisinau/", label: "Neurolog Chișinău" }
   ]}
  />
 );
}
