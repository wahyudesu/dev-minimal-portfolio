import { Check, Copy } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Component as HoverLink } from "@/components/ui/hover-link-animation";

export function EmailHoverLink({
  label,
  href,
  className = "text-foreground",
}: {
  label: string;
  href: string;
  className?: string;
}) {
  const email = href.replace(/^mailto:/, "");
  const [copied, setCopied] = useState(false);
  const resetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (resetTimeout.current) clearTimeout(resetTimeout.current);
      resetTimeout.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <HoverCard>
      <HoverCardTrigger
        render={
          <HoverLink
            as="a"
            href={href}
            highlightColor="var(--background)"
            className={className}
          >
            {label}
          </HoverLink>
        }
      />
      <HoverCardContent
        align="start"
        sideOffset={6}
        className="w-auto px-3 py-2 text-xs"
      >
        <div className="flex items-center justify-center gap-1.5">
          <span className="text-center whitespace-nowrap">
            {copied ? "Copied" : email}
          </span>
          <Button
            variant="outline"
            size="icon-xs"
            type="button"
            aria-label={copied ? "Copied" : "Copy email"}
            onClick={() => void copyEmail()}
          >
            {copied ? <Check className="text-success" /> : <Copy />}
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
