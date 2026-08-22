import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  const categories = Array.from(new Set(projects.map((p) => p.category)));

  return (
    <article className="rise-in mx-auto max-w-xl">
      <p className="text-xs tracking-widest text-quiet uppercase">About</p>
      <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink italic sm:text-5xl">
        {site.name}
      </h1>
      <p className="mt-3 text-sm tracking-wide text-quiet">{site.role}</p>
      <p className="mt-1 text-sm text-faint">{site.location}</p>

      <div className="mt-10 space-y-5 text-base leading-relaxed text-ink">
        {site.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section className="mt-12 border-t border-rule pt-8">
        <h2 className="text-xs tracking-widest text-quiet uppercase">Selected work</h2>
        <ul className="mt-4 space-y-2">
          {projects.map((p) => (
            <li key={p.slug} className="flex justify-between gap-4 text-sm">
              <span className="text-ink">{p.title}</span>
              <span className="shrink-0 text-faint">{p.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-rule pt-8">
        <h2 className="text-xs tracking-widest text-quiet uppercase">Practice</h2>
        <p className="mt-4 text-sm leading-relaxed text-quiet">
          {categories.join(" · ")} · Figma · React · Shopify · Blender
        </p>
      </section>
    </article>
  );
}
