import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/ru/", "Revimed PLUS+ Кишинёв");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/ru/"
      heading="Страница перенесена"
      body="Этот материал больше не публикуется. Перейдите на главную страницу клиники Revimed PLUS+."
      cta="На главную →"
    />
  );
}
