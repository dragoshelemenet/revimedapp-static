"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { cleanPath, isLang, withLang } from "@/lib/i18n";
import { privacyLabels } from "@/lib/privacyLabels";

const KEY = "revimed_pulse_choice_v3";
const LIFETIME = 180 * 86400000;
type Decision = "accepted" | "rejected";

function readDecision(): Decision | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && (saved.choice === "accepted" || saved.choice === "rejected") &&
        Number.isSafeInteger(saved.at) && saved.at <= Date.now() && Date.now() - saved.at < LIFETIME) {
      return saved.choice;
    }
    if (saved) localStorage.removeItem(KEY);
  } catch { /* No readable preference means no measurement. */ }
  return null;
}

function removeLegacyTracking() {
  try {
    // A previous acceptance for a different set of services cannot opt in to Pulse.
    if (localStorage.getItem("revimed_cookie_consent_v2") === "rejected" && !localStorage.getItem(KEY)) {
      localStorage.setItem(KEY, JSON.stringify({ choice: "rejected", at: Date.now() }));
    }
    localStorage.removeItem("revimed_cookie_consent_v2");
    localStorage.removeItem("revimed_cookie_consent_ts");
  } catch { /* Storage may be disabled. */ }
  try {
    const domain = location.hostname.replace(/^www\./, "");
    for (const pair of document.cookie.split(";")) {
      const name = pair.split("=")[0].trim();
      if (!/^_(?:fbp|fbc|ga|gid|gat|gcl|clck|clsk)(?:_[a-zA-Z0-9_-]+)?$/.test(name)) continue;
      for (const scope of ["", "; Domain=" + domain]) {
        document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax" + scope;
      }
    }
  } catch { /* Cookies may also be disabled. */ }
}

export default function CookieConsentAndMeta() {
  const pathname = usePathname();
  const code = pathname?.split("/")[1];
  const lang = isLang(code) ? code : "ro";
  const labels = privacyLabels[lang];
  const [visible, setVisible] = useState(false);
  const [stored, setStored] = useState(true);
  const counted = useRef(false);
  const firstAction = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  function countVisit() {
    // One event per document. No URL, referrer, button labels, contacts or form data.
    if (counted.current || readDecision() !== "accepted" ||
        /^\/aplicatii(?:\/|$)/.test(cleanPath(location.pathname))) return;
    counted.current = true;
    void fetch("https://wsod.cloud/api/public/pulse-hit", {
      method: "POST",
      body: JSON.stringify({ s: "revimed", e: "view", consent: true }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      cache: "no-store"
    }).catch(() => {});
  }

  useEffect(() => {
    removeLegacyTracking();
    const refresh = () => setVisible(readDecision() === null);
    const sync = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) refresh();
    };
    const open = () => {
      opener.current = document.activeElement as HTMLElement | null;
      setVisible(true);
      requestAnimationFrame(() => firstAction.current?.focus());
    };
    refresh();
    countVisit();
    window.addEventListener("revimed:privacy", open);
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("revimed:privacy", open);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  function decide(choice: Decision) {
    try {
      localStorage.removeItem(KEY);
      localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
      setStored(true);
    } catch { setStored(false); }
    if (choice === "accepted") countVisit();
    setVisible(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  if (!visible) return stored ? null : (
    <div role="status" className="rm-privacy-banner">
      {labels.blocked}
      <button type="button" onClick={() => setStored(true)}>OK</button>
    </div>
  );

  return (
    <aside className="rm-privacy-banner" aria-labelledby="rm-privacy-title">
      <div>
        <strong id="rm-privacy-title">{labels.heading}</strong>
        <p>{labels.description} <a href={withLang("/cookies/", lang)}>{labels.policy}</a></p>
      </div>
      <div className="rm-privacy-actions">
        <button ref={firstAction} type="button" onClick={() => decide("rejected")}>{labels.decline}</button>
        <button type="button" onClick={() => decide("accepted")}>{labels.accept}</button>
      </div>
    </aside>
  );
}
