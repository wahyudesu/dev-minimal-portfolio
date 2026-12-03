import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { type Article, sections } from "@/data/portfolio";

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <section
      id="articles"
      aria-label={sections.articles.title}
      className="mt-16 sm:mt-24"
    >
      <SectionHeading title={sections.articles.title} />
      {articles.length > 0 ? (
        <>
          <div>
            {articles.map((article, index) => (
              <div key={article.slug}>
                {index > 0 && <Separator />}
                <a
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
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              variant="ghost"
              size="sm"
              render={
                <a
                  href={sections.articles.mediumUrl}
                  target="_blank"
                  rel="noreferrer"
                />
              }
            >
              Read more on {sections.articles.sourceLabel}
              <ArrowUpRight />
            </Button>
          </div>
        </>
      ) : (
        <Empty className="bg-paper-soft">
          <EmptyHeader>
            <EmptyTitle>{sections.articles.emptyLabel}</EmptyTitle>
            <EmptyDescription>
              Follow along on {sections.articles.sourceLabel}.
            </EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            size="sm"
            render={
              <a
                href={sections.articles.mediumUrl}
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            {sections.articles.sourceLabel}
            <ArrowUpRight />
          </Button>
        </Empty>
      )}
    </section>
  );
}
