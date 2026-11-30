import * as React from "react";

export type ChartStatus = "loading" | "ready" | "empty" | "error";

export const DAY_MS = 86_400_000;

/** Shared easing for the heatmap's SVG reveals. */
export const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

/** Empty-cell fill; matches the muted track used across the UI. */
export const TRACK = "color-mix(in oklch, var(--color-muted), transparent 40%)";

/** Deterministic PRNG so the sample series is identical on server and client. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
}

export type CalendarDay = { t: number; value: number };

const SERIES_END = Date.UTC(2026, 7, 21);

function generateSeries(seed: number, days = 183): CalendarDay[] {
  const rand = mulberry32(seed);
  const out: CalendarDay[] = [];
  let momentum = 0;
  for (let i = days - 1; i >= 0; i -= 1) {
    const t = SERIES_END - i * DAY_MS;
    const weekday = new Date(t).getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    momentum += (rand() - 0.5) * 0.9;
    momentum = Math.max(-1.4, Math.min(1.8, momentum));
    const base = (weekend ? 0.9 : 3.4) + momentum * (weekend ? 0.7 : 2.1);
    const quiet = rand() > (weekend ? 0.45 : 0.86);
    const value = quiet ? 0 : Math.max(0, Math.round(base + rand() * 5));
    out.push({ t, value });
  }
  return out;
}

/** Deterministic sample series shown when live GitHub data is unavailable. */
export const CONTRIBUTIONS = generateSeries(20_260_823);

/** Step 0–1 of the intensity scale as a colour on `hue`. */
export function intensityColor(level: number, hue: string) {
  const clamped = Math.max(0, Math.min(1, level));
  const alpha = 0.15 + clamped * 0.85;
  return `color-mix(in oklch, ${hue}, transparent ${Math.round((1 - alpha) * 100)}%)`;
}

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduce;
}

/** Tracks the content width of a wrapper element; `0` until measured. */
export function useElementWidth<T extends HTMLElement>() {
  const ref = React.useRef<T | null>(null);
  const [width, setWidth] = React.useState(0);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}
