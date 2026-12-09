import { ArrowUpRight, Star } from "lucide-react";
import { SectionTitle } from "@/components/blocks";
import { CalendarHeatmap } from "@/components/calendar-heatmap";
import { featuredRepos, otherRepos } from "@/data/portfolio";
import { type CalendarDay, CONTRIBUTIONS } from "@/lib/heatmap";

/** Contribution grid fed by real GitHub data, falling back to the sample series. */
export function ContributionGraph({ data }: { data: CalendarDay[] | null }) {
  return (
    <div>
      <SectionTitle
        title="Contribution activity"
        more={{ label: "More on GitHub", href: "https://github.com/wahyudesu" }}
      />
      <CalendarHeatmap
        fullData={data ?? CONTRIBUTIONS}
        label="contributions"
        hue="var(--success)"
        cell={16}
      />
    </div>
  );
}

/** Featured repositories below the contribution graph. */
export function FeaturedRepos() {
  return (
    <div className="mb-8 sm:mb-10">
      <SectionTitle
        title="Open Source Contributions"
        more={{ label: "More on GitHub", href: "https://github.com/wahyudesu" }}
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-8">
        {featuredRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group -m-2 flex min-w-0 flex-col gap-2 rounded-2xl p-2 transition-colors duration-200 hover:bg-muted"
          >
            <div
              className="aspect-[2/1] w-full overflow-hidden rounded-xl ring-1 ring-foreground/10 transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ backgroundColor: repo.tint }}
            >
              {repo.image ? (
                <img
                  src={repo.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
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
                  className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-border bg-muted text-[11px] font-semibold uppercase text-muted-foreground"
                >
                  {repo.name.charAt(0)}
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
