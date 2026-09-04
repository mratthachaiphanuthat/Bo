import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Catches render-time errors anywhere below it and shows a quiet fallback. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled UI error:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="flex min-h-[50vh] flex-col items-start justify-center gap-3 py-16">
          <p className="text-xs tracking-widest text-quiet uppercase">Error</p>
          <h1 className="font-serif text-3xl italic">Something went wrong</h1>
          <p className="max-w-md text-sm leading-relaxed break-words text-quiet">
            {this.state.error.message || "An unexpected error occurred. Try reloading the page."}
          </p>
        </main>
      );
    }

    return this.props.children;
  }
}
