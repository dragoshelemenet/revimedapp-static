import PrivacyNotice, { privacyMetadata } from "@/components/PrivacyNotice";

export const metadata = privacyMetadata("ro");

export default function CookiesPage() {
  return <PrivacyNotice lang="ro" />;
}
