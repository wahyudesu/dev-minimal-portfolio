import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { sections } from "@/data/portfolio";
import { loadWorkItems } from "@/server/work";

export const Route = createFileRoute("/work/")({
  loader: () => loadWorkItems(),
  head: () => ({
    meta: [
      { title: sections.work.title },
      { name: "description", content: sections.work.description },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const workItems = Route.useLoaderData();

  return (
    <div className="page-width py-10 sm:py-14">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
            {sections.work.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {sections.work.description}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-paper-soft px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          In progress
        </span>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8">
        {workItems.map((item) => (
          <Link
            key={item.slug}
            to="/work/$slug"
            params={{ slug: item.slug }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-paper-soft transition-colors hover:border-foreground/25"
          >
            <img
              src={item.image}
              alt={item.title}
              className="aspect-16/10 w-full border-b border-border object-cover"
              loading="lazy"
            />
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {item.company}
              </p>
              <h2 className="mt-1.5 text-lg font-semibold tracking-tight">
                {item.title}
              </h2>
              {item.description ? (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              ) : null}

              {item.tags.length ? (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}

              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-foreground">
                Read case study
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
