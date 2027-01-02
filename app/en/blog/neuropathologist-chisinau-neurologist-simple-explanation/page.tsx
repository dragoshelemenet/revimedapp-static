import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/en/servicii/consultatii-neurologice/", "Neurology consultations in Chișinău");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/en/servicii/consultatii-neurologice/"
      heading="Page moved"
      body="This article has been merged into our neurology consultations page."
      cta="Go to Neurology →"
    />
  );
}
