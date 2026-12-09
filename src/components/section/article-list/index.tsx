import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { type Article, sections } from "@/data/portfolio";

const MONTHS: Record<string, string> = {
  January: "Jan",
  February: "Feb",
  March: "Mar",
  April: "Apr",
  May: "May",
  June: "Jun",
  July: "Jul",
  August: "Aug",
  September: "Sep",
  October: "Oct",
  November: "Nov",
  December: "Dec",
};

function ordinal(day: number) {
  const remainder = day % 100;
  if (remainder >= 11 && remainder <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

/** Splits "May 21, 2026" into the year and a "21st May" label. */
function parseDate(value: string) {
  const match = value.match(/([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/);
  if (!match) return { year: "", label: value };
  const [, month, day, year] = match;
  const dayOfMonth = Number(day);
  return {
    year,
    label: `${dayOfMonth}${ordinal(dayOfMonth)} ${MONTHS[month] ?? month.slice(0, 3)}`,
  };
}

export function ArticleList({ articles }: { articles: Article[] }) {
  const rows = articles.map((article) => ({
    article,
    ...parseDate(article.date),
  }));

  return (
    <section
      id="articles"
      aria-label={sections.articles.title}
      className="mt-16 sm:mt-24"
    >
      <h2 className="text-sm font-medium text-muted-foreground">
        {sections.articles.title}
      </h2>
      {articles.length > 0 ? (
        <>
          <div className="mt-3 border-t border-border">
            {rows.map((row, index) => (
              <a
                key={row.article.slug}
                href={row.article.url}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-border py-4 transition-colors sm:grid-cols-[4rem_minmax(0,1fr)_5rem] sm:gap-8 sm:py-5"
              >
                <span className="text-sm tabular-nums text-muted-foreground">
                  {index === 0 || rows[index - 1].year !== row.year
                    ? row.year
                    : ""}
                </span>
                <h3 className="text-base leading-snug font-medium text-foreground underline-offset-4 group-hover:underline">
                  {row.article.title}
                </h3>
                <span className="text-right text-sm tabular-nums text-muted-foreground">
                  {row.label}
                </span>
              </a>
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
        <Empty className="mt-6 bg-paper-soft">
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
