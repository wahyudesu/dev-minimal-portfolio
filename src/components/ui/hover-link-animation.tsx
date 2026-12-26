import type * as React from "react";

import { cn } from "@/lib/cn";

interface HighlightHoverProps
  extends Omit<React.ComponentPropsWithoutRef<"a">, "color"> {
  as?: React.ElementType;
  highlightColor: string;
  barThickness?: number; // ratio relative to font size
  gapRatio?: number; // vertical gap relative to font size
  duration?: number; // highlight open/close duration in ms
}

/**
 * Inline link whose underline grows into a full highlight on hover/focus.
 * The bar paints with the link's current text colour; `highlightColor` is the
 * colour text flips to while the bar is open.
 *
 * Text colour is a plain CSS transition (see the group-* utilities), so it
 * always returns to the inherited link colour instead of animating back to a
 * captured `currentColor`. The bar animates its height with CSS.
 */
export const Component = ({
  children,
  as: Tag = "span",
  className,
  highlightColor,
  barThickness = 0.06,
  gapRatio = 0.04,
  duration = 300,
  ...rest
}: HighlightHoverProps) => {
  return (
    <Tag
      className={cn("group/hh relative inline-block cursor-pointer", className)}
      style={
        {
          "--hh-bar": `${barThickness}em`,
          "--hh-gap": `${gapRatio}em`,
          "--hh-highlight": highlightColor,
          "--hh-dur": `${duration}ms`,
        } as React.CSSProperties
      }
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute bottom-[calc(-1*var(--hh-gap))] left-0 h-full w-full origin-bottom scale-y-0 bg-current opacity-0 transition-[transform,opacity] duration-[var(--hh-dur)] ease-out group-hover/hh:scale-y-100 group-hover/hh:opacity-100 group-focus/hh:scale-y-100 group-focus/hh:opacity-100 motion-reduce:transition-none"
      />
      <span className="relative underline decoration-dotted decoration-1 underline-offset-[3px] transition-[color,text-decoration-color] duration-200 ease-out group-hover/hh:[color:var(--hh-highlight)] group-hover/hh:decoration-transparent group-focus/hh:[color:var(--hh-highlight)] group-focus/hh:decoration-transparent">
        {children}
      </span>
    </Tag>
  );
};
