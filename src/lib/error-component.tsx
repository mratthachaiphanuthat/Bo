import type { ErrorComponentProps } from "@tanstack/react-router";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="flex min-h-[50vh] flex-col items-start justify-center gap-3 py-16">
      <p className="text-xs tracking-widest text-quiet uppercase">Error</p>
      <h1 className="font-serif text-3xl italic">Something went wrong</h1>
      <p className="max-w-md text-sm leading-relaxed break-words text-quiet">
        {error.message || "An unexpected error occurred. Try reloading the page."}
      </p>
    </main>
  );
}
