import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Suspense, use } from "react";
import { getMDXComponents } from "@/components/mdx";
import { Button } from "@/components/ui/button";
import { docs } from "@/lib/source";

export const Route = createLazyFileRoute("/work/$slug")({
  component: Page,
});

function Content({ path }: { path: string }) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  use(page.load());
  const MDX = page.body;

  return (
    <>
      <header className="mt-4 sm:mt-6">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {page.company}
        </p>
        <h1 className="mt-1.5 font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
          {page.title}
        </h1>
        {page.description && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {page.description}
          </p>
        )}
      </header>

      <div className="relative mt-6 aspect-16/10 w-full overflow-hidden rounded-2xl border border-border sm:mt-8">
        <img
          src={page.image}
          alt={page.title}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
        />
      </div>

      <div className="prose mt-6 max-w-none sm:mt-8">
        <MDX components={getMDXComponents()} />
      </div>
    </>
  );
}

function Page() {
  const { path } = Route.useLoaderData();

  return (
    <article className="page-width py-8 sm:py-14">
      <Button
        variant="ghost"
        render={<Link to="/" />}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Button>

      <Suspense
        fallback={
          <p className="mt-8 text-sm text-muted-foreground">Loading…</p>
        }
      >
        <Content path={path} />
      </Suspense>

      <nav
        aria-label="Case study links"
        className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-sm"
      >
        <Link
          to="/work"
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          All case studies
        </Link>
        <Link
          to="/jasa-ai"
          className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          AI implementation services
        </Link>
      </nav>
    </article>
  );
}
