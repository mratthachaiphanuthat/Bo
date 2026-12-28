import { Link } from "react-router-dom";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
      {projects.map((p, i) => (
        <li
          key={p.slug}
          className="rise-in"
          style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
        >
          <Link
            to={`/${p.slug}`}
            className="group relative block overflow-hidden rounded-md bg-tint"
          >
            <span className="relative block aspect-square overflow-hidden">
              {/* Darken lets the tint replace the white baked into the thumbnail files. */}
              <img
                src={p.thumb}
                alt=""
                className="size-full object-contain mix-blend-darken transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-tint/0 opacity-0 transition-all duration-300 group-hover:bg-tint/92 group-hover:opacity-100 group-focus-visible:bg-tint/92 group-focus-visible:opacity-100">
                <span className="px-3 text-center font-sans text-sm font-medium tracking-wide text-quiet">
                  {p.title}
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
