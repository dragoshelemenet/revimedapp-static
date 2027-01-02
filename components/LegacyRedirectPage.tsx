import Link from "next/link";
import PageHeading from "./PageHeading";
import { absoluteUrl } from "@/lib/seo";

export function legacyRedirectMetadata(targetPath: string, title: string) {
  const canonical = absoluteUrl(targetPath);
  return {
    title: { absolute: `${title} | Revimed PLUS+` },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    alternates: { canonical }
  };
}

export default function LegacyRedirectPage({
  targetPath,
  heading,
  body,
  cta
}: {
  targetPath: string;
  heading: string;
  body: string;
  cta: string;
}) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${targetPath}`} />
      <PageHeading>
        <div>
          <h1>{heading}</h1>
          <p className="lead">{body}</p>
        </div>
      </PageHeading>
      <section className="rmSection">
        <div className="rmShell" style={{ padding: 24 }}>
          <Link href={targetPath} className="btn btn-primary">
            {cta}
          </Link>
        </div>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(targetPath)});`
        }}
      />
    </>
  );
}
