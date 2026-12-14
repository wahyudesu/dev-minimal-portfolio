function fastHash(x: number, y: number, seed: number) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const SPARK_CHARS = [".", ".", ":", "."];
const WISP_CHARS = [".", ":", "/", "\\", "-", ":"];
const EDGE_CHARS = ["/", "\\", "+", "*", "=", ":", "/", "\\"];
const BRAND_CHARS = ["W", "A", "H", "Y", "U"];

const FIRE_COLS = 166;
const FIRE_ROWS = 20;
const FIRE_WARMUP_STEPS = 140;

/**
 * Live ASCII fire simulation; call `step()` to advance the automaton and
 * `render()` to snapshot the current tick as text.
 */
export function createAsciiFire(cols: number, rows: number, intensity = 0.7) {
  let heat = new Float32Array(cols * rows);
  let nextHeat = new Float32Array(cols * rows);
  let simTime = 0;
  let tick = 0;
  let rise = 0.14;
  const dt = 1 / 28;

  const stepFire = () => {
    tick += 1;
    simTime += dt;
    rise = Math.min(1, rise + dt * 0.85);
    const eased = 1 - (1 - rise) ** 3;
    const reach = Math.max(6, rows * (0.34 + intensity * 0.56) * eased);
    const coolingBase = 1.06 / reach;

    for (let c = 0; c < cols; c++) {
      const nx = c / Math.max(1, cols - 1);
      const plume =
        0.54 +
        0.22 * Math.sin(nx * 13.0 + simTime * 1.4) +
        0.15 * Math.cos(nx * 27.0 - simTime * 2.0 + 0.7) +
        0.1 * Math.sin(nx * 44.0 + simTime * 3.1);
      const flicker = fastHash(c, tick, 13);
      const bed = Math.min(
        1,
        Math.max(0.26, (plume * 0.82 + flicker * 0.4) * eased),
      );
      heat[(rows - 1) * cols + c] = bed;
      if (rows > 2) {
        const idx = (rows - 2) * cols + c;
        heat[idx] = Math.max(
          heat[idx] * 0.45,
          bed * (0.8 + fastHash(c, tick, 29) * 0.25),
        );
      }
    }

    for (let r = 0; r < rows - 1; r++) {
      const heightRatio = (rows - 1 - r) / Math.max(1, rows - 1);
      for (let c = 0; c < cols; c++) {
        const wind = fastHash(c, r, tick * 3 + 7);
        const decay = fastHash(c, r, tick * 5 + 19);
        const breeze = Math.sin(simTime * 1.15 + r * 0.14) * 0.2;
        let src = c;
        if (wind + breeze < 0.31) src = c - 1;
        else if (wind + breeze > 0.69) src = c + 1;
        if (src < 0) src = 0;
        else if (src >= cols) src = cols - 1;

        const below = heat[(r + 1) * cols + src];
        const center = heat[(r + 1) * cols + c];
        const below2 = r + 2 < rows ? heat[(r + 2) * cols + c] : center;
        const advected = below * 0.62 + center * 0.24 + below2 * 0.14;
        const eddy =
          Math.sin(c * 0.28 + simTime * 1.7) *
          Math.cos(r * 0.24 - simTime * 2.5);
        const cooling =
          coolingBase *
          (0.45 + decay * 1.2 + (eddy > 0.35 ? 0.5 : 0)) *
          (1 + heightRatio * 0.42);
        const value = advected - cooling;
        nextHeat[r * cols + c] = value > 0.015 ? value : 0;
      }
    }
    for (let c = 0; c < cols; c++) {
      nextHeat[(rows - 1) * cols + c] = heat[(rows - 1) * cols + c];
    }
    const swap = heat;
    heat = nextHeat;
    nextHeat = swap;
  };

  const render = () => {
    const glyphTick = Math.floor(tick / 2);
    const lines: string[] = [];
    for (let r = 0; r < rows; r += 1) {
      let line = "";
      for (let c = 0; c < cols; c += 1) {
        const h = heat[r * cols + c];
        if (h < 0.065) {
          line += " ";
          continue;
        }
        const pick = fastHash(c, r, glyphTick);
        let char = " ";
        if (h < 0.15) {
          if (pick < 0.56) {
            line += " ";
            continue;
          }
          char =
            SPARK_CHARS[
              Math.floor(pick * SPARK_CHARS.length) % SPARK_CHARS.length
            ];
        } else if (h < 0.3) {
          if (pick < 0.14) {
            line += " ";
            continue;
          }
          char =
            WISP_CHARS[
              Math.floor(pick * WISP_CHARS.length) % WISP_CHARS.length
            ];
        } else if (h < 0.5) {
          char =
            EDGE_CHARS[
              Math.floor(pick * EDGE_CHARS.length) % EDGE_CHARS.length
            ];
        } else if (h < 0.76) {
          if (pick < 0.16) char = pick < 0.08 ? "/" : "\\";
          else if (pick < 0.24) char = "*";
          else
            char =
              BRAND_CHARS[
                Math.floor(
                  fastHash(c, r, glyphTick + 97) * BRAND_CHARS.length,
                ) % BRAND_CHARS.length
              ];
        } else if (pick < 0.78) {
          char = "#";
        } else {
          char =
            BRAND_CHARS[
              Math.floor(fastHash(c, r, glyphTick + 41) * BRAND_CHARS.length) %
                BRAND_CHARS.length
            ];
        }
        line += char;
      }
      lines.push(line.replace(/\s+$/, ""));
    }
    return lines.join("\n");
  };

  return { step: stepFire, render };
}

export function asciiFire(
  cols: number,
  rows: number,
  intensity = 0.7,
  steps = FIRE_WARMUP_STEPS,
) {
  const sim = createAsciiFire(cols, rows, intensity);
  for (let i = 0; i < steps; i += 1) sim.step();
  return sim.render();
}

export const footerFire = asciiFire(FIRE_COLS, FIRE_ROWS);

export function createFooterFire(
  cols = FIRE_COLS,
  rows = FIRE_ROWS,
  intensity = 0.7,
) {
  const sim = createAsciiFire(cols, rows, intensity);
  for (let i = 0; i < FIRE_WARMUP_STEPS; i += 1) sim.step();
  return sim;
}
