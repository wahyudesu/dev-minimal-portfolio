import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { sections } from "@/data/portfolio";
import { breadcrumbNode, itemListNode, jsonLd } from "@/lib/schema";
import { siteUrl } from "@/lib/shared";
import type { WorkItem } from "@/server/work";
import { loadWorkItems } from "@/server/work";

export const Route = createFileRoute("/work/")({
  loader: () => loadWorkItems(),
  head: ({ loaderData }) => ({
    meta: [
      { title: sections.work.title },
      { name: "description", content: sections.work.description },
      { property: "og:title", content: sections.work.title },
      { property: "og:description", content: sections.work.description },
      { property: "og:url", content: `${siteUrl}/work` },
      { property: "og:image", content: `${siteUrl}/og` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/work` }],
    scripts: jsonLd(
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: sections.work.title, path: "/work" },
      ]),
      itemListNode(
        "/work",
        (loaderData ?? []).map((item) => ({
          name: item.title,
          path: `/work/${item.slug}`,
        })),
      ),
    ),
  }),
  component: WorkPage,
});

const fallbackTint = "oklch(0.45 0 0)";

function WorkCard({ item }: { item: WorkItem }) {
  const className =
    "group flex flex-col overflow-hidden rounded-2xl shadow-sm transition-transform duration-300 hover:-translate-y-1";

  const content = (
    <>
      <div className="relative aspect-16/10 w-full overflow-hidden border-b border-white/25">
        <img
          src={item.image}
          alt={item.title}
          className="size-full object-cover"
          loading="lazy"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="text-xs font-medium tracking-wide text-white/85 uppercase">
          {item.company}
        </p>
        <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-white">
          {item.title}
        </h2>
        {item.description ? (
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            {item.description}
          </p>
        ) : null}

        {item.tags.length ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/30 px-2.5 py-0.5 text-xs text-white/85"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-white">
          Read case study
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </>
  );

  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      className={className}
      style={{ backgroundColor: item.tint ?? fallbackTint }}
    >
      {content}
    </Link>
  );
}

function WorkPage() {
  const workItems = Route.useLoaderData();

  return (
    <div className="page-width py-8 sm:py-14">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
            {sections.work.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {sections.work.description}
          </p>
        </div>
        <Badge variant="outline" className="h-auto py-1">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          In progress
        </Badge>
      </header>

      <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-8">
        {workItems.map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Working on something similar?{" "}
        <Link
          to="/jasa-ai"
          className="text-foreground underline underline-offset-4"
        >
          See AI implementation services
        </Link>
        .
      </p>
    </div>
  );
}
