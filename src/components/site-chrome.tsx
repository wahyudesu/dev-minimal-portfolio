import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { AsciiFire } from "@/components/ascii-fire";
import { ASK_AI_PROMPT, AskAIPanel } from "@/components/ask-ai";
import { BackToTop } from "@/components/back-to-top";
import { HeaderPanels, useSidebar } from "@/components/side-panels";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";
import { LiveOrb } from "@/components/ui/live-orb";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { profile } from "@/data/portfolio";

/** Light is the default; the saved preference is owned by next-themes. */
export function ThemeToggle() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <AnimatedThemeToggler className="size-8 rounded-full bg-muted p-0 text-foreground hover:bg-muted/80" />
        }
      />
      <TooltipContent>Switch between light and dark mode</TooltipContent>
    </Tooltip>
  );
}

/** Discoverable hint for the "/" shortcut that opens the dock. */
function DockHint() {
  const { toggle } = useSidebar();
  return (
    <button
      type="button"
      onClick={() => toggle("chat")}
      aria-keyshortcuts="/"
      className="hidden items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex"
    >
      Press
      <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1 font-sans text-[11px] font-medium text-foreground">
        /
      </kbd>
      to open the dock
      <span aria-hidden>·</span>
      <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1 font-sans text-[11px] font-medium text-foreground">
        ?
      </kbd>
      for shortcuts
    </button>
  );
}

/** Orb mascot: a click opens the Ask AI prompt launcher. */
function AiOrb() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  // The orb only surfaces once the intro photo has slid under the header,
  // so the photo reads as turning into it instead of two faces stacking up.
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector<HTMLElement>("[data-orb-anchor]");
    if (!anchor) {
      setRevealed(true);
      return;
    }
    const header = rootRef.current?.closest("header");
    const observer = new IntersectionObserver(
      ([entry]) => setRevealed(!entry.isIntersecting),
      { rootMargin: `-${header?.offsetHeight ?? 0}px 0px 0px 0px` },
    );
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed) setOpen(false);
  }, [revealed]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <div
        inert={!revealed}
        aria-hidden={!revealed}
        className={cn(
          "transition-[opacity,scale] duration-500 [transition-timing-function:var(--ease-out-strong)] motion-reduce:transition-none",
          revealed ? "scale-100 opacity-100" : "scale-90 opacity-0",
        )}
      >
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Ask an AI about Wahyu"
          aria-haspopup="dialog"
          aria-expanded={open}
          title="Ask an AI about me"
          className="-m-1.5 flex cursor-pointer items-center rounded-full p-1.5 outline-none transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
        >
          <LiveOrb size={28} className="opacity-70" />
        </button>
      </div>

      <AskAIPanel open={open} prompt={ASK_AI_PROMPT} />
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      {/* Mirrors the bottom viewport blur so content melts into the header. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 backdrop-blur-[6px] sm:h-36"
        style={{
          backgroundImage:
            "linear-gradient(to bottom in oklab, var(--background) 0%, var(--background) 45%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom in oklab, black 0%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom in oklab, black 0%, black 40%, transparent 100%)",
        }}
      />
      <div className="page-width relative flex h-16 items-center sm:h-20">
        <AiOrb />
        <div className="ml-auto flex items-center gap-1">
          <TooltipProvider>
            <ThemeToggle />
            <HeaderPanels />
          </TooltipProvider>
        </div>
      </div>
    </header>
  );
}

/** Credits on the left, last-updated date on the right. */
export function SiteFooter() {
  const { credits } = profile;
  return (
    <footer className="bg-background">
      <div className="page-width relative flex flex-col items-start gap-1.5 py-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-2 sm:py-16">
        <p className="text-sm text-muted-foreground">
          {credits.label}{" "}
          {credits.tools.map((tool, index) => (
            <span key={tool.label}>
              {index > 0 &&
                (index === credits.tools.length - 1 ? ", and " : ", ")}
              {tool.href ? (
                <HoverLink
                  as="a"
                  href={tool.href}
                  target="_blank"
                  rel="noreferrer"
                  highlightColor="var(--background)"
                  className="font-medium text-foreground"
                >
                  {tool.label}
                </HoverLink>
              ) : (
                <span className="font-medium text-foreground">
                  {tool.label}
                </span>
              )}
            </span>
          ))}
        </p>
        <div className="flex flex-col items-start gap-1 sm:items-end">
          <DockHint />
          <p className="text-xs text-muted-foreground">
            Last updated {credits.lastUpdated}
          </p>
        </div>
        <BackToTop className="absolute right-6 bottom-2 sm:right-8 sm:bottom-4" />
      </div>
      <AsciiFire />
    </footer>
  );
}
