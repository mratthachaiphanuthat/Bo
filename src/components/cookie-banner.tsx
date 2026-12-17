import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getConsent, OPEN_COOKIE_SETTINGS_EVENT, setConsent, type Consent } from "@/lib/consent";

export function CookieBanner() {
  const [open, setOpen] = useState(() => getConsent() === null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, show);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="rise-in fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-panel px-5 py-4 shadow-lift lg:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-quiet">
          This site uses Google Tag Manager to measure visits. It loads only if you accept.
          You can change your choice at any time from the footer. Read the{" "}
          <Link to="/privacy" className="text-ink underline decoration-rule underline-offset-4">
            privacy policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="h-10 border border-rule px-4 text-sm tracking-wide text-quiet transition-colors duration-200 hover:text-ink"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="h-10 bg-ink px-4 text-sm tracking-wide text-paper transition-opacity duration-200 hover:opacity-85"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
