import { CANVAS } from "./config";
import type { SpaceInvadersColors, SpaceInvadersPhase } from "./types";

export type ResolvedColors = SpaceInvadersColors;

export type Bullet = {
  x: number;
  y: number;
  vy: number;
  w: number;
  h: number;
};

export type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
};

export type Enemy = {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  boss: boolean;
  hp: number;
  maxHp: number;
  kind: number;
  frame: number;
};

/** Everything the renderer needs; the game state extends this. */
export type RenderState = {
  phase: SpaceInvadersPhase;
  playerX: number;
  playerInvuln: number;
  time: number;
  shake: number;
  banner: number;
  level: number;
  enemies: Enemy[];
  bullets: Bullet[];
  enemyBullets: Bullet[];
  particles: Particle[];
  enemyDir: 1 | -1;
};

export const PLAYER_W = 38;
export const PLAYER_H = 22;
export const PLAYER_Y = CANVAS.height - 58;
export const ENEMY_W = 32;
export const ENEMY_H = 24;

const PLAYER_SPRITE = [
  "0000001000000",
  "0000011100000",
  "0000011100000",
  "0001111111000",
  "0011111111100",
  "0111111111110",
  "1111111111111",
  "1110011110011",
];

const INVADER_FRAMES = [
  [
    "00100000100",
    "00010001000",
    "00111111100",
    "01101110110",
    "11111111111",
    "10111111101",
    "10100000101",
    "00011011000",
  ],
  [
    "00100000100",
    "10010001001",
    "10111111101",
    "11101110111",
    "11111111111",
    "01111111110",
    "00100000100",
    "01000000010",
  ],
];

const BOSS_SPRITE = [
  "0001100110000",
  "0011111111000",
  "0110111011000",
  "1111111111110",
  "1101111101100",
  "1111111111111",
  "0011100111000",
  "0110000001100",
  "1100000000110",
];

function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: string[],
  x: number,
  y: number,
  cell: number,
  color: string,
) {
  ctx.fillStyle = color;
  for (let row = 0; row < sprite.length; row += 1) {
    const line = sprite[row];
    for (let col = 0; col < line.length; col += 1) {
      if (line[col] === "1") {
        ctx.fillRect(x + col * cell, y + row * cell, cell, cell);
      }
    }
  }
}

function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  colors: ResolvedColors,
  time: number,
) {
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = colors.enemy;
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 97) % CANVAS.width;
    const y = (i * 53 + time * 14) % CANVAS.height;
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  }
  ctx.globalAlpha = 1;
}

function drawBullet(
  ctx: CanvasRenderingContext2D,
  bullet: Bullet,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(bullet.x, bullet.y, bullet.w, bullet.h);
}

function drawPlayer(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  colors: ResolvedColors,
) {
  const left = state.playerX - PLAYER_W / 2;
  const blink = state.playerInvuln > 0 && Math.floor(state.time * 14) % 2 === 0;
  if (blink) return;

  // Engine flame.
  const flicker = 0.55 + Math.random() * 0.45;
  for (let i = 0; i < 3; i += 1) {
    ctx.globalAlpha = 0.7 * flicker * (1 - i * 0.22);
    ctx.fillStyle = colors.exhaust[i] ?? colors.exhaust[0];
    const w = 6 - i * 1.5;
    ctx.fillRect(
      state.playerX - w / 2,
      PLAYER_Y + PLAYER_H + i * 3,
      w,
      4 + i * 2,
    );
  }
  ctx.globalAlpha = 1;

  drawSprite(
    ctx,
    PLAYER_SPRITE,
    left + (PLAYER_W - PLAYER_SPRITE[0].length * 3) / 2,
    PLAYER_Y,
    3,
    colors.player,
  );
}

function drawEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  colors: ResolvedColors,
) {
  if (enemy.boss) {
    const cell = 5;
    const sprite = BOSS_SPRITE;
    drawSprite(
      ctx,
      sprite,
      enemy.x + (enemy.w - sprite[0].length * cell) / 2,
      enemy.y + (enemy.h - sprite.length * cell) / 2,
      cell,
      colors.boss,
    );
    // Health bar.
    const ratio = enemy.hp / enemy.maxHp;
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = colors.enemy;
    ctx.fillRect(enemy.x, enemy.y - 8, enemy.w, 3);
    ctx.fillStyle = colors.bossHit;
    ctx.fillRect(enemy.x, enemy.y - 8, enemy.w * ratio, 3);
    ctx.globalAlpha = 1;
    return;
  }

  const sprite = INVADER_FRAMES[enemy.frame % INVADER_FRAMES.length];
  const cell = 3;
  drawSprite(
    ctx,
    sprite,
    enemy.x + (enemy.w - sprite[0].length * cell) / 2,
    enemy.y + (enemy.h - sprite.length * cell) / 2,
    cell,
    colors.enemy,
  );
}

function drawBanner(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  colors: ResolvedColors,
) {
  const alpha = Math.min(1, state.banner);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colors.player;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(
    `LEVEL ${state.level}`,
    CANVAS.width / 2,
    CANVAS.height / 2 - 30,
  );
  ctx.globalAlpha = alpha * 0.6;
  ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("GET READY", CANVAS.width / 2, CANVAS.height / 2 + 2);
  ctx.restore();
}

export function drawGame(
  ctx: CanvasRenderingContext2D,
  state: RenderState,
  colors: ResolvedColors,
) {
  ctx.save();
  ctx.clearRect(0, 0, CANVAS.width, CANVAS.height);
  ctx.fillStyle = colors.background;
  ctx.fillRect(0, 0, CANVAS.width, CANVAS.height);

  drawBackdrop(ctx, colors, state.time);

  if (state.shake > 0.2) {
    ctx.translate(
      (Math.random() - 0.5) * state.shake,
      (Math.random() - 0.5) * state.shake,
    );
  }

  drawParticles(ctx, state.particles);

  for (const enemy of state.enemies) {
    if (enemy.alive) drawEnemy(ctx, enemy, colors);
  }
  for (const bullet of state.bullets) {
    drawBullet(ctx, bullet, colors.playerBullet);
  }
  for (const bullet of state.enemyBullets) {
    drawBullet(ctx, bullet, colors.enemyBullet);
  }

  drawPlayer(ctx, state, colors);

  if (state.banner > 0) drawBanner(ctx, state, colors);

  ctx.restore();
}
