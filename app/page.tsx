import { makeMetadata } from "@/lib/seo";
import { HomeTemplate } from "@/lib/pageTemplates";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/",
 title: "Centru Medical Ciocana, Chișinău: Neurologie",
 description: "Centru medical în Ciocana, Chișinău (Str. Mircea cel Bătrân 13/2): consultații de neurologie și neurochirurgie, EEG și fizioterapie. Tarifele sunt orientative și se confirmă la programare."
});

export const dynamic = "force-static";
export default function Page() {
 return <HomeTemplate lang="ro" />;
}
