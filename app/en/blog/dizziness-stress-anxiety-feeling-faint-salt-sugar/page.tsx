import LegacyRedirectPage, { legacyRedirectMetadata } from "@/components/LegacyRedirectPage";

export const dynamic = "force-static";
export const metadata = legacyRedirectMetadata("/en/blog/dizziness-vertigo-inner-ear-vs-cervical-spine-neurologist-chisinau/", "Dizziness and vertigo guide");

export default function Page() {
  return (
    <LegacyRedirectPage
      targetPath="/en/blog/dizziness-vertigo-inner-ear-vs-cervical-spine-neurologist-chisinau/"
      heading="Page moved"
      body="This page has moved to our updated dizziness and vertigo guide."
      cta="Open guide →"
    />
  );
}
