const STORAGE_KEY = "cookie-consent";
const GTM_ID = "GTM-K7XDM8C3";

export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

export type Consent = "accepted" | "declined";

let gtmLoaded = false;

export function getConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage unavailable (e.g. private mode); the choice applies to this visit only.
  }
  if (value === "accepted") loadGTM();
}

// Google Tag Manager is only loaded after the visitor accepts.
export function loadGTM() {
  if (gtmLoaded) return;
  gtmLoaded = true;
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}
