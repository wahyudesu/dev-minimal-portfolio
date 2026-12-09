import { useEffect, useState } from "react";

import { SectionTitle } from "@/components/blocks";
import BounceCards from "@/components/bounce-cards";
import { sections, type Talk, talks } from "@/data/portfolio";

/** Mobile swaps the fan for a one-poster-per-swipe carousel; the fan spread won't fit 360px. */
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

function TalkPoster({ talk }: { talk: Talk }) {
  return (
    <img
      src={talk.image}
      srcSet={talk.srcSet}
      sizes="(max-width: 40rem) 55vw, 220px"
      alt={`${talk.community} — ${talk.title}`}
      loading="lazy"
      style={{ aspectRatio: talk.aspect }}
      className="h-auto w-full max-w-[220px] rounded-2xl border-[3px] border-(--speaking-card-border) object-cover shadow-[0_1px_2px_rgba(0,0,0,0.12),0_10px_28px_-6px_rgba(0,0,0,0.32)]"
    />
  );
}

export function ExperienceFan() {
  const compact = useCompact();
  return (
    <section
      id="experience"
      aria-label={sections.experience.title}
      className="relative mt-16 sm:mt-24"
    >
      <SectionTitle title={sections.experience.title} />
      {compact ? (
        <div className="-mx-5 flex snap-x snap-mandatory overflow-x-auto pb-14 sm:-mx-8">
          {talks.map((talk) =>
            talk.href ? (
              <a
                key={talk.image}
                href={talk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-[55%] shrink-0 snap-center items-center justify-center px-3"
              >
                <TalkPoster talk={talk} />
              </a>
            ) : (
              <div
                key={talk.image}
                className="flex w-[55%] shrink-0 snap-center items-center justify-center px-3"
              >
                <TalkPoster talk={talk} />
              </div>
            ),
          )}
        </div>
      ) : (
        <div className="-mx-8 flex touch-pan-y justify-center overflow-x-clip pb-16">
          <BounceCards
            images={talks.map((talk) => ({
              src: talk.image,
              srcSet: talk.srcSet,
              alt: `${talk.community} — ${talk.title}`,
              aspect: talk.aspect,
            }))}
            sizes="175px"
            containerWidth={450}
            containerHeight={290}
            cardSize={175}
            spread={70}
            rotation={15}
            arc={54}
            pushDistance={0}
            hoverScale={1}
            bounciness={0}
            animationDelay={0.2}
            animationStagger={0.28}
            borderWidth={4}
            radius={22}
            shadow
            enableHover
            onCardClick={(i) => {
              const href = talks[i]?.href;
              if (href) window.open(href, "_blank", "noopener");
            }}
          />
        </div>
      )}
      <p className="absolute bottom-1.5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/85 px-4 py-1.5 text-sm backdrop-blur-sm">
        <span className="font-semibold tabular-nums">{talks.length}+</span>{" "}
        <span className="text-muted-foreground">speaking events</span>
      </p>
      <p className="sr-only">
        {talks.map((talk) => `${talk.community} — ${talk.title}`).join(". ")}
      </p>
    </section>
  );
}
