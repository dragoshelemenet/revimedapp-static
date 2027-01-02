import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/ru/nevrolog-kishinev/", "Невролог в Кишинёве");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/ru/nevrolog-kishinev/"
      heading="Страница перенесена"
      body="Эта статья объединена с основной страницей приёма невролога в Кишинёве."
      cta="Перейти к Неврологу →"
    />
  );
}
