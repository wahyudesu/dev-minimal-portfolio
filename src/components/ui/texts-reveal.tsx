"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import { cn } from "@/lib/cn";

type TextsRevealProps = Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode;
  /** Base delay before the first line starts rising. */
  delay?: number;
};

/**
 * transitions.dev "Texts reveal": lines tagged `.t-stagger-line` rise with a
 * blurred stagger once `.is-shown` is added on mount. Timing, distance and
 * blur come from the `--stagger-*` tokens in app.css.
 */
export function TextsReveal({
  children,
  className,
  delay = 0,
  style,
  ...props
}: TextsRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.classList.remove("is-shown");
    void node.offsetHeight;
    node.classList.add("is-shown");
  }, []);

  return (
    <div
      ref={ref}
      className={cn("t-stagger", className)}
      style={
        {
          "--stagger-base-delay": `${delay}ms`,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}
