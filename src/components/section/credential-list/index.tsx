import { ArrowUpRight } from "lucide-react";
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
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type Credential, credentials, sections } from "@/data/portfolio";

/** Two certificates per view; older ones live on LinkedIn. */
const MAX_CREDENTIALS = 5;

function CredentialCard({ credential }: { credential: Credential }) {
  return (
    <Card size="sm" className="h-full gap-0">
      <div className="bg-muted px-3 pt-3">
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
    <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
      <Button
        variant="outline"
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

  return (
    <section
      id="credentials"
      aria-label={sections.credentials.title}
      className="mt-16 sm:mt-24"
    >
      <SectionHeading title={sections.credentials.title} />
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent>
          {items.map((credential) => (
            <CarouselItem
              key={credential.title}
              className="basis-full sm:basis-1/2"
            >
              <CredentialCard credential={credential} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CredentialControls />
      </Carousel>
    </section>
  );
}
