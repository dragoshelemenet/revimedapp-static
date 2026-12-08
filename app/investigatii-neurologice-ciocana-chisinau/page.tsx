import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/investigatii-neurologice-ciocana-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/investigatii-neurologice-ciocana-chisinau/","ru":"/ru/nevrologicheskaya-diagnostika-chekany-kishinev/","x-default":"/investigatii-neurologice-ciocana-chisinau/"},
  title: "Investigații Neurologice Ciocana, Chișinău",
  description: "Investigații neurologice și diagnostic funcțional în Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): EEG 1600 MDL, Cartografiere 3D 600 MDL, REG 500 MDL, EHO-EG 250 MDL, AMP 1000 MDL."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/investigatii-neurologice-ciocana-chisinau",
  "crumbLabel": "Investigații Neurologice Ciocana",
  "h1": "Investigații Neurologice și Diagnostic Funcțional în Ciocana, Chișinău",
  "lead": "EEG 19 canale, Cartografiere cerebrală 3D, REG Rheotest, EHO-EG, Electrospondilografie computerizată (ESG) și screening neinvaziv AMP 117 indici chiar în sectorul Ciocana, fără drumuri prin tot Chișinăul.",
  "directAnswer": "În centrul medical Revimed PLUS+ din Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2), se efectuează pe loc investigații neurologice și funcționale neinvazive: EEG 19 canale (1600 MDL), Cartografiere cerebrală 3D (600 MDL), Reoencefalografie REG Rheotest (500 MDL), Electrospondilografie ESG (500 MDL), EHO-Encefalografie (250 MDL) și analizator AMP 117 indici (1000 MDL). Programări directe: 022 60 50 60.",
  "introParagraph": "De multe ori pacienții din Ciocana sunt trimiși într-o clinică pentru consult, într-un alt sector pentru EEG și în alt loc pentru diagnostic vascular. La Revimed PLUS+ am reunit diagnosticul funcțional computerizat în același sediu de pe bd. Mircea cel Bătrân 13/2.",
  "symptomsHeading": "Ce investigații funcționale se fac pe loc în Ciocana",
  "symptoms": [
    "EEG 19 canale adulți și copii (1600 MDL): activitatea bioelectrică cerebrală",
    "Cartografiere cerebrală computerizată 3D (600 MDL): analiză topografică funcțională",
    "Reoencefalografie REG Rheotest (500 MDL): fluxul vascular cerebral și tonusul arterial",
    "Electrospondilografie ESG (500 MDL) și Termalgometrie RUNO (500 MDL)",
    "EHO-Encefalografie EHO-EG (250 MDL) și Analizator neinvaziv AMP 117 indici (1000 MDL)"
  ],
  "approachHeading": "Cum decurge o sesiune de diagnostic funcțional",
  "approachParagraphs": [
    "Toate investigațiile enumerate sunt neinvazive, fără iradiere și fără puncții venoase, cu excepția recoltărilor externe care nu se fac aici (pentru analize clasice de sânge există laboratoare partener-vecine în sector).",
    "Rezultatele sunt interpretate de Dr. Igor Revenco și corelate cu examenul clinic neurologic (500 MDL), astfel încât pacientul primește explicații pe loc. Nu este necesar bilet de trimitere.",
    "Notă de siguranță: investigațiile funcționale ambulatorii se programează Luni - Vineri 09:00 - 15:00 și nu înlocuiesc CT/RMN de urgență în spital (apelați 112 pentru simptome acute)."
  ],
  "equipmentHeading": "Aparatură de diagnostic funcțional în Ciocana",
  "equipmentCards": [
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluare neinvazivă a circulației cerebrale."
    },
    {
      "slug": "aparat-amp",
      "image": "/images/equipment/aparat-amp.webp",
      "title": "Analizator AMP (1000 MDL)",
      "desc": "Evaluare expres neinvazivă a 117 parametri clinici."
    },
    {
      "slug": "electrosomn-4t",
      "image": "/images/equipment/electrosomn-4t.webp",
      "title": "Electrosomn-4T",
      "desc": "Terapie neurotropă complementară la indicația medicului."
    }
  ],
  "faqs": [
    {
      "q": "Ce investigații neurologice se fac în Ciocana la Revimed PLUS+?",
      "a": "EEG 19 canale (1600 MDL), Cartografiere 3D (600 MDL), REG Rheotest (500 MDL), ESG (500 MDL), Termalgometrie RUNO (500 MDL), EHO-EG (250 MDL), Ecografie organe interne (250 MDL), ECG (200 MDL) și analizator AMP (1000 MDL)."
    },
    {
      "q": "Se face și RMN sau CT la Revimed PLUS+?",
      "a": "Nu, clinica efectuează diagnostic funcțional neinvaziv (EEG, REG, EHO-EG, ESG, ecografie, ECG). Dacă este necesar RMN sau CT, medicul vă îndrumă și apoi interpretează direct imaginile aduse pe CD."
    },
    {
      "q": "Am nevoie de trimitere pentru EEG sau REG?",
      "a": "Nu. Programarea se face direct telefonic la 022 60 50 60 sau +373 79 422 908."
    },
    {
      "q": "Cum mă pregătesc pentru EEG și REG?",
      "a": "Părul trebuie să fie curat și uscat (fără gel sau fixativ) și este indicat să evitați cafeaua tare cu 3-4 ore înainte."
    },
    {
      "q": "Sunt potrivite aceste investigații și pentru copii?",
      "a": "Da. EEG, EHO-EG, REG și screening-ul AMP sunt nedureroase și bine tolerate de copii."
    },
    {
      "q": "Unde se află clinica în Ciocana?",
      "a": "Str. Mircea cel Bătrân 13/2, MD-2044, acces direct cu troleibuzele 12, 13, 23, 24, 26."
    }
  ],
  "relatedLinks": [
    {
      "href": "/eeg-ciocana-chisinau/",
      "label": "EEG Ciocana (1600 MDL)"
    },
    {
      "href": "/cartografierea-creierului-chisinau/",
      "label": "Cartografiere 3D (600 MDL)"
    },
    {
      "href": "/reoencefalografie-chisinau/",
      "label": "Reoencefalografie REG (500 MDL)"
    },
    {
      "href": "/diagnostic-amp-chisinau/",
      "label": "Diagnostic AMP (1000 MDL)"
    },
    {
      "href": "/eho-encefalografie-chisinau/",
      "label": "EHO-Encefalografie (250 MDL)"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
