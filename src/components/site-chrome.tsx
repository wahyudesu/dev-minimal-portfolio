import { HeaderPanels } from "@/components/side-panels";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";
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

export function SiteHeader() {
  return (
    <header className="bg-background">
      <div className="page-width flex h-16 items-center sm:h-20">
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
        <p className="text-xs text-muted-foreground">
          Last updated {credits.lastUpdated}
        </p>
      </div>
    </footer>
  );
}
