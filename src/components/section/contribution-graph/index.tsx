import { ArrowUpRight, Star } from "lucide-react";
import { CalendarHeatmap } from "@/components/calendar-heatmap";
import { Button } from "@/components/ui/button";
import { featuredRepos, otherRepos } from "@/data/portfolio";
import { type CalendarDay, CONTRIBUTIONS } from "@/lib/heatmap";

/** Contribution grid fed by real GitHub data, falling back to the sample series. */
export function ContributionGraph({ data }: { data: CalendarDay[] | null }) {
  return (
    <CalendarHeatmap
      fullData={data ?? CONTRIBUTIONS}
      label="contributions"
      hue="var(--success)"
      cell={16}
    />
  );
}

/** Featured repositories below the contribution graph. */
export function FeaturedRepos() {
  return (
    <div className="mb-10">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold text-foreground">
          Open Source Contributions
        </h2>
        <Button
          variant="ghost"
          size="sm"
          render={
            <a
              href="https://github.com/wahyudesu"
              target="_blank"
              rel="noreferrer"
            />
          }
        >
          More on GitHub
          <ArrowUpRight />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {featuredRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group flex min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
          >
            <div className="flex min-w-0 items-center justify-between gap-3">
              <p className="min-w-0 truncate text-sm font-semibold text-foreground group-hover:underline">
                {repo.name.split("/").pop()}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
                <Star className="size-3.5 transition-colors duration-200 group-hover:fill-yellow-400 group-hover:text-yellow-400" />
                {repo.stars}
              </span>
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {repo.description}
            </p>
          </a>
        ))}
      </div>

      <ul className="mt-10 flex flex-col gap-7">
        {otherRepos.map((repo) => {
          const Row = repo.url ? "a" : "div";
          return (
            <li key={repo.name}>
              <Row
                {...(repo.url
                  ? {
                      href: repo.url,
                      target: "_blank",
                      rel: "noreferrer",
                    }
                  : null)}
                className="group flex items-start gap-3"
              >
                <span
                  aria-hidden
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-border bg-muted text-[11px] font-semibold uppercase text-muted-foreground"
                >
                  {repo.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-semibold text-foreground group-hover:underline">
                    {repo.name}
                    {repo.url && (
                      <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    )}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {repo.description}
                  </p>
                </div>
              </Row>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
