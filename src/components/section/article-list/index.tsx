import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/blocks";
import { type Article, sections } from "@/data/portfolio";

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <section
      id="articles"
      aria-label={sections.articles.title}
      className="py-12 sm:py-16"
    >
      <SectionHeading title={sections.articles.title} />
      {articles.length > 0 ? (
        <>
          <div className="divide-y divide-border border-t border-border">
            {articles.map((article) => (
              <a
                key={article.slug}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="group relative -mx-3 flex flex-col gap-2 px-3 py-5 transition-colors hover:bg-muted/60 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start sm:gap-10 sm:py-6"
              >
                <p className="order-2 text-xs tabular-nums text-muted-foreground sm:order-1">
                  {article.date} · {article.readingTime}
                </p>
                <div className="order-1 min-w-0 sm:order-2">
                  <h3 className="text-base leading-snug font-semibold sm:text-lg">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>
                <ArrowUpRight className="order-3 absolute right-3 top-5 size-4 shrink-0 text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground sm:static sm:mt-0 sm:size-5" />
              </a>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <a
              href={sections.articles.mediumUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Read more on {sections.articles.sourceLabel}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </>
      ) : (
        <div className="flex items-center justify-between gap-4 bg-paper-soft px-5 py-6">
          <p className="text-sm text-muted-foreground">
            {sections.articles.emptyLabel}
          </p>
          <a
            href={sections.articles.mediumUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-medium text-muted-foreground hover:text-foreground"
          >
            {sections.articles.sourceLabel}
          </a>
        </div>
      )}
    </section>
  );
}
