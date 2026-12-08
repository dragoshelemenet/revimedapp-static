import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/cand-merg-la-neurolog-simptome-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/cand-merg-la-neurolog-simptome-chisinau/","ru":"/ru/kogda-idti-k-nevrologu-simptomy-kishinev/","x-default":"/cand-merg-la-neurolog-simptome-chisinau/"},
  title: "Când Merg la Neurolog Chișinău: 12 Simptome",
  description: "Când merg la neurolog: amețeli, dureri de cap, amorțeli, insomnie, tremor, dureri de spate. Simptome care cer consult și semne de urgență. Chișinău, Ciocana."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/cand-merg-la-neurolog-simptome-chisinau",
  "crumbLabel": "Când merg la neurolog",
  "h1": "Când Merg la Neurolog: 12 Simptome Care Merită un Consult",
  "lead": "Lista practică a simptomelor pentru care are sens să te programezi la neurolog, separat de semnele care cer urgență (112), cu explicații scurte și pașii următori, în Ciocana, Chișinău.",
  "directAnswer": "Mergi la neurolog dacă ai dureri de cap repetate, amețeli, amorțeli sau furnicături, slăbiciune într-un membru, dureri de spate sau gât cu iradiere, insomnie persistentă, tremor, tulburări de memorie, leșinuri sau tic-uri. Slăbiciune bruscă pe o parte, tulburări de vorbire, durere de cap violentă ori pierderea cunoștinței sunt urgențe: apelați 112. Consultația la Revimed PLUS+ Ciocana costă 500 MDL.",
  "introParagraph": "Multe simptome neurologice sunt amânate luni întregi pentru că par banale. O programare timpurie ajută la diferențierea unei probleme funcționale de una care cere investigații, iar în multe cazuri tratamentul conservator are cele mai bune rezultate când începe devreme.",
  "symptomsHeading": "12 simptome pentru care are sens consultul",
  "symptoms": [
    "Dureri de cap repetate sau care s-au schimbat ca fel ori intensitate",
    "Amețeli, senzație de rotire sau de instabilitate la mers",
    "Amorțeli, furnicături sau arsuri în mâini ori picioare",
    "Slăbiciune sau oboseală musculară într-un membru",
    "Durere de spate sau de gât care iradiază pe braț ori pe picior",
    "Insomnie sau somn neodihnitor, mai mult de câteva săptămâni",
    "Tremor al mâinilor sau al capului",
    "Tulburări de memorie sau de concentrare",
    "Zgomote în urechi sau senzație de cap greu",
    "Leșinuri sau episoade de absență",
    "Ticuri, mișcări involuntare sau crampe repetate",
    "Dureri faciale sau pareză a feței (după evaluare de urgență)"
  ],
  "approachHeading": "Ce se întâmplă la consult și ce nu trebuie amânat",
  "approachParagraphs": [
    "La prima vizită medicul ascultă istoricul, examinează reflexele, forța, sensibilitatea, echilibrul și coordonarea, apoi decide dacă este nevoie de investigații (EEG, REG, EHO-EG sau imagistică) sau doar de tratament și recomandări de stil de viață.",
    "Nu amânați dacă simptomul este nou, progresiv sau însoțit de febră, vărsături ori vedere dublă. Aceste combinații cer evaluare rapidă.",
    "Urgențe care nu se rezolvă prin programare: slăbiciune bruscă pe o parte a corpului, deviația gurii, tulburări de vorbire, cea mai violentă durere de cap din viață, convulsii, pierderea cunoștinței. Apelați 112."
  ],
  "equipmentHeading": "Investigații disponibile pe loc dacă medicul le recomandă",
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
      "q": "Când trebuie să merg la neurolog?",
      "a": "Când ai dureri de cap repetate, amețeli, amorțeli, slăbiciune, dureri de spate cu iradiere, insomnie persistentă, tremor, tulburări de memorie sau leșinuri."
    },
    {
      "q": "Care simptome sunt urgențe?",
      "a": "Slăbiciune bruscă pe o parte, tulburări de vorbire, deviația gurii, durere de cap violentă, convulsii active sau pierderea cunoștinței. Apelați 112."
    },
    {
      "q": "Amețelile cer neurolog?",
      "a": "Amețelile repetate sau însoțite de instabilitate, amorțeli ori dureri de cap merită evaluare neurologică pentru a stabili cauza."
    },
    {
      "q": "Furnicăturile în mâini sunt grave?",
      "a": "Adesea au cauze tratabile (tunel carpian, cervicalgie, neuropatie). O evaluare neurologică stabilește sursa și tratamentul potrivit."
    },
    {
      "q": "Cât costă consultația?",
      "a": "500 MDL consultația primară și 400 MDL cea repetată, la Revimed PLUS+, Ciocana, Chișinău."
    },
    {
      "q": "Am nevoie de bilet de trimitere?",
      "a": "Nu. Programarea este directă, la 022 60 50 60 sau +373 79 422 908."
    }
  ],
  "relatedLinks": [
    {
      "href": "/neurolog-chisinau/",
      "label": "Neurolog Chișinău"
    },
    {
      "href": "/ameteli-vertij-chisinau/",
      "label": "Amețeli și vertij"
    },
    {
      "href": "/amorteli-picioare-polineuropatie-chisinau/",
      "label": "Amorțeli la picioare"
    },
    {
      "href": "/tratament-migrene-chisinau/",
      "label": "Tratament migrene"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
