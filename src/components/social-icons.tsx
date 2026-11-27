import { cn } from "cn";
import { socialIcons } from "@/lib/social-icons";
import type { SocialIconName } from "@/data/portfolio";

/** Renders one platform's brand mark in the current text colour. */
export function SocialGlyph({
  name,
  className,
}: {
  name: SocialIconName;
  className?: string;
}) {
  const icon = socialIcons[name];
  const classes = cn("size-[18px] shrink-0", className);
  if ("path" in icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        focusable="false"
        className={classes}
        fill="currentColor"
      >
        <path d={icon.path} />
      </svg>
    );
  }
  const Icon = icon.Icon;
  return <Icon className={classes} strokeWidth={1.8} aria-hidden />;
}
