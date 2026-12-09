export type SpaceInvadersPhase = "idle" | "playing" | "paused" | "gameOver";

export type SpaceInvadersColors = {
  background: string;
  player: string;
  playerBullet: string;
  enemyBullet: string;
  enemy: string;
  particle: string;
  boss: string;
  bossHit: string;
  exhaust: [string, string, string];
};

export type SpaceInvadersConfig = {
  colors: SpaceInvadersColors;
  playerSpeed: number;
  bulletSpeed: number;
  enemyBulletSpeed: number;
  enemyRows: number;
  enemyCols: number;
  enemyGapX: number;
  enemyGapY: number;
  enemyDrop: number;
  enemySpeed: number;
  fireInterval: number;
  playerFireInterval: number;
  maxLives: number;
  bossEveryLevels: number;
  highScoreKey: string;
};

/** Overrides passed through props; colors merge per key. */
export type SpaceInvadersConfigInput = Partial<
  Omit<SpaceInvadersConfig, "colors">
> & { colors?: Partial<SpaceInvadersColors> };

export type SpaceInvadersHud = {
  phase: SpaceInvadersPhase;
  score: number;
  highScore: number;
  lives: number;
  level: number;
};

export type SpaceInvadersProps = {
  config?: SpaceInvadersConfigInput;
  showControls?: boolean;
  onScoreChange?: (score: number) => void;
  onStateChange?: (phase: SpaceInvadersPhase) => void;
  onGameEnd?: (score: number) => void;
  className?: string;
};
