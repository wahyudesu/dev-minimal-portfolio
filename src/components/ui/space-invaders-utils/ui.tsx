"use client";

import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SpaceInvadersPhase } from "./types";

export function SpaceInvadersUI({
  state,
  score,
  onStart,
  onResume,
}: {
  state: SpaceInvadersPhase;
  score: number;
  onStart: () => void;
  onResume: () => void;
}) {
  const playing = state === "playing";
  const paused = state === "paused";

  return (
    <div className="flex w-full items-center justify-between gap-2 border-t border-border px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
      <span className="min-w-0 truncate">
        {playing || paused
          ? `Score ${score.toLocaleString()}`
          : "← → move · space fire"}
      </span>

      {playing ? (
        <Button
          variant="outline"
          size="xs"
          onClick={onResume}
          aria-label="Pause game"
        >
          <Pause className="size-3" />
          Pause
        </Button>
      ) : paused ? (
        <Button
          variant="outline"
          size="xs"
          onClick={onResume}
          aria-label="Resume game"
        >
          <Play className="size-3" />
          Resume
        </Button>
      ) : (
        <Button size="xs" onClick={onStart} aria-label="Start game">
          <Play className="size-3" />
          {state === "gameOver" ? "Restart" : "Play"}
        </Button>
      )}
    </div>
  );
}
