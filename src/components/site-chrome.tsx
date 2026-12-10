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
        <LiveOrb size={28} className="opacity-70" />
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
          <DockHint />
          <p className="text-xs text-muted-foreground">
            Last updated {credits.lastUpdated}
          </p>
        </div>
      </div>
    </footer>
  );
}
