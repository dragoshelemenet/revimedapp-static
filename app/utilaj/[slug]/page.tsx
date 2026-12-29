import type { Metadata } from "next";
import { makeMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { EquipmentDetailPage } from "@/components/EquipmentPages";
import { getLocalizedEquipmentItems, getLocalizedEquipmentItem } from "@/lib/equipmentLocalized";
import { getEquipmentSeo } from "@/lib/equipmentSeo";
export const dynamicParams = false;


export function generateStaticParams() {
  return getLocalizedEquipmentItems("ro").map(({ slug }) => ({ slug }));
}





type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getLocalizedEquipmentItem("ro", slug);
  if (!item) return {};
  const seo = getEquipmentSeo(slug, "ro");
  return makeMetadata({
    lang: "ro",
    path: "/utilaj/" + slug,
    title: slug === "kandadzia-kang-da-jia-lqx-2000a" ? {
      ro: "Aparat de vibromasaj LQX-2000A",
      en: "LQX-2000A vibration massager",
      ru: "Вибромассажёр LQX-2000A",
      ua: "Вібромасажер LQX-2000A"
    }["ro"] : `${item.title} (${item.category}) Chișinău`,
    description: seo?.seoDescription || item.short,
    image: seo?.image
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getLocalizedEquipmentItem("ro", slug)) notFound();
  return <EquipmentDetailPage lang="ro" slug={slug} />;
}
