import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/ru/blog/golovokruzhenie-vertigo-vnutrennee-uho-ili-sheya-nevrolog-kishinev/", "Головокружение и вертиго");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/ru/blog/golovokruzhenie-vertigo-vnutrennee-uho-ili-sheya-nevrolog-kishinev/"
      heading="Страница перенесена"
      body="Эта публикация перенесена в обновлённый гид о головокружении и вертиго."
      cta="Открыть гид →"
    />
  );
}
