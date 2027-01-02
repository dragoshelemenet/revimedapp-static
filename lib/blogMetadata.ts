import { getTranslatedBlogSlug } from "@/lib/blogSlugTranslations";
import { absoluteUrl } from "@/lib/seo";
import { withLang } from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { makeMetadata } from "@/lib/seo";
import { getStaticPostBySlug } from "@/lib/staticBlogPosts";

const OFF_TOPIC_SLUGS = new Set([
 "cum-reducem-riscul-de-cancer",
 "how-to-reduce-cancer-risk",
 "kak-snizit-risk-raka",
 "yak-znyzyty-ryzyk-raku",
 "7-alimente-sanatoase-pentru-energie-digestie-si-metabolism",
 "7-healthy-foods-for-energy-digestion-and-metabolism",
 "7-poleznyh-produktov-dlya-energii-pishchevareniya-i-metabolizma",
 "7-korysnyh-produktiv-dlya-energiyi-travlennya-i-metabolizmu",
 "protocol-reducerea-expunerii-la-micro-si-nanoplastice",
 "practical-protocol-reducing-exposure-to-micro-and-nanoplastics",
 "prakticheskiy-protokol-snizhenie-vozdeystviya-mikro-i-nanoplastika",
 "praktychnyi-protokol-zmenshennia-vplyvu-mikro-ta-nanoplastyku"
]);

 export function blogMetadata(lang: Lang, slug: string) {
 const post = getStaticPostBySlug(slug, lang);
 if (!post) notFound();
 const isCanonicalAlias = slug !== post.slug;
 const isOffTopic = OFF_TOPIC_SLUGS.has(post.slug) || OFF_TOPIC_SLUGS.has(slug);
 // Posts have independent translated slugs; do not invent translation pairs.
 const metadata = makeMetadata({ lang, path: `/blog/${post.slug}`, title: post.title,
  description: post.excerpt, image: post.image, localized: false });
 if (isCanonicalAlias || isOffTopic) {
  return {
   ...metadata,
   robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
   openGraph: { ...metadata.openGraph, type: "article" as const }
  };
 }
 const languages: Record<string, string> = {};
 for (const target of ["ro", "en", "ru", "ua"] as const) {
  const translated = getStaticPostBySlug(getTranslatedBlogSlug(post.slug, target), target);
  if (translated) languages[target === "ua" ? "uk" : target] = absoluteUrl(withLang(`/blog/${translated.slug}/`, target));
 }
 if (languages.ro) languages["x-default"] = languages.ro;
 return { ...metadata, alternates: { ...metadata.alternates, languages }, openGraph: { ...metadata.openGraph, type: "article" as const } };
}
