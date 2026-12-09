import { ArrowUpRight, Star } from "lucide-react";
import { CalendarHeatmap } from "@/components/calendar-heatmap";
import { Button } from "@/components/ui/button";
import { featuredRepos } from "@/data/portfolio";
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
      <div className="grid gap-3 sm:grid-cols-3">
        {featuredRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
          >
            <p className="min-w-0 truncate text-sm font-semibold text-foreground group-hover:underline">
              {repo.name}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
              <Star className="size-3.5 transition-colors duration-200 group-hover:fill-yellow-400 group-hover:text-yellow-400" />
              {repo.stars}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
