import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { ContentBlock, ContentPage } from "@/lib/agent-docs";

function Block({ block }: { block: ContentBlock }) {
  return (
    <section>
      {block.heading ? (
        <h2 className="font-heading text-xl leading-tight font-normal tracking-normal text-foreground">
          {block.heading}
        </h2>
      ) : null}
      {block.body.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground"
        >
          {paragraph}
        </p>
      ))}
      {block.bullets?.length ? (
        <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
          {block.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

/** Shared layout for the trust pages (/about, /contact, /privacy). */
export function ContentPageView({ page }: { page: ContentPage }) {
  return (
    <div className="flex min-h-screen shrink-0 flex-col">
      <SiteHeader />

      <main className="flex-1">
        <article className="page-width py-8 sm:py-14">
          <h1 className="max-w-2xl font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
            {page.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {page.description}
          </p>

          <div className="mt-10 space-y-8">
            {page.blocks.map((block, index) => (
              <Block key={block.heading ?? `block-${index}`} block={block} />
            ))}
          </div>

          <p className="mt-12 text-xs text-muted-foreground">
            Source:{" "}
            <a href={page.url} className="underline underline-offset-4">
              {page.url}
            </a>
          </p>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
