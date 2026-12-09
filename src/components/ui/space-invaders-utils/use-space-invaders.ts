"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CANVAS } from "./config";
import {
  drawGame,
  ENEMY_H,
  ENEMY_W,
  PLAYER_H,
  PLAYER_W,
  PLAYER_Y,
  type RenderState,
  type ResolvedColors,
} from "./render";
import type {
  SpaceInvadersConfig,
  SpaceInvadersHud,
  SpaceInvadersPhase,
} from "./types";
import { clamp } from "./utils";

type GameState = RenderState & {
  score: number;
  lives: number;
  highScore: number;
  playerFireTimer: number;
  enemyFireTimer: number;
};

type InputState = {
  left: boolean;
  right: boolean;
  fire: boolean;
  pointerX: number | null;
  pointerFire: boolean;
};

const GRID_TOP = 120;

function readHighScore(key: string) {
  if (typeof window === "undefined") return 0;
  try {
    const value = Number.parseInt(window.localStorage.getItem(key) ?? "", 10);
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

function createState(
  config: SpaceInvadersConfig,
  highScore: number,
): GameState {
  return {
    phase: "idle",
    playerX: CANVAS.width / 2,
    playerInvuln: 0,
    time: 0,
    shake: 0,
    banner: 0,
    level: 1,
    enemies: [],
    bullets: [],
    enemyBullets: [],
    particles: [],
    enemyDir: 1,
    score: 0,
    lives: config.maxLives,
    highScore,
    playerFireTimer: 0,
    enemyFireTimer: config.fireInterval,
  };
}

function spawnWave(state: GameState, config: SpaceInvadersConfig) {
  state.enemies = [];
  const { enemyRows: rows, enemyCols: cols } = config;
  const gridWidth = cols * config.enemyGapX - (config.enemyGapX - ENEMY_W);
  const startX = Math.max(16, (CANVAS.width - gridWidth) / 2);

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      state.enemies.push({
        x: startX + col * config.enemyGapX,
        y: GRID_TOP + row * config.enemyGapY,
        w: ENEMY_W,
        h: ENEMY_H,
        alive: true,
        boss: false,
        hp: 1,
        maxHp: 1,
        kind: row % 2,
        frame: 0,
      });
    }
  }

  if (state.level % config.bossEveryLevels === 0) {
    const bossW = 78;
    const bossH = 48;
    const maxHp = 6 + state.level;
    state.enemies.push({
      x: CANVAS.width / 2 - bossW / 2,
      y: 34,
      w: bossW,
      h: bossH,
      alive: true,
      boss: true,
      hp: maxHp,
      maxHp,
      kind: 2,
      frame: 0,
    });
  }
}

function burst(
  state: GameState,
  x: number,
  y: number,
  count: number,
  color: string,
  power: number,
) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (40 + Math.random() * 150) * power;
    const life = 0.25 + Math.random() * 0.5;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life,
      maxLife: life,
      size: 1 + Math.random() * 2.6,
      color,
    });
  }
  if (state.particles.length > 260) {
    state.particles.splice(0, state.particles.length - 260);
  }
}

function endGame(state: GameState, config: SpaceInvadersConfig) {
  if (state.phase === "gameOver") return;
  state.phase = "gameOver";
  state.highScore = Math.max(state.highScore, state.score);
  try {
    window.localStorage.setItem(config.highScoreKey, String(state.highScore));
  } catch {
    // Storage can be unavailable (private mode, quotas); the score still shows.
  }
}

function updateGame(
  state: GameState,
  dt: number,
  input: InputState,
  config: SpaceInvadersConfig,
  colors: ResolvedColors,
  commit: () => void,
) {
  state.time += dt;
  state.shake = Math.max(0, state.shake - dt * 46);
  state.banner = Math.max(0, state.banner - dt);

  if (state.phase !== "playing") {
    commit();
    return;
  }

  state.playerInvuln = Math.max(0, state.playerInvuln - dt);
  state.playerFireTimer = Math.max(0, state.playerFireTimer - dt * 1000);
  state.enemyFireTimer -= dt * 1000;

  const minX = PLAYER_W / 2 + 4;
  const maxX = CANVAS.width - PLAYER_W / 2 - 4;
  let direction = 0;
  if (input.left) direction -= 1;
  if (input.right) direction += 1;
  if (input.pointerX !== null) {
    const target = clamp(input.pointerX, minX, maxX);
    const step = config.playerSpeed * 1.8 * dt;
    state.playerX += clamp(target - state.playerX, -step, step);
  } else {
    state.playerX += direction * config.playerSpeed * dt;
  }
  state.playerX = clamp(state.playerX, minX, maxX);

  if ((input.fire || input.pointerFire) && state.playerFireTimer <= 0) {
    state.bullets.push({
      x: state.playerX - 1.5,
      y: PLAYER_Y - 6,
      vy: -config.bulletSpeed,
      w: 3,
      h: 12,
    });
    state.playerFireTimer = config.playerFireInterval;
    burst(state, state.playerX, PLAYER_Y - 2, 3, colors.playerBullet, 0.35);
  }

  for (const bullet of state.bullets) bullet.y += bullet.vy * dt;
  state.bullets = state.bullets.filter((b) => b.y + b.h > -20);

  for (const bullet of state.enemyBullets) bullet.y += bullet.vy * dt;
  state.enemyBullets = state.enemyBullets.filter(
    (b) => b.y < CANVAS.height + 20,
  );

  const grid = state.enemies.filter((enemy) => enemy.alive && !enemy.boss);
  if (grid.length > 0) {
    const total = config.enemyRows * config.enemyCols;
    const progress = 1 - grid.length / total;
    const speed =
      config.enemySpeed * (1 + (state.level - 1) * 0.22) * (1 + progress * 1.6);
    const dx = state.enemyDir * speed * dt;
    let hitEdge = false;
    for (const enemy of grid) {
      enemy.x += dx;
      if (enemy.x < 12 || enemy.x + enemy.w > CANVAS.width - 12) {
        hitEdge = true;
      }
    }
    if (hitEdge) {
      state.enemyDir = state.enemyDir === 1 ? -1 : 1;
      for (const enemy of grid) {
        enemy.x -= dx;
        enemy.y += config.enemyDrop;
      }
    }
  }

  for (const enemy of state.enemies) {
    if (!enemy.alive || !enemy.boss) continue;
    const targetY = Math.min(180, 34 + (state.level - 1) * 8);
    enemy.x = CANVAS.width / 2 - enemy.w / 2 + Math.sin(state.time * 0.9) * 96;
    enemy.y = Math.min(targetY, enemy.y + 12 * dt);
  }

  const frame = Math.floor(state.time * 2.6) % 2;
  for (const enemy of state.enemies) enemy.frame = frame;

  if (state.enemyFireTimer <= 0) {
    state.enemyFireTimer =
      (config.fireInterval * (0.55 + Math.random() * 0.6)) /
      (1 + (state.level - 1) * 0.12);
    const shooters = state.enemies.filter((enemy) => enemy.alive);
    if (shooters.length > 0) {
      const shooter = shooters[Math.floor(Math.random() * shooters.length)];
      state.enemyBullets.push({
        x: shooter.x + shooter.w / 2 - 1.5,
        y: shooter.y + shooter.h,
        vy: config.enemyBulletSpeed * (1 + (state.level - 1) * 0.08),
        w: 3,
        h: 10,
      });
    }
  }

  // Player bullets against the swarm.
  for (const bullet of state.bullets) {
    if (bullet.y < -40) continue;
    for (const enemy of state.enemies) {
      if (!enemy.alive) continue;
      const hit =
        bullet.x < enemy.x + enemy.w &&
        bullet.x + bullet.w > enemy.x &&
        bullet.y < enemy.y + enemy.h &&
        bullet.y + bullet.h > enemy.y;
      if (!hit) continue;

      bullet.y = -1000;
      enemy.hp -= 1;
      state.shake = Math.max(state.shake, enemy.boss ? 6 : 2.5);
      burst(
        state,
        enemy.x + enemy.w / 2,
        enemy.y + enemy.h / 2,
        enemy.boss ? 18 : 8,
        enemy.boss ? colors.bossHit : colors.particle,
        0.8,
      );
      if (enemy.hp <= 0) {
        enemy.alive = false;
        state.score += (enemy.boss ? 150 : 10) * state.level;
        state.highScore = Math.max(state.highScore, state.score);
        burst(
          state,
          enemy.x + enemy.w / 2,
          enemy.y + enemy.h / 2,
          enemy.boss ? 34 : 16,
          enemy.boss ? colors.boss : colors.enemy,
          1,
        );
      }
      break;
    }
  }
  state.bullets = state.bullets.filter((b) => b.y > -100);

  // Enemy bullets against the player.
  const playerLeft = state.playerX - PLAYER_W / 2;
  if (state.playerInvuln <= 0) {
    for (const bullet of state.enemyBullets) {
      const hit =
        bullet.x < playerLeft + PLAYER_W &&
        bullet.x + bullet.w > playerLeft &&
        bullet.y < PLAYER_Y + PLAYER_H &&
        bullet.y + bullet.h > PLAYER_Y;
      if (!hit) continue;

      bullet.y = CANVAS.height + 1000;
      state.lives -= 1;
      state.playerInvuln = 1.8;
      state.shake = 10;
      burst(
        state,
        state.playerX,
        PLAYER_Y + PLAYER_H / 2,
        22,
        colors.player,
        1,
      );
      if (state.lives <= 0) endGame(state, config);
      break;
    }
  }
  state.enemyBullets = state.enemyBullets.filter(
    (b) => b.y < CANVAS.height + 20,
  );

  if (state.phase === "playing") {
    for (const enemy of state.enemies) {
      if (enemy.alive && enemy.y + enemy.h >= PLAYER_Y - 4) {
        state.lives = 0;
        endGame(state, config);
        break;
      }
    }
  }

  if (state.phase === "playing" && !state.enemies.some((e) => e.alive)) {
    state.level += 1;
    state.score += 50 * state.level;
    state.highScore = Math.max(state.highScore, state.score);
    state.banner = 2;
    state.enemyDir = 1;
    state.bullets = [];
    state.enemyBullets = [];
    state.playerInvuln = 1.2;
    spawnWave(state, config);
  }

  for (const particle of state.particles) {
    particle.life -= dt;
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 160 * dt;
    particle.vx *= 0.985;
  }
  state.particles = state.particles.filter((p) => p.life > 0);

  commit();
}

export function useSpaceInvaders({
  config,
  getColors,
  onScoreChange,
  onStateChange,
  onGameEnd,
}: {
  config: SpaceInvadersConfig;
  getColors: () => ResolvedColors;
  onScoreChange?: (score: number) => void;
  onStateChange?: (phase: SpaceInvadersPhase) => void;
  onGameEnd?: (score: number) => void;
}) {
  const [hud, setHud] = useState<SpaceInvadersHud>(() => ({
    phase: "idle",
    score: 0,
    highScore: 0,
    lives: config.maxLives,
    level: 1,
  }));

  const hudRef = useRef(hud);
  const gameRef = useRef<GameState>(createState(config, 0));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const detachRef = useRef<() => void>(() => {});
  const inputRef = useRef<InputState>({
    left: false,
    right: false,
    fire: false,
    pointerX: null,
    pointerFire: false,
  });

  const configRef = useRef(config);
  configRef.current = config;
  const getColorsRef = useRef(getColors);
  getColorsRef.current = getColors;
  const callbacksRef = useRef({ onScoreChange, onStateChange, onGameEnd });
  callbacksRef.current = { onScoreChange, onStateChange, onGameEnd };

  const commitHud = useCallback((force = false) => {
    const state = gameRef.current;
    const prev = hudRef.current;
    const next: SpaceInvadersHud = {
      phase: state.phase,
      score: state.score,
      highScore: state.highScore,
      lives: state.lives,
      level: state.level,
    };
    const changed =
      force ||
      next.phase !== prev.phase ||
      next.score !== prev.score ||
      next.highScore !== prev.highScore ||
      next.lives !== prev.lives ||
      next.level !== prev.level;
    if (!changed) return;

    hudRef.current = next;
    setHud(next);
    const callbacks = callbacksRef.current;
    if (next.score !== prev.score) callbacks.onScoreChange?.(next.score);
    if (next.phase !== prev.phase) callbacks.onStateChange?.(next.phase);
    if (next.phase === "gameOver" && prev.phase !== "gameOver") {
      callbacks.onGameEnd?.(next.score);
    }
  }, []);

  const beginLoop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    lastRef.current = performance.now();

    const step = (now: number) => {
      const state = gameRef.current;
      const ctx = ctxRef.current;
      if (!ctx) return;

      const dt = Math.min(0.05, Math.max(0, (now - lastRef.current) / 1000));
      lastRef.current = now;

      if (state.phase === "playing") {
        updateGame(
          state,
          dt,
          inputRef.current,
          configRef.current,
          getColorsRef.current(),
          () => commitHud(),
        );
      }
      drawGame(ctx, state, getColorsRef.current());

      if (state.phase === "playing") {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [commitHud]);

  const togglePause = useCallback(() => {
    const state = gameRef.current;
    if (state.phase === "playing") {
      state.phase = "paused";
      cancelAnimationFrame(rafRef.current);
      commitHud();
      const ctx = ctxRef.current;
      if (ctx) drawGame(ctx, state, getColorsRef.current());
    } else if (state.phase === "paused") {
      state.phase = "playing";
      commitHud();
      beginLoop();
    }
  }, [beginLoop, commitHud]);

  const togglePauseRef = useRef(togglePause);
  togglePauseRef.current = togglePause;

  const start = useCallback(() => {
    const activeConfig = configRef.current;
    const previous = gameRef.current;
    const saved = readHighScore(activeConfig.highScoreKey);
    const next = createState(activeConfig, Math.max(previous.highScore, saved));
    next.phase = "playing";
    spawnWave(next, activeConfig);
    gameRef.current = next;
    commitHud(true);
    beginLoop();
  }, [beginLoop, commitHud]);

  const attachCanvas = useCallback((canvas: HTMLCanvasElement | null) => {
    detachRef.current();
    detachRef.current = () => {};
    cancelAnimationFrame(rafRef.current);

    canvasRef.current = canvas;
    ctxRef.current = canvas ? canvas.getContext("2d") : null;
    if (!canvas || !ctxRef.current) return;

    const ctx = ctxRef.current;
    ctx.imageSmoothingEnabled = false;

    const input = inputRef.current;
    input.left = false;
    input.right = false;
    input.fire = false;
    input.pointerX = null;
    input.pointerFire = false;

    // Draw the idle screen immediately so it is never blank.
    drawGame(ctx, gameRef.current, getColorsRef.current());

    const isEditable = (target: EventTarget | null) => {
      const element = target as HTMLElement | null;
      return Boolean(
        element &&
          (element.isContentEditable ||
            /^(INPUT|TEXTAREA|SELECT)$/i.test(element.tagName)),
      );
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (isEditable(event.target)) return;
      const { key, code } = event;
      if (key === "ArrowLeft" || key === "a" || key === "A") {
        input.left = true;
        event.preventDefault();
      } else if (key === "ArrowRight" || key === "d" || key === "D") {
        input.right = true;
        event.preventDefault();
      } else if (key === " " || key === "Spacebar" || code === "Space") {
        input.fire = true;
        event.preventDefault();
      } else if (key === "p" || key === "P") {
        togglePauseRef.current();
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      const { key, code } = event;
      if (key === "ArrowLeft" || key === "a" || key === "A") {
        input.left = false;
      } else if (key === "ArrowRight" || key === "d" || key === "D") {
        input.right = false;
      } else if (key === " " || key === "Spacebar" || code === "Space") {
        input.fire = false;
      }
    };

    const resetInput = () => {
      input.left = false;
      input.right = false;
      input.fire = false;
    };

    const toCanvasX = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return gameRef.current.playerX;
      return ((event.clientX - rect.left) / rect.width) * CANVAS.width;
    };

    const onPointerDown = (event: PointerEvent) => {
      event.preventDefault();
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is best-effort on older browsers.
      }
      input.pointerX = toCanvasX(event);
      input.pointerFire = true;
    };

    const onPointerMove = (event: PointerEvent) => {
      input.pointerX = toCanvasX(event);
    };

    const onPointerUp = () => {
      input.pointerFire = false;
    };

    const onPointerLeave = () => {
      input.pointerFire = false;
      input.pointerX = null;
    };

    const onVisibilityChange = () => {
      if (document.hidden && gameRef.current.phase === "playing") {
        togglePauseRef.current();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", resetInput);
    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

    detachRef.current = () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", resetInput);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const redraw = useCallback(() => {
    const ctx = ctxRef.current;
    if (ctx) drawGame(ctx, gameRef.current, getColorsRef.current());
  }, []);

  useEffect(() => {
    const saved = readHighScore(config.highScoreKey);
    if (saved > gameRef.current.highScore) {
      gameRef.current.highScore = saved;
      commitHud(true);
    }
  }, [config.highScoreKey, commitHud]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      detachRef.current();
    },
    [],
  );

  return { hud, start, togglePause, attachCanvas, redraw };
}
