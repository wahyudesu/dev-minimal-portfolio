import type { ReactElement } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/** Hover/focus tooltip that explains what a header icon button does. */
export function HelpPopover({
  title,
  description,
  align = "end",
  children,
}: {
  title: string;
  description?: string;
  align?: "start" | "end";
  children: ReactElement;
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent align={align}>
        <span className="block text-xs font-semibold whitespace-nowrap">
          {title}
        </span>
        {description && (
          <span className="block text-xs whitespace-nowrap text-muted-foreground">
            {description}
          </span>
        )}
      </TooltipContent>
    </Tooltip>
  );
}
