import { SectionTitle } from "@/components/blocks";
import BounceCards from "@/components/bounce-cards";
import { sections, type Talk, talks } from "@/data/portfolio";

function TalkPoster({ talk }: { talk: Talk }) {
  return (
    <img
      src={talk.image}
      srcSet={talk.srcSet}
      sizes="(max-width: 40rem) 55vw, 220px"
      alt={`${talk.community} — ${talk.title}`}
      loading="lazy"
      style={{ aspectRatio: talk.aspect }}
      className="h-auto w-full max-w-[220px] rounded-2xl border-[3px] border-(--speaking-card-border) object-cover shadow-[0_1px_2px_rgba(0,0,0,0.12),0_6px_16px_-5px_rgba(0,0,0,0.3)]"
    />
  );
}

export function ExperienceFan() {
  return (
    <section
      id="experience"
      aria-label={sections.experience.title}
      className="relative mt-12 sm:mt-24"
    >
      <SectionTitle title={sections.experience.title} />
      {/* Mobile: one poster per swipe. Rendered with CSS so the wide fan never paints on small screens. */}
      <div className="-mx-5 flex snap-x snap-mandatory overflow-x-auto px-3 pt-3 pb-5 sm:hidden">
        {talks.map((talk) =>
          talk.href ? (
            <a
              key={talk.image}
              href={talk.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-[55%] shrink-0 snap-center items-center justify-center px-1.5"
            >
              <TalkPoster talk={talk} />
            </a>
          ) : (
            <div
              key={talk.image}
              className="flex w-[55%] shrink-0 snap-center items-center justify-center px-1.5"
            >
              <TalkPoster talk={talk} />
            </div>
          ),
        )}
      </div>
      <div className="hidden touch-pan-y justify-center overflow-x-clip pb-16 sm:mx-[calc(50%_-_50cqw)] sm:flex sm:w-[100cqw]">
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
      <p className="mx-auto mt-0 w-fit rounded-full border border-border bg-background/85 px-3 py-1 text-xs backdrop-blur-sm sm:absolute sm:bottom-1.5 sm:left-1/2 sm:z-10 sm:mx-0 sm:mt-0 sm:-translate-x-1/2 sm:px-4 sm:py-1.5 sm:text-sm">
        <span className="font-semibold tabular-nums">{talks.length}+</span>{" "}
        <span className="text-muted-foreground">speaking events</span>
      </p>
      <p className="sr-only">
        {talks.map((talk) => `${talk.community} — ${talk.title}`).join(". ")}
      </p>
    </section>
  );
}
