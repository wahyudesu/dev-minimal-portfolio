import { useEffect, useState } from "react";

import { SectionHeading } from "@/components/blocks";
import BounceCards from "@/components/bounce-cards";
import { sections, talks } from "@/data/portfolio";

/** Poster rows scale down on phones; 7 cards at desktop spread won't fit 360px. */
function useCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 40rem)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return compact;
}

export function ExperienceFan() {
  const compact = useCompact();
  const cardSize = compact ? 132 : 195;
  // Mobile: split into two rows (first row capped at 5) so the fan isn't cramped.
  const rows = compact
    ? [
        talks.slice(0, Math.min(5, Math.ceil(talks.length / 2))),
        talks.slice(Math.min(5, Math.ceil(talks.length / 2))),
      ]
    : [talks];
  const rowDelay = compact
    ? [0.2, 0.2 + Math.min(5, Math.ceil(talks.length / 2)) * 0.28]
    : [0.2];
  return (
    <section
      id="experience"
      aria-label={sections.experience.title}
      className="relative"
    >
      <div className="">
        <SectionHeading title={sections.experience.title} />
      </div>
      <div className="-mx-5 flex touch-pan-y flex-col items-center gap-2 overflow-x-auto [overflow-y:clip] pb-14 sm:-mx-8 sm:flex-row sm:justify-center sm:gap-0 sm:pb-16">
        {rows.map((row, r) => (
          <BounceCards
            key={r}
            images={row.map((talk) => ({
              src: talk.image,
              alt: talk.title,
              aspect: talk.aspect,
            }))}
            containerWidth={compact ? 340 : 500}
            containerHeight={compact ? 150 : 320}
            cardSize={cardSize}
            spread={compact ? 52 : 78}
            rotation={compact ? 8 : 15}
            arc={compact ? 22 : 60}
            pushDistance={0}
            hoverScale={1}
            bounciness={0}
            animationDelay={rowDelay[r]}
            animationStagger={0.28}
            borderWidth={compact ? 3 : 4}
            radius={compact ? 16 : 25}
            shadow
            enableHover
            onCardClick={(i) => window.open(row[i].href, "_blank", "noopener")}
          />
        ))}
      </div>
      <p className="absolute bottom-1.5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/85 px-4 py-1.5 text-sm backdrop-blur-sm">
        <span className="font-semibold tabular-nums">{talks.length}+</span>{" "}
        <span className="text-muted-foreground">speaking events</span>
      </p>
      <p className="sr-only">{talks.map((talk) => talk.title).join(". ")}</p>
    </section>
  );
}
