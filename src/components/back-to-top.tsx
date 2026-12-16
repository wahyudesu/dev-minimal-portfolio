"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSidebar } from "@/components/side-panels";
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

function atBottom(target: ScrollTarget): boolean {
  const threshold = 24;
  if (target instanceof Window) {
    return (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - threshold
    );
  }
  return (
    target.scrollTop + target.clientHeight >= target.scrollHeight - threshold
  );
}

/** Appears once the page reaches the bottom, scaling in from small to full. */
export function BackToTop() {
  const { open: sidebarOpen } = useSidebar();
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let target = findScrollTarget();
    const update = () => setVisible(atBottom(target));

    const onResize = () => {
      const next = findScrollTarget();
      if (next !== target) {
        target.removeEventListener("scroll", update);
        target = next;
        target.addEventListener("scroll", update, { passive: true });
      }
      update();
    };

    update();
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [mounted]);

  function scrollToTop() {
    const target = findScrollTarget();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    target.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  if (!mounted) return null;

  return createPortal(
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={cn(
        "fixed right-4 bottom-4 z-30 transition-[transform,opacity] duration-300 [transition-timing-function:var(--ease-out-strong)] motion-reduce:transition-none sm:right-6 sm:bottom-6",
        sidebarOpen && "sm:right-[calc(26rem+1.5rem)]",
        visible ? "scale-100 opacity-100" : "scale-0 opacity-0",
      )}
    >
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="rounded-full bg-background/90 shadow-md backdrop-blur hover:bg-muted"
      >
        <ArrowUp className="size-4" />
      </Button>
    </div>,
    document.body,
  );
}
