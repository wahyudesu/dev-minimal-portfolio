import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "@/components/blocks";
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
      className="mt-12 sm:mt-24"
    >
      <SectionTitle
        title={sections.articles.title}
        more={
          articles.length > 0
            ? {
                label: `Read more on ${sections.articles.sourceLabel}`,
                href: sections.articles.mediumUrl,
              }
            : undefined
        }
      />
      {articles.length > 0 ? (
        <>
          <div className="mt-3 border-t border-border">
            {rows.map((row, index) => {
              const showYear = index === 0 || rows[index - 1].year !== row.year;
              return (
                <div key={row.article.slug} className="border-b border-border">
                  <a
                    href={row.article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group -mx-3 flex flex-col gap-1.5 rounded-none px-3 py-3.5 transition-colors hover:bg-muted sm:grid sm:grid-cols-[4rem_minmax(0,1fr)_7rem] sm:items-baseline sm:gap-8 sm:py-5"
                  >
                    <span className="hidden text-xs tabular-nums text-muted-foreground sm:block">
                      {showYear ? row.year : null}
                    </span>
                    <h3 className="text-sm leading-snug font-medium text-foreground underline-offset-4">
                      {row.article.title}
                    </h3>
                    <span className="relative hidden text-right text-xs tabular-nums text-muted-foreground sm:block">
                      <span
                        className={
                          row.article.readingTime
                            ? "transition-opacity duration-200 group-hover:opacity-0"
                            : undefined
                        }
                      >
                        {row.label}
                      </span>
                      {row.article.readingTime ? (
                        <span className="absolute inset-0 text-right opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          {row.article.readingTime}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex items-center gap-2 text-xs tabular-nums text-muted-foreground sm:hidden">
                      <span>{row.label}</span>
                    </span>
                  </a>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <Empty className="mt-5 bg-paper-soft">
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
