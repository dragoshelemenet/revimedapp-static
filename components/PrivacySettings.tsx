"use client";

import { privacyLabels } from "@/lib/privacyLabels";
import type { Lang } from "@/lib/i18n";

export default function PrivacySettings({ lang }: { lang: Lang }) {
  return (
    <button className="rm-privacy-settings" type="button"
      onClick={() => window.dispatchEvent(new Event("revimed:privacy"))}>
      {privacyLabels[lang].settings}
    </button>
  );
}
