import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <div className="page-width flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        404
      </p>
      <h1 className="font-heading text-2xl text-foreground sm:text-3xl">
        This page does not exist.
      </h1>
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Back to home
      </Link>
    </div>
  );
}
