import {
  domAnimation,
  LazyMotion,
  useReducedMotion,
  type ValueAnimationTransition,
} from "motion/react";
import * as m from "motion/react-m";
import type * as React from "react";
import { useMemo } from "react";

import { cn } from "@/lib/cn";

interface HighlightHoverProps
  extends Omit<React.ComponentPropsWithoutRef<"a">, "color"> {
  as?: React.ElementType;
  effect?: ValueAnimationTransition;
  highlightColor: string;
  barThickness?: number; // ratio relative to font size
  gapRatio?: number; // vertical gap relative to font size
}

/**
 * Inline link whose underline grows into a full highlight on hover/focus.
 * The bar paints with the link's current text colour; `highlightColor` is the
 * colour text flips to while the bar is open.
 *
 * Text colour is a plain CSS transition (see the group-* utilities), so it
 * always returns to the inherited link colour instead of animating back to a
 * captured `currentColor`. The bar keeps the spring for its height.
 */
export const Component = ({
  children,
  as: Tag = "span",
  className,
  effect = { type: "spring", stiffness: 260, damping: 24 },
  highlightColor,
  barThickness = 0.06,
  gapRatio = 0.04,
  ...rest
}: HighlightHoverProps) => {
  const MotionTag = useMemo(() => m.create(Tag), [Tag]);
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0 } : effect;

  const barAnim = {
    rest: { height: "var(--hh-bar)" },
    hover: { height: "100%", transition },
  };

  return (
    <LazyMotion features={domAnimation}>
      <MotionTag
        whileHover="hover"
        whileFocus="hover"
        className={cn(
          "group/hh relative inline-block cursor-pointer",
          className,
        )}
        style={
          {
            "--hh-bar": `${barThickness}em`,
            "--hh-gap": `${gapRatio}em`,
            "--hh-highlight": highlightColor,
          } as React.CSSProperties
        }
        {...rest}
      >
        <m.span
          aria-hidden="true"
          variants={barAnim}
          className="absolute left-0 w-full bg-current opacity-60 transition-opacity duration-200 ease-out group-hover/hh:opacity-100 group-focus/hh:opacity-100"
          style={{
            height: "var(--hh-bar)",
            bottom: "calc(-1 * var(--hh-gap))",
          }}
        />
        <span className="relative transition-colors duration-200 ease-out group-hover/hh:[color:var(--hh-highlight)] group-focus/hh:[color:var(--hh-highlight)]">
          {children}
        </span>
      </MotionTag>
    </LazyMotion>
  );
};
