import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionTitle } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { type Credential, credentials, sections } from "@/data/portfolio";

/** Two certificates per view; older ones live on LinkedIn. */
const MAX_CREDENTIALS = 5;

function CredentialCard({ credential }: { credential: Credential }) {
  return (
    <Card size="sm" className="h-full w-fit max-w-full gap-0 bg-muted">
      <div className="flex h-40 items-center justify-center px-3 pt-3 sm:h-40">
        <img
          src={credential.image}
          srcSet={credential.srcSet}
          sizes="(max-width: 640px) 280px, 460px"
          alt={`${credential.title} certificate — ${credential.issuer}`}
          width={credential.width}
          height={credential.height}
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-full rounded-lg object-contain"
        />
      </div>
      <CardContent className="w-0 min-w-full bg-muted py-2">
        <CardTitle>{credential.title}</CardTitle>
        <CardDescription>{credential.issuer}</CardDescription>
      </CardContent>
      <CardFooter className="mt-auto w-0 min-w-full justify-end border-none bg-muted">
        {credential.href ? (
          <Button
            variant="outline"
            size="sm"
            render={
              <a href={credential.href} target="_blank" rel="noreferrer" />
            }
          >
            Verify
            <ArrowUpRight />
            <span className="sr-only"> {credential.title}</span>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}

export function CredentialList() {
  const items = credentials.slice(0, MAX_CREDENTIALS);
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const update = () => setCanScrollNext(api.canScrollNext());
    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section
      id="credentials"
      aria-label={sections.credentials.title}
      className="mt-12 sm:mt-24"
    >
      <SectionTitle
        title={sections.credentials.title}
        more={sections.credentials.more}
      />
      <Carousel opts={{ align: "start" }} setApi={setApi} className="w-full">
        <div
          className={cn(
            canScrollNext &&
              "[mask-image:linear-gradient(to_right,#000_calc(100%_-_1.5rem),transparent)] [-webkit-mask-image:linear-gradient(to_right,#000_calc(100%_-_1.5rem),transparent)]",
          )}
        >
          <CarouselContent className="-ml-3 sm:-ml-4">
            {items.map((credential) => (
              <CarouselItem
                key={credential.title}
                className="basis-auto pl-3 sm:pl-4"
              >
                <CredentialCard credential={credential} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
        <div className="mt-3 flex justify-end gap-2 sm:mt-4">
          <CarouselPrevious className="static my-0 translate-x-0" />
          <CarouselNext className="static my-0 translate-x-0" />
        </div>
      </Carousel>
    </section>
  );
}
