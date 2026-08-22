import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="rise-in py-16">
      <p className="text-xs tracking-widest text-quiet uppercase">404</p>
      <h1 className="mt-3 font-serif text-4xl italic">This page is not in the index</h1>
      <Link
        to="/"
        className="mt-6 inline-block text-sm text-quiet transition-colors duration-200 hover:text-ink"
      >
        Back to work
      </Link>
    </div>
  );
}
