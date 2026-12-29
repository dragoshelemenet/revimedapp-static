import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import PrivacyNotice, { privacyMetadata } from "@/components/PrivacyNotice";

export const dynamicParams = false;
export function generateStaticParams() {
  return ["en", "ru", "ua"].map(lang => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang) || lang === "ro") return {};
  return privacyMetadata(lang);
}

export default async function LocalizedCookiesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang) || lang === "ro") notFound();
  return <PrivacyNotice lang={lang} />;
}
