import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import { FALLBACK_TINT, sections } from "@/data/portfolio";
import type { WorkItem } from "@/server/work";

function WorkCarouselControls({ count }: { count: number }) {
  const { api, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className="mt-5 flex items-center justify-end gap-2">
      <span className="mr-2 text-xs tabular-nums text-muted-foreground">
        {String(count).padStart(2, "0")} projects
      </span>
      <Button
        variant="outline"
        size="icon"
        aria-label="Previous work"
        title="Previous work"
        onClick={() => api?.scrollPrev()}
        disabled={!canScrollPrev}
      >
        <ArrowLeft />
      </Button>
      <Button
        variant="outline"
        size="icon"
        aria-label="Next work"
        title="Next work"
        onClick={() => api?.scrollNext()}
        disabled={!canScrollNext}
      >
        <ArrowRight />
      </Button>
    </div>
  );
}

function WorkCard({ item }: { item: WorkItem }) {
  const className =
    "group relative flex h-[27rem] w-[18rem] flex-col overflow-hidden rounded-2xl text-left shadow-sm transition-transform duration-300 select-none hover:-translate-y-1 sm:h-[31rem] sm:w-[21rem]";

  const content = (
    <>
      <div className="p-5 sm:p-7">
        <p className="text-xs font-semibold tracking-[0.14em] text-white/85 uppercase">
          {item.company}
        </p>
        <h3 className="mt-2 line-clamp-2 text-2xl font-medium leading-tight tracking-tight text-white sm:text-[1.75rem]">
          {item.title}
        </h3>
        {item.description ? (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/85">
            {item.description}
          </p>
        ) : null}
        {item.tags.length ? (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/30 px-2.5 py-0.5 text-xs text-white/85"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="mt-auto flex flex-col items-start gap-3 p-5 pt-0 sm:p-7 sm:pt-0">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            draggable={false}
            loading="lazy"
            className="aspect-4/3 w-40 rounded-xl border border-white/25 object-cover sm:w-52"
          />
        ) : (
          <div
            className="aspect-4/3 w-40 rounded-xl border border-white/25 sm:w-52"
            style={{ backgroundColor: FALLBACK_TINT }}
            aria-hidden
          />
        )}
        <span className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-colors group-hover:bg-primary/90">
          Read case study
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        aria-label={`Open ${item.title}`}
        draggable={false}
        className={className}
        style={{ backgroundColor: item.tint ?? FALLBACK_TINT }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      to="/work/$slug"
      params={{ slug: item.slug }}
      aria-label={`Open ${item.title}`}
      draggable={false}
      className={className}
      style={{ backgroundColor: item.tint ?? FALLBACK_TINT }}
    >
      {content}
    </Link>
  );
}

export function WorkCarousel({ items }: { items: WorkItem[] }) {
  return (
    <section id="work" aria-label={sections.work.title} className="pb-4">
      <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
        <CarouselContent className="-ml-4 py-2 sm:-ml-6">
          {items.map((item) => (
            <CarouselItem key={item.slug} className="basis-auto pl-4 sm:pl-6">
              <WorkCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <WorkCarouselControls count={items.length} />
      </Carousel>
    </section>
  );
}
