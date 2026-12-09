"use client";

import { cn } from "cn";
import * as React from "react";
import { CANVAS, DEFAULT_CONFIG } from "./space-invaders-utils/config";
import type { ResolvedColors } from "./space-invaders-utils/render";
import type {
  SpaceInvadersConfig,
  SpaceInvadersProps,
} from "./space-invaders-utils/types";
import { SpaceInvadersUI } from "./space-invaders-utils/ui";
import { useSpaceInvaders } from "./space-invaders-utils/use-space-invaders";
import {
  formatScore,
  mergeConfig,
  resolveCssColor,
} from "./space-invaders-utils/utils";

function resolveColors(
  config: SpaceInvadersConfig,
  el: HTMLElement,
): ResolvedColors {
  const c = config.colors;
  return {
    background: resolveCssColor(c.background, el),
    player: resolveCssColor(c.player, el),
    playerBullet: resolveCssColor(c.playerBullet, el),
    enemyBullet: resolveCssColor(c.enemyBullet, el),
    enemy: resolveCssColor(c.enemy, el),
    particle: resolveCssColor(c.particle, el),
    boss: resolveCssColor(c.boss, el),
    bossHit: resolveCssColor(c.bossHit, el),
    exhaust: [
      resolveCssColor(c.exhaust[0], el),
      resolveCssColor(c.exhaust[1], el),
      resolveCssColor(c.exhaust[2], el),
    ],
  };
}

const FALLBACK_COLORS: ResolvedColors = {
  background: "#000",
  player: "#fff",
  playerBullet: "#22c55e",
  enemyBullet: "#ef4444",
  enemy: "#9ca3af",
  particle: "#9ca3af",
  boss: "#dc2626",
  bossHit: "#fff",
  exhaust: ["#fde047", "#fb923c", "#ef4444"],
};

export function SpaceInvaders({
  config: configOverrides,
  showControls = true,
  onScoreChange,
  onStateChange,
  onGameEnd,
  className,
}: SpaceInvadersProps): React.ReactElement {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const colorsRef = React.useRef<ResolvedColors>(FALLBACK_COLORS);
  const [theme, setTheme] = React.useState("");

  const config = React.useMemo<SpaceInvadersConfig>(
    () => mergeConfig(DEFAULT_CONFIG, configOverrides),
    [configOverrides],
  );

  React.useEffect(() => {
    const html = document.documentElement;
    setTheme(html.className);
    const observer = new MutationObserver(() => setTheme(html.className));
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const getColors = React.useCallback(() => colorsRef.current, []);

  const { hud, start, togglePause, attachCanvas, redraw } = useSpaceInvaders({
    config,
    getColors,
    onScoreChange,
    onStateChange,
    onGameEnd,
  });

  React.useEffect(() => {
    attachCanvas(canvasRef.current);
    return () => attachCanvas(null);
  }, [attachCanvas]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // `theme` is read through the observer above; re-resolve on theme changes.
    void theme;
    colorsRef.current = resolveColors(config, canvas);
    redraw();
  }, [config, theme, redraw]);

  const showOverlay = hud.phase !== "playing";

  return (
    <div
      data-slot="space-invaders"
      data-state={hud.phase}
      className={cn(
        "flex w-full flex-col items-center bg-background",
        className,
      )}
    >
      <div
        className="relative w-full overflow-hidden bg-muted"
        style={{ aspectRatio: "3 / 5" }}
      >
        <canvas
          ref={canvasRef}
          width={CANVAS.width}
          height={CANVAS.height}
          className="block size-full"
          style={{ imageRendering: "pixelated", touchAction: "none" }}
          role="img"
          aria-label={`Space Invaders — ${
            hud.phase === "playing" ? `score ${hud.score}` : hud.phase
          }`}
        />

        {hud.phase !== "idle" && (
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-1.5 px-2.5 pt-2 font-mono text-[10px] whitespace-nowrap text-muted-foreground uppercase">
            <span>
              <span className="text-muted-foreground/40">[ </span>
              <span className="text-foreground">Lives</span>{" "}
              {"▲".repeat(Math.max(0, hud.lives))}
              <span className="text-muted-foreground/40"> ]</span>
            </span>
            <span>
              <span className="text-muted-foreground/40">[ </span>
              <span className="text-foreground">Score</span>{" "}
              {formatScore(hud.score)}
              <span className="text-muted-foreground/40"> ]</span>
            </span>
            <span>
              <span className="text-muted-foreground/40">[ </span>
              <span className="text-foreground">Lvl</span> {hud.level}
              <span className="text-muted-foreground/40"> ]</span>
            </span>
            <span>
              <span className="text-muted-foreground/40">[ </span>
              <span className="text-foreground">Hi</span>{" "}
              {hud.highScore.toLocaleString()}
              <span className="text-muted-foreground/40"> ]</span>
            </span>
          </div>
        )}

        {showOverlay && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/85">
            {hud.phase === "idle" &&
              (hud.highScore > 0 ? (
                <div className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] tracking-[0.35em] text-muted-foreground/50 uppercase">
                    High Score
                  </span>
                  <span className="text-3xl tracking-[0.1em] text-foreground tabular-nums">
                    {hud.highScore.toLocaleString()}
                  </span>
                </div>
              ) : (
                <p className="text-xs tracking-[0.2em] text-muted-foreground/70 uppercase">
                  No highscore record — play now
                </p>
              ))}
            {hud.phase === "paused" && (
              <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
                Paused
              </p>
            )}
            {hud.phase === "gameOver" && (
              <>
                <p className="text-lg tracking-[0.3em] text-foreground uppercase">
                  Game Over
                </p>
                <p className="text-sm text-muted-foreground">
                  Score {hud.score.toLocaleString()}
                </p>
              </>
            )}
          </div>
        )}
      </div>

      {showControls && (
        <SpaceInvadersUI
          state={hud.phase}
          score={hud.score}
          onStart={start}
          onResume={togglePause}
        />
      )}
    </div>
  );
}

export default SpaceInvaders;
