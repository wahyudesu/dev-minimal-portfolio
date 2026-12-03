import { cn } from "cn";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Collaboration, Company } from "@/data/portfolio";

type BrandMarkSize = "xs" | "sm" | "md" | "lg";

const sizes: Record<BrandMarkSize, { box: string; text: string }> = {
  xs: { box: "size-4", text: "text-[9px]" },
  sm: { box: "size-5", text: "text-[10px]" },
  md: { box: "size-7", text: "text-xs" },
  lg: { box: "size-10", text: "text-sm" },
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
    <span className="inline-flex shrink-0">
      <Avatar className={cn("rounded-[inherit]", sizeClass.box)}>
        {showLogo ? (
          <AvatarImage
            src={brand.logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="object-contain"
            onError={() => setFailed(true)}
          />
        ) : null}
        <AvatarFallback
          className={cn("font-semibold text-white/95", sizeClass.text)}
          style={{ backgroundColor: tint }}
        >
          {initial}
        </AvatarFallback>
      </Avatar>
    </span>
  );
}
