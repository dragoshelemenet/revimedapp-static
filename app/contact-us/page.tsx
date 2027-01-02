import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/contact/", "Contact Revimed PLUS+");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/contact/"
      heading="Pagina de contact s-a mutat"
      body="Această adresă veche redirecționează către pagina oficială de contact a Centrului Medical Revimed PLUS+."
      cta="Mergi la Contact →"
    />
  );
}
