import { cn } from "cn";
import { useState } from "react";
import type { Collaboration, Company } from "@/data/portfolio";

type BrandMarkSize = "xs" | "sm" | "md" | "lg";

const sizes: Record<
  BrandMarkSize,
  { box: string; text: string; logo: string }
> = {
  xs: { box: "size-4 rounded", text: "text-[9px]", logo: "size-3" },
  sm: { box: "size-5 rounded-md", text: "text-[10px]", logo: "size-4" },
  md: { box: "size-7 rounded-lg", text: "text-xs", logo: "size-5" },
  lg: { box: "size-10 rounded-xl", text: "text-sm", logo: "size-7" },
};

/** Brand name with its mark, as one link to the brand's site. */
export function BrandLink({
  brand,
  size = "sm",
  className,
}: {
  brand: Company | Collaboration;
  size?: BrandMarkSize;
  className?: string;
}) {
  return (
    <a
      href={"url" in brand ? brand.url : brand.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex min-h-6 w-fit items-center gap-1.5 py-0.5 text-sm font-medium text-foreground transition-colors hover:opacity-80",
        className,
      )}
    >
      <BrandMark brand={brand} size={size} />
      {brand.name}
    </a>
  );
}

/** Real logo when the brand publishes one; a lettermark otherwise. */
export function BrandMark({
  brand,
  size = "md",
}: {
  brand:
    | Pick<Company, "logo" | "initial" | "tint">
    | Pick<Collaboration, "logo" | "name">;
  size?: BrandMarkSize;
}) {
  const sizeClass = sizes[size];
  const initial = "initial" in brand ? brand.initial : brand.name.slice(0, 1);
  const tint = "tint" in brand ? brand.tint : "oklch(0.55 0.02 255)";
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(brand.logo) && !failed;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden",
        sizeClass.box,
        showLogo ? "bg-card ring-1 ring-border" : "font-semibold text-white/95",
      )}
      style={showLogo ? undefined : { backgroundColor: tint }}
      aria-hidden
    >
      {showLogo ? (
        <img
          src={brand.logo}
          alt=""
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className={cn("object-contain", sizeClass.logo)}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={sizeClass.text}>{initial}</span>
      )}
    </span>
  );
}
