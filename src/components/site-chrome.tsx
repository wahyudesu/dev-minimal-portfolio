import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
          <AnimatedThemeToggler className="size-8 p-0 text-foreground hover:bg-muted" />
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
    </button>
  );
}

/** Orb mascot: a click reveals a quick intro that opens the AI chat. */
function AiOrb() {
  const { open: dockOpen, active, toggle } = useSidebar();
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

  function openChat() {
    setOpen(false);
    if (!(dockOpen && active === "chat")) toggle("chat");
  }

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
          onClick={() => setOpen(true)}
          aria-label="Chat with Wahyu's AI twin"
          aria-haspopup="dialog"
          aria-expanded={open}
          title="Ask my AI twin"
          className="-m-1.5 flex cursor-pointer items-center rounded-full p-1.5 outline-none transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
        >
          <LiveOrb size={28} className="opacity-70" />
        </button>
      </div>

      <div
        role="dialog"
        aria-label="Wahyu's AI twin"
        inert={!open}
        className={cn(
          "absolute top-full left-0 z-50 mt-2 w-64 origin-top-left rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-lg transition-all duration-200 motion-reduce:transition-none",
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1 scale-95 opacity-0",
        )}
      >
        <p className="text-sm font-semibold">Hi, I'm Wahyu's AI twin.</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Ask me anything — projects, stack, or whether he's open to work.
        </p>
        <button
          type="button"
          onClick={openChat}
          className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
        >
          Let's chat
          <ArrowUpRight className="size-3.5" />
        </button>
      </div>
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

/** Credits on the left, shortcut hint and last-updated date on the right. */
export function SiteFooter() {
  const { credits } = profile;
  return (
    <footer className="bg-background">
      <div className="page-width flex flex-col items-start gap-1.5 py-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-2 sm:py-16">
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
          <nav
            aria-label="Site links"
            className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"
          >
            <a
              href="/about"
              className="transition-colors hover:text-foreground"
            >
              About
            </a>
            <a
              href="/contact"
              className="transition-colors hover:text-foreground"
            >
              Contact
            </a>
            <a
              href="/privacy"
              className="transition-colors hover:text-foreground"
            >
              Privacy
            </a>
            <a
              href="/llms.txt"
              className="transition-colors hover:text-foreground"
            >
              llms.txt
            </a>
          </nav>
          <DockHint />
          <p className="text-xs text-muted-foreground">
            Last updated {credits.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
