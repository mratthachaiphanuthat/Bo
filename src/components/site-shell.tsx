import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { LinkedInIcon } from "@/components/social-icons";

const socialIcons = {
  LinkedIn: LinkedInIcon,
} as const;

function SocialRow() {
  return (
    <div className="flex items-center gap-3">
      {site.socials.map((s) => {
        const Icon = socialIcons[s.label];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="text-faint transition-colors duration-200 hover:text-ink"
          >
            <Icon className="size-4" />
          </a>
        );
      })}
    </div>
  );
}

function NavList({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {projects.map((p) => {
        const active = pathname === `/${p.slug}`;
        return (
          <li key={p.slug}>
            <Link
              to="/$slug"
              params={{ slug: p.slug }}
              onClick={onNavigate}
              className={
                "block text-sm tracking-wide transition-colors duration-200 " +
                (active
                  ? "text-ink underline decoration-rule underline-offset-4"
                  : "text-quiet hover:text-ink hover:underline hover:decoration-rule hover:underline-offset-4")
              }
            >
              {p.nav}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-panel focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to work
      </a>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-rule bg-paper/90 px-5 py-4 backdrop-blur-sm lg:hidden">
        <Link to="/" className="font-sans text-sm font-semibold tracking-widest uppercase">
          {site.shortName}
        </Link>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 items-center justify-center text-ink"
        >
          {open ? <X className="size-5" strokeWidth={1.6} /> : <Menu className="size-5" strokeWidth={1.6} />}
        </button>
      </header>

      {open ? (
        <div className="fixed top-14 right-0 bottom-0 left-0 z-30 overflow-y-auto bg-paper px-6 py-8 lg:hidden">
          <nav className="mx-auto max-w-sm">
            <p className="mb-6 text-xs tracking-widest text-quiet uppercase">{site.role}</p>
            <NavList pathname={pathname} onNavigate={() => setOpen(false)} />
            <div className="mt-8 flex items-center justify-between border-t border-rule pt-6">
              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className="text-sm text-quiet hover:text-ink"
              >
                About
              </Link>
              <SocialRow />
            </div>
          </nav>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-6xl gap-10 px-5 py-8 lg:gap-16 lg:px-10 lg:py-16">
        <aside className="hidden w-52 shrink-0 lg:block">
          <div className="sticky top-16">
            <Link to="/" className="block">
              <p className="font-sans text-lg font-semibold tracking-widest text-quiet uppercase">
                {site.shortName}
              </p>
              <p className="mt-1 text-xs tracking-wider text-faint uppercase">{site.role}</p>
            </Link>
            <nav className="mt-10" aria-label="Projects">
              <NavList pathname={pathname} />
            </nav>
            <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6">
              <Link
                to="/about"
                className={
                  "text-sm transition-colors duration-200 " +
                  (pathname === "/about" ? "text-ink" : "text-quiet hover:text-ink")
                }
              >
                About
              </Link>
              <SocialRow />
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <main id="content">{children}</main>
          <footer className="mt-16 border-t border-rule pt-6 pb-4 text-center text-xs tracking-wide text-faint lg:text-left">
            Designed and built by {site.name}
          </footer>
        </div>
      </div>
    </div>
  );
}
