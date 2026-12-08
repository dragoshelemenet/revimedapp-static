import LocalConditionLanding, { type LocalLandingProps } from "@/components/LocalConditionLanding";
import { makeMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = makeMetadata({
  lang: "ro",
  path: "/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau",
  localized: false,
  alternatesLanguages: {"ro":"/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau/","ru":"/ru/nevrolog-ili-neyrohirurg-kogo-vybrat-kishinev/","x-default":"/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau/"},
  title: "Neurolog sau Neurochirurg: Ce Aleg, Chișinău",
  description: "Neurolog sau neurochirurg: diferența, când mergi la fiecare și cum alegi în Chișinău. Dureri de spate, amorțeli, hernie de disc. Revimed PLUS+ Ciocana, 022 60 50 60."
});

const props: LocalLandingProps = {
  "lang": "ro",
  "path": "/neurolog-sau-neurochirurg-ce-medic-aleg-chisinau",
  "crumbLabel": "Neurolog sau neurochirurg",
  "h1": "Neurolog sau Neurochirurg: Ce Medic Aleg pentru Durerea de Spate, Amorțeli sau Hernie de Disc?",
  "lead": "Ghid simplu pentru pacienți: ce tratează fiecare specialist, la ce simptome începi cu neurologul, când este util neurochirurgul și cum le poți vedea pe amândouă la aceeași clinică, în Ciocana.",
  "directAnswer": "Neurologul diagnostichează și tratează conservator bolile sistemului nervos (dureri de cap, amețeli, amorțeli, nevralgii, dureri de spate cu iradiere). Neurochirurgul evaluează cazurile în care ar putea fi nevoie de operație (hernie de disc cu compresie, stenoză, tumori, traumatisme). Dacă nu știi cu cine să începi, alege neurologul. La Revimed PLUS+ din Ciocana ambele consultații costă 500 MDL și sunt făcute de același medic, Dr. Igor Revenco.",
  "introParagraph": "Mulți pacienți nu știu dacă să se programeze la neurolog sau la neurochirurg. Regula practică este simplă: începi cu neurologul pentru simptome și diagnostic, iar neurochirurgul intră în discuție când există imagistică cu compresie sau semne care pot cere intervenție.",
  "symptomsHeading": "Cum alegi între neurolog și neurochirurg",
  "symptoms": [
    "Dureri de cap, amețeli, insomnie, amorțeli, nevralgii: începe cu neurologul",
    "Durere de spate sau gât cu iradiere, fără RMN încă: începe cu neurologul",
    "RMN/CT cu hernie de disc sau stenoză și întrebarea dacă se operează: neurochirurg",
    "Slăbiciune care crește într-un picior sau mână: consult rapid, urgent dacă apare brusc",
    "Nu ești sigur: alege neurologul, care te îndrumă mai departe dacă este cazul"
  ],
  "approachHeading": "De ce are sens să le vezi pe amândouă în același loc",
  "approachParagraphs": [
    "În multe cazuri evaluarea neurologică stabilește diagnosticul, iar tratamentul este conservator: medicație, fizioterapie, kinetoterapie. Neurochirurgul intervine ca opinie suplimentară când imagistica sugerează compresie importantă.",
    "La Revimed PLUS+ ambele consultații se fac la același medic, cu istoricul pacientului într-un singur loc, ceea ce scurtează drumul și evită repetarea investigațiilor. Programarea este directă, fără bilet de trimitere.",
    "Semnele care cer urgență (slăbiciune bruscă, pierderea controlului urinar, durere insuportabilă) nu se rezolvă prin programare. Apelați 112."
  ],
  "equipmentHeading": "După consultație: recuperare și investigații pe loc",
  "equipmentCards": [
    {
      "slug": "amplipuls-5",
      "image": "/images/equipment/amplipuls-5.webp",
      "title": "Amplipuls (100 MDL / 30 min)",
      "desc": "Fizioterapie pentru dureri radiculare și spasm."
    },
    {
      "slug": "rheotest",
      "image": "/images/equipment/rheotest.webp",
      "title": "REG Rheotest (500 MDL)",
      "desc": "Evaluare neinvazivă a circulației cerebrale."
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
      "q": "Care este diferența dintre neurolog și neurochirurg?",
      "a": "Neurologul diagnostichează și tratează conservator bolile sistemului nervos. Neurochirurgul evaluează situațiile în care este posibilă intervenția chirurgicală."
    },
    {
      "q": "La cine merg cu o durere de spate care coboară pe picior?",
      "a": "Începeți cu neurologul pentru diagnostic. Dacă aveți deja RMN cu hernie de disc și vreți o opinie despre operație, consultați neurochirurgul."
    },
    {
      "q": "Neurochirurgul înseamnă automat operație?",
      "a": "Nu. Multe consultații neurochirurgicale se încheie cu un plan conservator și fizioterapie. Operația se recomandă doar când există indicație clară."
    },
    {
      "q": "Pot vedea ambii specialiști la aceeași clinică?",
      "a": "Da. La Revimed PLUS+ ambele consultații costă 500 MDL și sunt făcute de Dr. Igor Revenco, neurolog și neurochirurg."
    },
    {
      "q": "Am nevoie de bilet de trimitere?",
      "a": "Nu. Programarea se face direct la 022 60 50 60 sau +373 79 422 908."
    },
    {
      "q": "Ce fac dacă nu sunt sigur la cine să merg?",
      "a": "Programați-vă la neurolog. El vă evaluează și, dacă este cazul, vă spune clar dacă este util și un consult neurochirurgical."
    }
  ],
  "relatedLinks": [
    {
      "href": "/neurolog-chisinau/",
      "label": "Neurolog Chișinău"
    },
    {
      "href": "/neurochirurg-chisinau/",
      "label": "Neurochirurg Chișinău"
    },
    {
      "href": "/centru-medical-ciocana-chisinau/",
      "label": "Centru medical Ciocana"
    },
    {
      "href": "/hernie-de-disc-chisinau/",
      "label": "Hernie de disc"
    },
    {
      "href": "/cat-costa-consultatie-neurolog-chisinau/",
      "label": "Cât costă consultația"
    }
  ]
};

export default function Page() {
  return <LocalConditionLanding {...props} />;
}
