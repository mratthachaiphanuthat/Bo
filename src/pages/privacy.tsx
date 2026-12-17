import { site } from "@/data/site";

export function Privacy() {
  const updated = "17 December 2026";
  const linkedIn = site.socials.find((s) => s.label === "LinkedIn")?.href;

  return (
    <article className="rise-in mx-auto max-w-xl">
      <p className="text-xs tracking-widest text-quiet uppercase">Legal</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink italic sm:text-5xl">
        Privacy policy
      </h1>
      <p className="mt-3 text-sm text-faint">Last updated: {updated}</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-ink">
        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Who we are</h2>
          <p className="mt-3">
            This portfolio website is operated by {site.name}. For any privacy question or request,
            contact us through{" "}
            {linkedIn ? (
              <a href={linkedIn} target="_blank" rel="noreferrer" className="underline decoration-rule underline-offset-4 hover:text-quiet">
                LinkedIn
              </a>
            ) : (
              "LinkedIn"
            )}
            .
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">What data we collect</h2>
          <p className="mt-3">
            We do not ask you to create an account or fill in a form on this site. Our analytics
            tool, Google Tag Manager, collects information about how you use the site, such as the
            pages you view, your approximate location, your browser and device type, and your
            referring page. The hosting provider may also keep standard server logs, including your
            IP address.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Why we use it, and the legal basis</h2>
          <p className="mt-3">
            We use analytics only to understand how the portfolio is visited and to improve it. For
            visitors in the European Economic Area and the UK, the legal basis is your consent
            (Article 6(1)(a) of the GDPR). Analytics do not load until you accept, and you can
            withdraw consent at any time from the cookie settings in the footer. Withdrawing consent
            does not affect processing that happened before you withdrew it.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Cookies and local storage</h2>
          <p className="mt-3">
            We store your cookie choice in your browser's local storage under the key
            <code className="mx-1 text-sm">cookie-consent</code>. This choice is not sent to us. If
            you accept, Google Tag Manager and the analytics tags it loads may set their own cookies.
            You can delete cookies in your browser settings at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Third parties</h2>
          <p className="mt-3">
            We use Google services. Google Tag Manager is used for analytics, and Google Fonts
            serves the typefaces on this site, which means your browser connects to Google when you
            load a page. Google processes data under its own privacy policy. Hosting is provided by
            Vercel. Some of these providers may process data outside the EEA, relying on safeguards
            such as the EU-US Data Privacy Framework or Standard Contractual Clauses.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">How long we keep data</h2>
          <p className="mt-3">
            We keep no personal data on our own systems. Analytics data is kept by Google according
            to the retention settings of the analytics property. Server logs are kept by the hosting
            provider for as long as its standard retention period allows.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Your rights</h2>
          <p className="mt-3">
            Under the GDPR you have the right to access, correct, or delete your personal data, to
            restrict or object to its processing, to request a copy of it (portability), and to
            withdraw consent at any time. To exercise these rights, contact us as described above.
            You also have the right to lodge a complaint with your local data protection authority.
          </p>
        </section>

        <section>
          <h2 className="text-xs tracking-widest text-quiet uppercase">Changes to this policy</h2>
          <p className="mt-3">
            We may update this policy from time to time. The date at the top of this page shows when
            it was last changed.
          </p>
        </section>
      </div>
    </article>
  );
}
