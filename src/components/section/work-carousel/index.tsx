import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { sections, workItems } from "@/data/portfolio";

export function WorkCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  React.useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="work" aria-label={sections.work.title} className="pb-4">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", dragFree: true }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 py-2 sm:-ml-6">
          {workItems.map((item) => (
            <CarouselItem key={item.slug} className="basis-auto pl-4 sm:pl-6">
              <Link
                to="/work/$slug"
                params={{ slug: item.slug }}
                aria-label={`Open ${item.title}`}
                draggable={false}
                className="group relative flex h-[26rem] w-[18rem] flex-col justify-between overflow-hidden rounded-2xl border border-border text-left shadow-sm transition-transform duration-300 select-none hover:-translate-y-1 sm:h-[30rem] sm:w-[21rem]"
              >
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: item.color }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/25" />
                <div className="relative z-10 p-6 text-white [text-shadow:0_1px_16px_rgba(0,0,0,0.55)] sm:p-8">
                  <h3 className="max-w-[15rem] text-2xl font-medium leading-tight tracking-tight sm:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 max-w-[16rem] text-sm leading-relaxed text-white/85 sm:max-w-[18rem]">
                    {item.blurb}
                  </p>
                  {item.tags?.length ? (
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
                <div className="relative z-10 flex items-end justify-end p-6 sm:p-8">
                  <span className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-colors group-hover:bg-primary/90">
                    Read case study
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mt-5 flex items-center justify-end gap-2">
        <span className="mr-2 text-xs tabular-nums text-muted-foreground">
          {String(workItems.length).padStart(2, "0")} projects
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
    </section>
  );
}
