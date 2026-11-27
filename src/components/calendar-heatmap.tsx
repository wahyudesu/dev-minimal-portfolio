import * as React from "react";
import { cn } from "cn";
import {
  type ChartStatus,
  DAY_MS,
  EASE,
  TRACK,
  intensityColor,
  mulberry32,
  useElementWidth,
  usePrefersReducedMotion,
} from "@/lib/heatmap";
import { ChartState, Keyframes, Stat } from "@/components/heatmap-chrome";

export type CalendarDay = { t: number; value: number };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const DAY_FMT = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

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

export const CONTRIBUTIONS = generateSeries(20_260_823);

function weekStart(t: number) {
  return t - new Date(t).getUTCDay() * DAY_MS;
}

export interface CalendarHeatmapProps {
  className?: string;
  fullData?: CalendarDay[];
  cell?: number;
  label?: string;
  hue?: string;
  status?: ChartStatus;
  onRetry?: () => void;
}

export function CalendarHeatmap({
  className,
  fullData = CONTRIBUTIONS,
  cell = 26,
  label = "contributions",
  hue = "var(--success)",
  status = "ready",
  onRetry,
}: CalendarHeatmapProps) {
  const reduce = usePrefersReducedMotion();
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const [hovered, setHovered] = React.useState<CalendarDay | null>(null);

  // Show only the last 6 months; GitHub serves a full year.
  const data = React.useMemo(() => fullData.slice(-183), [fullData]);

  const byDay = React.useMemo(() => {
    const map = new Map<number, CalendarDay>();
    for (const day of data) map.set(day.t, day);
    return map;
  }, [data]);

  const weeks = React.useMemo(() => {
    const start = data.at(0);
    const end = data.at(-1);
    if (!start || !end) return [];
    const first = weekStart(start.t);
    const last = weekStart(end.t);
    const columns: (CalendarDay | null)[][] = [];
    for (let w = first; w <= last; w += 7 * DAY_MS) {
      const column: (CalendarDay | null)[] = [];
      for (let d = 0; d < 7; d += 1) {
        const t = w + d * DAY_MS;
        column.push(
          byDay.get(t) ?? (t >= start.t && t <= end.t ? { t, value: 0 } : null),
        );
      }
      columns.push(column);
    }
    return columns;
  }, [data, byDay]);

  const max = React.useMemo(
    () => Math.max(1, ...data.map((d) => d.value)),
    [data],
  );
  const streaks = React.useMemo(() => {
    let longest = 0;
    let run = 0;
    for (const day of data) {
      run = day.value > 0 ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
    let current = 0;
    for (let i = data.length - 1; i >= 0; i -= 1) {
      const day = data[i];
      if (!day || day.value <= 0) break;
      current += 1;
    }
    return { longest, current };
  }, [data]);

  const LABEL_W = 30;
  const MONTH_H = 16;
  const CELL_GAP = 2;
  const available = Math.max(120, width - LABEL_W - 8);
  const columns = Math.max(weeks.length, 1);
  // Fit the grid to the measured width; `cell` caps how big a day square gets.
  const fitted = Math.max(CELL_GAP + 6, available / columns);
  const size = Math.max(6, Math.min(cell, fitted - CELL_GAP));
  const step = size + CELL_GAP;

  const gridW = weeks.length * step;
  const gridH = 7 * step;
  const w = LABEL_W + gridW;
  const h = MONTH_H + gridH;

  const bucket = React.useCallback(
    (value: number) =>
      value <= 0 ? 0 : Math.min(4, Math.ceil((value / max) * 4)),
    [max],
  );

  const monthMarks = React.useMemo(() => {
    const marks: { x: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((column, index) => {
      const day = column.find(Boolean);
      if (!day) return;
      const month = new Date(day.t).getUTCMonth();
      if (month === lastMonth) return;
      lastMonth = month;
      const x = LABEL_W + index * step;
      const previous = marks.at(-1);
      if (previous && x - previous.x < 28) return;
      marks.push({ x, label: MONTH_FMT.format(day.t) });
    });
    return marks;
  }, [weeks, step]);

  const ready = width > 0;

  return (
    <div
      ref={wrapRef}
      className={cn("flex w-full flex-col text-muted-foreground", className)}
    >
      <Keyframes />

      <p className="mb-3 text-xs text-muted-foreground">
        <Stat ready={status === "ready"}>
          {streaks.current} day current streak · {streaks.longest} day longest
        </Stat>
      </p>

      <ChartState
        status={status}
        height={h}
        empty={{
          title: "No activity yet",
          description: "The grid fills in as daily events are recorded.",
        }}
      >
        <div className="relative w-full overflow-x-auto">
          {!ready ? null : (
            <svg
              width={w}
              height={h}
              viewBox={`0 0 ${w} ${h}`}
              className="block select-none"
              role="img"
              aria-label={`${label} over the last 6 months. Longest streak ${streaks.longest} days.`}
              onPointerLeave={() => setHovered(null)}
            >
              <g>
                {monthMarks.map((mark) => (
                  <text
                    key={`${mark.x}-${mark.label}`}
                    x={mark.x}
                    y={11}
                    fontSize={9.5}
                    fill="currentColor"
                  >
                    {mark.label}
                  </text>
                ))}
                {[1, 3, 5].map((row) => (
                  <text
                    key={row}
                    x={0}
                    y={MONTH_H + row * step + size / 2}
                    dominantBaseline="middle"
                    fontSize={9.5}
                    fill="currentColor"
                  >
                    {WEEKDAYS[row]}
                  </text>
                ))}
              </g>

              {weeks.map((column, col) =>
                column.map((day, row) => {
                  if (!day) return null;
                  const level = bucket(day.value);
                  const active = hovered?.t === day.t;
                  return (
                    <rect
                      key={day.t}
                      x={LABEL_W + col * step}
                      y={MONTH_H + row * step}
                      width={size}
                      height={size}
                      rx={Math.max(1.5, size * 0.22)}
                      fill={
                        level === 0 ? TRACK : intensityColor(level / 4, hue)
                      }
                      stroke={active ? "currentColor" : "transparent"}
                      strokeWidth={1.25}
                      className="text-foreground"
                      onPointerEnter={() => setHovered(day)}
                      style={{
                        animation: reduce
                          ? undefined
                          : `heatmap-fade 320ms ease-out ${Math.min((col * 7 + row) * 1.4, 520)}ms both`,
                        transition: reduce ? undefined : `stroke 120ms ${EASE}`,
                      }}
                    />
                  );
                }),
              )}
            </svg>
          )}
        </div>
      </ChartState>

      <p
        className="mt-2 h-4 text-[11px] tabular-nums text-muted-foreground transition-opacity duration-150"
        style={{ opacity: hovered ? 1 : 0 }}
        aria-live="polite"
      >
        {hovered
          ? `${hovered.value === 0 ? "No" : hovered.value} ${label} on ${DAY_FMT.format(hovered.t)}`
          : " "}
      </p>
    </div>
  );
}

export default CalendarHeatmap;
