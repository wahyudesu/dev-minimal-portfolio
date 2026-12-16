import { ArrowUpRight, Star } from "lucide-react";
import { SectionTitle } from "@/components/blocks";
import {
  type ContributionDay,
  GitHubCalendar,
} from "@/components/ui/github-map";
import { featuredRepos, otherRepos } from "@/data/portfolio";
import { type CalendarDay, CONTRIBUTIONS } from "@/lib/heatmap";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function toContributionDays(data: CalendarDay[] | null): ContributionDay[] {
  return (data ?? CONTRIBUTIONS).map((day) => ({
    date: new Date(day.t).toISOString().slice(0, 10),
    count: day.value,
  }));
}

/** Contribution grid fed by real GitHub data, falling back to the sample series. */
export function ContributionGraph({ data }: { data: CalendarDay[] | null }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-xs font-medium text-muted-foreground">
        Contribution activity
      </p>
      <GitHubCalendar
        data={toContributionDays(data)}
        colors={[
          "var(--heatmap-level-0, oklch(0.92 0 0))",
          "var(--heatmap-level-1, #334155)",
          "var(--heatmap-level-2, #64748b)",
          "var(--heatmap-level-3, #94a3b8)",
          "var(--heatmap-level-4, #e2e8f0)",
        ]}
        showCounts={true}
        showLegend={true}
        stickers={[]}
      />
    </div>
  );
}

/** Featured repositories below the contribution graph. */
export function FeaturedRepos({
  contributions,
}: {
  contributions: CalendarDay[] | null;
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <SectionTitle
        title="Open Source Contributions"
        more={{ label: "More on GitHub", href: "https://github.com/wahyudesu" }}
      />

      <ContributionGraph data={contributions} />

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-8">
        {featuredRepos.map((repo, index) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group -m-2 flex min-w-0 flex-col gap-2 rounded-2xl p-2 transition-colors duration-200 hover:bg-muted"
          >
            <div
              className="relative aspect-[2/1] w-full overflow-hidden rounded-xl ring-1 ring-foreground/10 transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ backgroundColor: repo.tint }}
            >
              {/* The first banner is the LCP candidate on tall mobile
                  viewports; the rest stay lazy. */}
              {repo.image ? (
                <>
                  <img
                    src={repo.image}
                    srcSet={repo.srcSet}
                    sizes="(min-width: 40rem) 320px, calc(100vw - 3rem)"
                    alt=""
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding="async"
                    className="size-full object-cover"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 to-transparent"
                  />
                </>
              ) : null}
            </div>
            <div className="flex min-w-0 items-center justify-between gap-3 px-0.5 pt-1">
              <p className="min-w-0 truncate text-sm font-semibold text-foreground">
                {repo.name.split("/").pop()}
              </p>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
                <Star className="size-3.5 transition-colors duration-200 group-hover:fill-yellow-400 group-hover:text-yellow-400" />
                {repo.stars}
              </span>
            </div>
            <p className="px-0.5 text-sm leading-relaxed text-muted-foreground">
              {repo.description}
            </p>
          </a>
        ))}
      </div>

      <ul className="mx-auto mt-8 flex w-fit flex-col gap-2 sm:mt-10">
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
                className="group -mx-2 flex items-start gap-3 rounded-xl px-2 py-4 transition-colors duration-200 hover:bg-muted"
              >
                <span
                  aria-hidden
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-border bg-muted text-muted-foreground"
                >
                  <GithubIcon className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-semibold text-foreground">
                    {repo.name}
                    {repo.url && (
                      <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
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
