import { makeMetadata } from "@/lib/seo";
import { HomeTemplate } from "@/lib/pageTemplates";

export const metadata = makeMetadata({
 lang: "ro",
 path: "/",
 title: "Neurolog Chișinău (Ciocana), Neurochirurg",
 description: "Dr. Igor Revenco, medic neurolog și neurochirurg în Ciocana, Chișinău (Mircea cel Bătrân 13/2). Consultație 500 MDL, EEG 1600 MDL, fizioterapie. 022 60 50 60."
});

export const dynamic = "force-static";
export default function Page() {
 return <HomeTemplate lang="ro" />;
}
