import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/side-panels";
import { CornerDownRight } from "lucide-react";
import { quickSuggestions } from "@/data/portfolio";

export function SuggestionBar() {
  const { ask } = useSidebar();

  return (
    <div
      aria-label="Suggestions"
      className="scrollbar-none mt-10 flex gap-2 overflow-x-auto overscroll-x-contain pb-1.5 sm:mt-16"
    >
      {quickSuggestions.map((suggestion) => (
        <Button
          key={suggestion}
          variant="outline"
          size="sm"
          className="shrink-0"
          onClick={() => ask(suggestion)}
        >
          <CornerDownRight className="size-3 text-muted-foreground" />
          {suggestion}
        </Button>
      ))}
    </div>
  );
}
