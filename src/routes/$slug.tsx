import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getNeighbors, getProject } from "@/data/projects";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project, neighbors: getNeighbors(params.slug) };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project, neighbors } = Route.useLoaderData();

  return (
    <article className="rise-in">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs tracking-widest text-quiet uppercase transition-colors duration-200 hover:text-ink"
      >
        <ArrowLeft className="size-3.5" strokeWidth={1.6} />
        Index
      </Link>

      <header className="mt-6 max-w-2xl">
        <p className="text-xs tracking-widest text-quiet uppercase">
          {project.category}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight italic sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 text-sm text-quiet">{project.role}</p>
      </header>

      <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-ink">
        {project.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {project.links?.length ? (
        <ul className="mt-6 flex flex-wrap gap-4">
          {project.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-olive transition-colors duration-200 hover:text-ink"
              >
                {l.label}
                <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-10 flex flex-col gap-6">
        {project.images.map((img) => (
          <figure key={img.src} className="overflow-hidden rounded-md bg-paper py-20">
            <img src={img.src} alt={img.alt} className="block w-full" />
          </figure>
        ))}
      </div>

      <nav
        className="mt-14 flex items-start justify-between gap-6 border-t border-rule pt-6"
        aria-label="Adjacent projects"
      >
        {neighbors.prev ? (
          <Link
            to="/$slug"
            params={{ slug: neighbors.prev.slug }}
            className="max-w-[45%] text-left"
          >
            <span className="block text-xs tracking-widest text-faint uppercase">Previous</span>
            <span className="mt-1 block text-sm text-quiet hover:text-ink">{neighbors.prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {neighbors.next ? (
          <Link
            to="/$slug"
            params={{ slug: neighbors.next.slug }}
            className="max-w-[45%] text-right"
          >
            <span className="block text-xs tracking-widest text-faint uppercase">Next</span>
            <span className="mt-1 block text-sm text-quiet hover:text-ink">{neighbors.next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
