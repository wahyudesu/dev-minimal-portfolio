import type { SpaceInvadersConfig } from "./types";

export const CANVAS = { width: 480, height: 800 } as const;

export const DEFAULT_CONFIG: SpaceInvadersConfig = {
  colors: {
    background: "var(--background)",
    player: "var(--foreground)",
    playerBullet: "var(--success)",
    enemyBullet: "var(--destructive)",
    enemy: "var(--muted-foreground)",
    particle: "var(--muted-foreground)",
    boss: "var(--destructive)",
    bossHit: "var(--foreground)",
    exhaust: ["#fde047", "#fb923c", "#ef4444"],
  },
  playerSpeed: 340,
  bulletSpeed: 640,
  enemyBulletSpeed: 250,
  enemyRows: 4,
  enemyCols: 7,
  enemyGapX: 46,
  enemyGapY: 38,
  enemyDrop: 16,
  enemySpeed: 26,
  fireInterval: 950,
  playerFireInterval: 260,
  maxLives: 3,
  bossEveryLevels: 4,
  highScoreKey: "space-invaders-high-score",
};
