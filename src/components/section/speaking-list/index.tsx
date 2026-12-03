import { talks } from "@/data/portfolio";

/** Non-clickable rundown of the talks shown in the poster fan above. */
export function SpeakingList() {
  return (
    <ul className="mx-auto max-w-lg divide-y divide-border border-t border-border">
      {talks.map((talk) => {
        const [community, title] = talk.title.split(" — ");
        return (
          <li
            key={talk.image}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 sm:py-5"
          >
            <div className="min-w-0">
              <h3 className="text-sm leading-snug">{title}</h3>
              <p className="text-sm text-muted-foreground">{community}</p>
            </div>
            <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {talk.date}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
