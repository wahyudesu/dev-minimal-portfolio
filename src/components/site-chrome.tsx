import { HeaderPanels } from "@/components/side-panels";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { HelpPopover } from "@/components/ui/help-popover";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";
import { profile } from "@/data/portfolio";

/** Light is the default; the saved preference is owned by next-themes. */
export function ThemeToggle() {
  return (
    <HelpPopover
      title="Theme"
      description="Switch between light and dark mode."
    >
      <AnimatedThemeToggler className="size-8 p-0 text-muted-foreground hover:bg-muted hover:text-foreground" />
    </HelpPopover>
  );
}

export function SiteHeader() {
  return (
    <header className="bg-background">
      <div className="page-width flex h-20 items-center">
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <HeaderPanels />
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
      <div className="page-width flex flex-wrap items-end justify-between gap-2 py-12 sm:py-16">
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
