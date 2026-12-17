"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type ScrollTarget = HTMLElement | Window;

function findScrollTarget(): ScrollTarget {
  const root = document.querySelector<HTMLElement>("[data-scroll-root]");
  if (root) {
    const overflowY = getComputedStyle(root).overflowY;
    if (
      /(auto|scroll)/.test(overflowY) &&
      root.scrollHeight > root.clientHeight + 1
    ) {
      return root;
    }
  }
  return window;
}

export function BackToTop({ className }: { className?: string }) {
  function scrollToTop() {
    const target = findScrollTarget();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        "rounded-full bg-background/90 shadow-md backdrop-blur hover:bg-muted",
        className,
      )}
    >
      <ArrowUp className="size-4" />
    </Button>
  );
}
