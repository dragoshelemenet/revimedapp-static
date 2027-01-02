import { makeMetadata } from "@/lib/seo";
import { HomeTemplate } from "@/lib/pageTemplates";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/",
 title: "Centru Medical Ciocana, Chișinău: Neurologie",
 description: "Centru medical în Ciocana, Chișinău (Mircea cel Bătrân 13/2): Dr. Igor Revenco, neurologie, neurochirurgie, EEG și fizioterapie. Tel: 022 60 50 60."
});

export const dynamic = "force-static";
export default function Page() {
 return <HomeTemplate lang="ro" />;
}
