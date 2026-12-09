import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/blocks";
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
} from "@/components/ui/carousel";
import { type Credential, credentials, sections } from "@/data/portfolio";

/** Two certificates per view; older ones live on LinkedIn. */
const MAX_CREDENTIALS = 5;

function CredentialCard({ credential }: { credential: Credential }) {
  return (
    <Card size="sm" className="h-full gap-0 bg-muted">
      <div className="px-3 pt-3">
        <img
          src={credential.image}
          alt={`${credential.title} certificate — ${credential.issuer}`}
          width={credential.width}
          height={credential.height}
          loading="lazy"
          decoding="async"
          className="aspect-16/10 w-full rounded-lg object-contain"
        />
      </div>
      <CardContent className="bg-muted py-2">
        <CardTitle>{credential.title}</CardTitle>
        <CardDescription>{credential.issuer}</CardDescription>
      </CardContent>
      <CardFooter className="bg-muted border-none justify-end">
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

function CredentialControls() {
  return (
    <div className="mt-6 flex justify-end">
      <Button
        variant="ghost"
        size="sm"
        render={
          <a
            href={sections.credentials.more.href}
            target="_blank"
            rel="noreferrer"
          />
        }
      >
        {sections.credentials.more.label}
        <ArrowUpRight />
      </Button>
    </div>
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
      className="mt-16 sm:mt-24"
    >
      <SectionHeading title={sections.credentials.title} />
      <Carousel opts={{ align: "start" }} setApi={setApi} className="w-full">
        <div
          className={cn(
            canScrollNext &&
              "[mask-image:linear-gradient(to_right,#000_calc(100%_-_1.5rem),transparent)] [-webkit-mask-image:linear-gradient(to_right,#000_calc(100%_-_1.5rem),transparent)]",
          )}
        >
          <CarouselContent className="sm:-ml-8">
            {items.map((credential) => (
              <CarouselItem
                key={credential.title}
                className="basis-[88%] sm:basis-[48%] sm:pl-8"
              >
                <CredentialCard credential={credential} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </div>
        <CredentialControls />
      </Carousel>
    </section>
  );
}
