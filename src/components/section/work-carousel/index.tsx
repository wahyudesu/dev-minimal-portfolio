import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FALLBACK_TINT, sections } from "@/data/portfolio";
import type { WorkItem } from "@/server/work";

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
          <div className="relative aspect-4/3 w-40 overflow-hidden rounded-xl border border-white/25 sm:w-52">
            <img
              src={item.image}
              alt={item.title}
              draggable={false}
              loading="lazy"
              className="size-full object-cover"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
            />
          </div>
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
        <div className="mt-4 flex justify-end gap-2">
          <CarouselPrevious className="static inset-auto translate-0 rotate-0" />
          <CarouselNext className="static inset-auto translate-0 rotate-0" />
        </div>
      </Carousel>
    </section>
  );
}
