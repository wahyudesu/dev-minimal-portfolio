import { Separator } from "@/components/ui/separator";
import { talks } from "@/data/portfolio";

/** Non-clickable rundown of the talks shown in the poster fan above. */
export function SpeakingList() {
  return (
    <ul className="mx-auto max-w-lg border-t border-border">
      {talks.map((talk, index) => (
        <li key={talk.image}>
          {index > 0 && <Separator />}
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 sm:py-5">
            <div className="min-w-0">
              <h3 className="text-sm leading-snug">{talk.title}</h3>
              <p className="text-sm text-muted-foreground">{talk.community}</p>
            </div>
            <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
              {talk.date}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
