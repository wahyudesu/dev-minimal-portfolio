import type { SpaceInvadersConfig, SpaceInvadersConfigInput } from "./types";

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function formatScore(score: number) {
  return String(Math.max(0, Math.floor(score))).padStart(6, "0");
}

/** Shallow-merge config, merging colors key by key. */
export function mergeConfig(
  base: SpaceInvadersConfig,
  overrides?: SpaceInvadersConfigInput,
): SpaceInvadersConfig {
  if (!overrides) return base;
  const { colors, ...rest } = overrides;
  return {
    ...base,
    ...rest,
    colors: {
      ...base.colors,
      ...colors,
      exhaust: colors?.exhaust ?? base.colors.exhaust,
    },
  };
}

/**
 * Turn a `var(--token)` reference into a concrete color the canvas accepts.
 * Resolving through a probe converts oklch tokens to a browser-computed color.
 */
export function resolveCssColor(value: string, el: HTMLElement): string {
  if (typeof window === "undefined") return value;
  const source = value.trim();
  if (!source) return value;

  let resolved = source;
  if (source.startsWith("var(")) {
    const body = source.slice(4, source.lastIndexOf(")")).trim();
    const comma = body.indexOf(",");
    const name = (comma === -1 ? body : body.slice(0, comma)).trim();
    const fallback = comma === -1 ? "" : body.slice(comma + 1).trim();
    resolved =
      getComputedStyle(el).getPropertyValue(name).trim() || fallback || source;
  }

  const probe = document.createElement("span");
  probe.style.color = resolved;
  if (!probe.style.color) return resolved;
  probe.style.display = "none";
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  return computed || resolved;
}
