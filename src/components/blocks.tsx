import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

/* ---------- Section title: small label left, optional "more" link right ---------- */

export function SectionTitle({
  title,
  more,
  badge,
}: {
  title: string;
  more?: { label: string; href: string };
  badge?: ReactNode;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 sm:mb-4 sm:gap-x-4 sm:gap-y-1">
      <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        {title}
        {badge}
      </h2>
      {more && (
        <Button
          variant="ghost"
          size="sm"
          className="h-7 shrink-0 px-2 text-xs sm:h-8 sm:px-3 sm:text-sm"
          render={<a href={more.href} target="_blank" rel="noreferrer" />}
        >
          {more.label}
          <ArrowUpRight />
        </Button>
      )}
    </div>
  );
}

/* ---------- Section heading: big title left, copy + CTA right ---------- */

export function SectionHeading({
  title,
  description,
  cta,
  badge,
}: {
  title: string;
  description?: string;
  cta?: { label: string; href: string };
  badge?: ReactNode;
}) {
  return (
    <div
      className={
        description
          ? "mb-6 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-end sm:gap-10"
          : "mb-6"
      }
    >
      <h2 className="flex items-center gap-3 font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
        {title}
        {badge}
      </h2>
      {description && (
        <div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
            {description}
          </p>
          {cta && (
            <a
              href={cta.href}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {cta.label}
              <ArrowRight className="size-4" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
