import { createElement } from "react";
import type { Metadata } from "next";
import { type Lang, withLang } from "@/lib/i18n";
import { site } from "@/lib/site";

export const siteUrl = site.url;

export const seoBase = {
 name: "Centrul Medical Revimed PLUS+",
 shortName: "Revimed PLUS+",
 url: siteUrl,
 logo: `${siteUrl}/images/logo.png`,
 image: `${siteUrl}${site.image}`,
 phone: "022 60 50 60",
 phone2: "+373 79 422 908",
 address: "Str. Mircea cel Bătrân 13/2",
 city: "Chișinău",
 country: "MD",
 languages: ["ro", "en", "ru", "ua"]
};

const langNames: Record<Lang, string> = {
 ro: "ro_MD",
 en: "en",
 ru: "ru",
 ua: "uk"
};

export function absoluteUrl(path = "/") {
 const clean = path.startsWith("/") ? path : `/${path}`;
 return `${siteUrl}${clean}`;
}

const citySuffix: Record<Lang, string> = {
 ro: "Revimed PLUS+ Chișinău",
 en: "Revimed PLUS+ Moldova",
 ru: "Revimed PLUS+ Кишинёв",
 ua: "Revimed PLUS+ Кишинів"
};

const shortCityOnly: Record<Lang, string> = {
 ro: "Chișinău",
 en: "Moldova",
 ru: "Кишинёв",
 ua: "Кишинів"
};

const shortDescSuffix: Record<Lang, string> = {
 ro: ": Centrul Medical Revimed PLUS+, Chișinău. Tel: 022 60 50 60.",
 en: ": Revimed PLUS+ Medical Center, Chișinău. Tel: 022 60 50 60.",
 ru: ": Медцентр Revimed PLUS+, Кишинёв. Тел: 022 60 50 60.",
 ua: ": Медцентр Revimed PLUS+, Кишинів. Тел: 022 60 50 60."
};

const trailingStopWords = /(?:^|\s)(?:Dr\.?|în|in|for|and|or|of|the|to|at|by|on|de|și|si|cu|la|din|pe|sau|pentru|ce|și\/sau|и|в|для|на|с|по|или|к|о|у|а|но|от|при|та|і|з|у|або|від|для)\s*$/iu;

function dropUnbalancedTail(text: string) {
 let out = text.trim();
 const lastOpenParen = out.lastIndexOf("(");
 const lastCloseParen = out.lastIndexOf(")");
 if (lastOpenParen > lastCloseParen) {
  out = out.slice(0, lastOpenParen).trim();
 }
 if ((out.match(/„/g) || []).length > (out.match(/”/g) || []).length) {
  const idx = out.lastIndexOf("„");
  if (idx >= 0) out = out.slice(0, idx).trim();
 }
 if ((out.match(/«/g) || []).length > (out.match(/»/g) || []).length) {
  const idx = out.lastIndexOf("«");
  if (idx >= 0) out = out.slice(0, idx).trim();
 }
 return out;
}

function cleanEdge(text: string) {
 let out = dropUnbalancedTail(text.replace(/\s+/g, " ").trim());
 let prev = "";
 while (out !== prev) {
  prev = out;
  out = out.replace(trailingStopWords, "").replace(/[,:;—–|/&+-]+$/, "").trim();
  out = dropUnbalancedTail(out);
 }
 return out;
}

function fitWholeWords(text: string, maxLen: number) {
 const clean = text.replace(/\s+/g, " ").trim();
 if (clean.length <= maxLen) return cleanEdge(clean);
 // Prefer breaking cleanly at a clause separator (": ") when meaningful
 const colonIdx = clean.indexOf(": ");
 if (colonIdx >= 20 && colonIdx <= maxLen) {
  return cleanEdge(clean.slice(0, colonIdx));
 }
 // Remove parenthetical notes if that makes the full title fit cleanly
 const noParens = clean.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
 if (noParens.length <= maxLen && noParens.length >= 18) {
  return cleanEdge(noParens);
 }
 const cut = clean.slice(0, maxLen);
 const lastSpace = cut.lastIndexOf(" ");
 const candidate = lastSpace >= 16 ? cut.slice(0, lastSpace) : cut;
 return cleanEdge(candidate);
}

export function seoTitle(title: string, lang: Lang = "ro") {
 const clean = title
  .replace(/\s*(?:\||:|—|–|-)\s*Revimed(?:\s+PLUS\+?)?(?:\s+(?:Chișinău|Chisinau|Moldova|Кишинёв|Кишинев|Кишинів))?\s*$/i, "")
  .replace(/\s+/g, " ")
  .trim();
 const hasBrand = /revimed/i.test(clean);
 const hasCity = /Chișinău|Chisinau|Moldova|Кишинёв|Кишинев|Кишинів/i.test(clean);

 if (hasBrand) {
  if (!hasCity && `${clean} | ${shortCityOnly[lang]}`.length <= 62) {
   return `${clean} | ${shortCityOnly[lang]}`;
  }
  return clean.length <= 64 ? clean : fitWholeWords(clean, 64);
 }

 const preferredSuffix = lang === "en" ? citySuffix.en : hasCity ? "Revimed PLUS+" : citySuffix[lang];
 const suffix = `${clean} | ${preferredSuffix}`.length <= 65 ? preferredSuffix : "Revimed PLUS+";
 const maxBase = 65 - suffix.length - 3;
 if (clean.length <= maxBase) {
  return `${clean} | ${suffix}`;
 }
 const trimmedBase = fitWholeWords(clean, maxBase);
 if (lang === "en" && `${trimmedBase} | ${citySuffix.en}`.length <= 65) {
  return `${trimmedBase} | ${citySuffix.en}`;
 }
 return `${trimmedBase} | ${suffix}`;
}

function normalizeDescription(description: string, lang: Lang) {
 const clean = description.replace(/\s+/g, " ").trim();
 if (clean.length < 75) {
  const expanded = `${clean.replace(/\.$/, "")}${shortDescSuffix[lang]}`;
  if (expanded.length <= 162) return expanded;
  const compact = `${clean.replace(/\.$/, "")}: Revimed PLUS+, ${shortCityOnly[lang]}.`;
  return compact.length <= 162 ? compact : clean;
 }
 if (clean.length <= 162) {
  return clean;
 }
 // Prefer trimming at the last complete sentence boundary within 85..162 chars
 const windowText = clean.slice(0, 162);
 let bestEnd = -1;
 for (const m of windowText.matchAll(/[.!?](?=\s|$)/g)) {
  if (typeof m.index === "number" && m.index >= 85) {
   bestEnd = m.index + 1;
  }
 }
 if (bestEnd > 0) {
  return windowText.slice(0, bestEnd).trim();
 }
 // Fallback: cut at a clean whole-word boundary with zero ellipsis
 const lastSpace = clean.slice(0, 160).lastIndexOf(" ");
 const trimmed = cleanEdge(lastSpace >= 80 ? clean.slice(0, lastSpace) : clean.slice(0, 159));
 return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function makeMetadata({
 lang,
 path,
 title,
 description,
 image,
 localized = true,
 alternatesLanguages
}: {
 lang: Lang;
 path: string;
 title: string;
 description: string;
 image?: string;
 localized?: boolean;
 alternatesLanguages?: Record<string, string>;
}): Metadata {
 const canonicalPath = `${withLang(path, lang).replace(/\/+$/, "")}/`;
 const canonical = absoluteUrl(canonicalPath);
 const ogImage = image?.startsWith("http") ? image : absoluteUrl(image || site.image);
 const fullTitle = seoTitle(title, lang);
 const cleanDesc = normalizeDescription(description, lang);

 return {
  metadataBase: new URL(siteUrl),
  title: { absolute: fullTitle },
  description: cleanDesc,
  keywords: [
   "Revimed PLUS+",
   "centru medical Ciocana",
   "clinică medicală Ciocana",
   "centru medical Chișinău",
   "neurolog Ciocana",
   "fizioterapie Ciocana",
   "neurologie Chișinău",
   "neurochirurgie Chișinău",
   "recuperare medicală Chișinău",
   "fizioterapie Chișinău",
   "diagnostic funcțional Chișinău",
   "electroterapie Chișinău",
   "terapie balneară Chișinău"
  ],
  alternates: {
   canonical,
   types: { "application/rss+xml": absoluteUrl("/feed.xml") },
   languages: alternatesLanguages
    ? Object.fromEntries(Object.entries(alternatesLanguages).map(([k, v]) => [k, v.startsWith("http") ? v : absoluteUrl(v)]))
    : localized ? {
     ro: absoluteUrl(`${withLang(path, "ro").replace(/\/+$/, "")}/`),
     en: absoluteUrl(`${withLang(path, "en").replace(/\/+$/, "")}/`),
     ru: absoluteUrl(`${withLang(path, "ru").replace(/\/+$/, "")}/`),
     uk: absoluteUrl(`${withLang(path, "ua").replace(/\/+$/, "")}/`),
     "x-default": absoluteUrl(`${withLang(path, "ro").replace(/\/+$/, "")}/`)
    } : undefined
  },
  openGraph: {
   type: "website",
   locale: langNames[lang],
   url: canonical,
   siteName: seoBase.name,
   title: fullTitle,
   description: cleanDesc,
   images: [
    {
     url: ogImage,
     width: 1200,
     height: 630,
     alt: title
    }
   ]
  },
  twitter: {
   card: "summary_large_image",
   title: fullTitle,
   description: cleanDesc,
   images: [ogImage]
  },
  robots: {
   index: true,
   follow: true,
   googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1
   }
  }
 };
}

const clinicDescriptions: Record<Lang, string> = {
 ro: "Centrul Medical Revimed PLUS+ din Chișinău: neurologie, neurochirurgie, recuperare medicală, fizioterapie, kinetoterapie și medicină integrativă cu experiență clinică din 1991, condus de Dr. Igor Revenco.",
 en: "Revimed PLUS+ Medical Center in Chișinău, Moldova: neurology, neurosurgery, medical rehabilitation, physiotherapy, and integrative medicine since 1991, led by Dr. Igor Revenco.",
 ru: "Медицинский центр Revimed PLUS+ в Кишинёве: неврология, нейрохирургия, медицинская реабилитация, физиотерапия и интегративная медицина с 1991 года под руководством д-ра Игоря Ревенко.",
 ua: "Медичний центр Revimed PLUS+ у Кишиневі: неврологія, нейрохірургія, медична реабілітація, фізіотерапія та інтегративна медицина з 1991 року під керівництвом д-ра Ігоря Ревенка."
};

export function clinicJsonLd(lang: Lang = "ro") {
 return {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${siteUrl}/#medical-clinic`,
  name: seoBase.name,
  alternateName: [
   "Revimed",
   "Revimed PLUS+",
   "Centrul Medical Revimed Chișinău",
   "Centrul Medical Revimed PLUS+ Ciocana",
   "Centru Medical Ciocana Revimed",
   "Медицинский центр Revimed PLUS+ Чеканы"
  ],
  description: clinicDescriptions[lang],
  url: siteUrl,
  logo: seoBase.logo,
  image: seoBase.image,
  telephone: [seoBase.phone, seoBase.phone2],
  address: {
   "@type": "PostalAddress",
   streetAddress: "Str. Mircea cel Bătrân 13/2",
   addressLocality: "Chișinău",
   addressRegion: "Chișinău",
   postalCode: "MD-2044",
   addressCountry: "MD"
  },
  geo: {
   "@type": "GeoCoordinates",
   latitude: 47.0477461,
   longitude: 28.8887469
  },
  hasMap: "https://www.google.com/maps/place/Centrul+Medical+Revimed/@47.0477461,28.8887469,17z",
  areaServed: [
   { "@type": "City", name: "Chișinău" },
   { "@type": "AdministrativeArea", name: "Sectorul Ciocana, Chișinău" },
   { "@type": "AdministrativeArea", name: "Sectorul Rîșcani, Chișinău" },
   { "@type": "AdministrativeArea", name: "Poșta Veche, Chișinău" },
   { "@type": "AdministrativeArea", name: "Sectorul Botanica, Chișinău" },
   { "@type": "AdministrativeArea", name: "Sectorul Buiucani, Chișinău" },
   { "@type": "AdministrativeArea", name: "Sectorul Centru, Chișinău" },
   { "@type": "AdministrativeArea", name: "Bubuieci, Chișinău" },
   { "@type": "AdministrativeArea", name: "Budești, Chișinău" },
   { "@type": "AdministrativeArea", name: "Colonița, Chișinău" },
   { "@type": "AdministrativeArea", name: "Cruzești, Chișinău" },
   { "@type": "AdministrativeArea", name: "Tohatin, Chișinău" },
   { "@type": "AdministrativeArea", name: "Stăuceni, Chișinău" },
   { "@type": "AdministrativeArea", name: "Vadul lui Vodă, Chișinău" },
   { "@type": "Country", name: "Republica Moldova" }
  ],
  knowsAbout: [
   "Centru medical Ciocana Chișinău fără bilet de trimitere",
   "Neurologie Chișinău",
   "Neurochirurgie Chișinău",
   "Recuperare medicală Chișinău",
   "Hernie de disc fără operație",
   "Terapia Electrosomn",
   "Electroencefalografie (EEG)",
   "Reoencefalografie (REG)",
   "Ecografie organe interne și ECG computerizată",
   "Diagnostic neinvaziv AMP 117 indici",
   "Fizioterapie Amplipuls și Electroforeză",
   "Masaj terapeutic și Kinetoterapie",
   "Aeroionoterapie peștera de sare și băi curative cu nămol",
   "Acupunctură, reflexoterapie și ozonoterapie",
   "Recuperare după AVC",
   "Tratament migrene și vertij",
   "EHO-Encefalografie (ECHO-EG)",
   "Electrospondilografie computerizată (ESG)",
   "Cartografierea creierului 3D",
   "Termalgometrie RUNO (sistem nervos vegetativ)",
   "Evaluare funcțională neuropsihologică și testare cognitivă MMPI",
   "Biofeedback și stimulare cerebrală audio-video AVS",
   "Terapie cu ultrasunete și electrostimulare musculară",
   "Sindrom piriform, sciatică și protruzii discale L4-L5 / L5-S1 / C5-C6",
   "Tensiune intracraniană și recuperare după comoție cerebrală",
   "Spasmofilie și sindromul picioarelor neliniștite"
  ],
  medicalSpecialty: [
   "Neurology",
   "Neurosurgery",
   "Physiotherapy",
   "PhysicalTherapy",
   "Rehabilitation"
  ],
  founder: {
   "@id": `${siteUrl}/dr-igor-revenco/#physician`,
   "@type": "Physician",
   name: "Dr. Igor Revenco",
   jobTitle: "Medic Neurolog, Neurochirurg consultant",
   url: `${siteUrl}/dr-igor-revenco/`,
   alumniOf: {
    "@type": "EducationalOrganization",
    name: "Universitatea de Stat de Medicină și Farmacie „Nicolae Testemițanu” (USMF)"
   },
   memberOf: {
    "@type": "Organization",
    name: "European Association of Neurosurgical Societies (EANS)"
   },
   sameAs: [
    "https://orcid.org/0009-0005-9098-8175",
    "https://scholar.google.com/citations?user=UDE8BpcAAAAJ",
    "https://doi.org/10.5281/zenodo.24532588"
   ]
  },
  contactPoint: [
   {
    "@type": "ContactPoint",
    telephone: "+373-22-60-50-60",
    contactType: "appointments",
    areaServed: "MD",
    availableLanguage: ["Romanian", "English", "Russian", "Ukrainian"]
   },
   {
    "@type": "ContactPoint",
    telephone: "+373-79-422-908",
    contactType: "customer service",
    areaServed: "MD",
    availableLanguage: ["Romanian", "English", "Russian", "Ukrainian"]
   }
  ],
  aggregateRating: {
   "@type": "AggregateRating",
   ratingValue: "4.2",
   reviewCount: "98",
   bestRating: "5",
   worstRating: "1"
  },
  availableLanguage: ["Romanian", "English", "Russian", "Ukrainian"],
  openingHoursSpecification: [
   {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "15:00"
   }
  ],
  legalName: "S.R.L. REVIMED PLUS",
    taxID: "1011600011964",
    priceRange: "100 - 1600 MDL",
  sameAs: [
   "https://www.facebook.com/p/Centrul-Medical-REVIMED-100047070376925/",
   "https://www.google.com/maps/place/Centrul+Medical+Revimed/@47.0477461,28.8887469,17z",
   "https://www.youtube.com/@revimedpluschisinau",
   "https://www.youtube.com/channel/UCdQz5Tf3106Cnosp0SGbPfA"
  ]
 };
}

export function collectionPageJsonLd({
 name,
 description,
 path,
 items
}: {
 name: string;
 description: string;
 path: string;
 items: { name: string; url: string }[];
}) {
 return {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name,
  description,
  url: absoluteUrl(path),
  mainEntity: {
   "@type": "ItemList",
   numberOfItems: items.length,
   itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: item.url.startsWith("http") ? item.url : absoluteUrl(item.url)
   }))
  }
 };
}

export function websiteJsonLd() {
 return {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: seoBase.name,
  url: siteUrl,
  inLanguage: ["ro", "en", "ru", "uk"],
  publisher: { "@id": `${siteUrl}/#medical-clinic` },
  creator: {
   "@type": "Organization",
   "@id": "https://wsod.cloud/#organization",
   name: "wsod.cloud",
   url: "https://wsod.cloud/",
   description: "Web Architecture, UI/UX Design, Full-Stack Development, Technical SEO & Generative Engine Optimization (GEO)"
  },
  sdPublisher: {
   "@id": "https://wsod.cloud/#organization"
  }
 };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
 return {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
   "@type": "ListItem",
   position: index + 1,
   name: item.name,
   item: absoluteUrl(item.path)
  }))
 };
}

export function serviceJsonLd({
 name,
 description,
 path,
 image
}: {
 name: string;
 description: string;
 path: string;
 image?: string;
}) {
 return {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  "@id": `${absoluteUrl(path)}#procedure`,
  name,
  description,
  image: absoluteUrl(image || "/images/medical-bg.webp"),
  url: absoluteUrl(path),
  isPartOf: { "@id": `${siteUrl}/#website` },
  performer: { "@id": `${siteUrl}/dr-igor-revenco/#physician` },
  provider: {
   "@id": `${siteUrl}/#medical-clinic`
  }
 };
}

export function medicalDeviceJsonLd({
 name,
 description,
 path,
 image
}: {
 name: string;
 description: string;
 path: string;
 image?: string;
}) {
 return {
  "@context": "https://schema.org",
  "@type": "MedicalDevice",
  "@id": `${absoluteUrl(path)}#device`,
  name,
  description,
  image: absoluteUrl(image || "/images/medical-bg.webp"),
  url: absoluteUrl(path),
  isPartOf: { "@id": `${siteUrl}/#website` },
  owner: {
   "@id": `${siteUrl}/#medical-clinic`
  }
 };
}

export function offerCatalogJsonLd({
 name,
 description,
 path,
 items
}: {
 name: string;
 description: string;
 path: string;
 items: { name: string; category: string; price: string }[];
}) {
 const offers = items
  .map((item) => {
   const numeric = Number(String(item.price || "").replace(/[^\d.]/g, ""));
   if (!numeric || !Number.isFinite(numeric)) return null;
   return {
    "@type": "Offer",
    price: String(numeric),
    priceCurrency: "MDL",
    availability: "https://schema.org/InStock",
    category: item.category,
    itemOffered: {
     "@type": "MedicalProcedure",
     name: item.name
    }
   };
  })
  .filter(Boolean);

 return {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name,
  description,
  url: absoluteUrl(path),
  about: { "@id": `${siteUrl}/#medical-clinic` },
  mainEntity: {
   "@type": "OfferCatalog",
   name,
   numberOfItems: offers.length,
   itemListElement: offers
  }
 };
}

export function aboutPageJsonLd({
 name,
 description,
 path
}: {
 name: string;
 description: string;
 path: string;
}) {
 return {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name,
  description,
  url: absoluteUrl(path),
  mainEntity: { "@id": `${siteUrl}/#medical-clinic` }
 };
}

export function contactPageJsonLd({
 name,
 description,
 path
}: {
 name: string;
 description: string;
 path: string;
}) {
 return {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name,
  description,
  url: absoluteUrl(path),
  mainEntity: { "@id": `${siteUrl}/#medical-clinic` }
 };
}

export function galleryPageJsonLd({
 name,
 description,
 path,
 images,
 videos
}: {
 name: string;
 description: string;
 path: string;
 images: { url: string; caption: string }[];
 videos: { title: string; embedUrl: string; uploadDate?: string }[];
}) {
 return {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name,
  description,
  url: absoluteUrl(path),
  publisher: { "@id": `${siteUrl}/#medical-clinic` },
  associatedMedia: images.map((img) => ({
   "@type": "ImageObject",
   contentUrl: img.url.startsWith("http") ? img.url : absoluteUrl(img.url),
   caption: img.caption
  })),
  video: videos.map((vid) => {
   const ytMatch = String(vid.embedUrl || "").match(/embed\/([A-Za-z0-9_-]{6,})/);
   const ytId = ytMatch ? ytMatch[1] : null;
   return {
    "@type": "VideoObject",
    name: vid.title,
    description: `${vid.title}: ${seoBase.name} (Chișinău, Ciocana, Dr. Igor Revenco)`,
    embedUrl: vid.embedUrl,
    thumbnailUrl: ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : seoBase.image,
    ...(vid.uploadDate ? { uploadDate: vid.uploadDate } : {}),
    creator: {
     "@type": "Person",
     "@id": `${siteUrl}/dr-igor-revenco/#physician`,
     name: "Dr. Igor Revenco",
     url: `${siteUrl}/dr-igor-revenco/`
    },
    publisher: { "@id": `${siteUrl}/#medical-clinic` }
   };
  })
 };
}

export function JsonLd({ data }: { data: unknown }) {
 return createElement("script", {
  type: "application/ld+json",
  dangerouslySetInnerHTML: {
   __html: JSON.stringify(data).replace(/</g, "\\u003c")
  }
 });
}
