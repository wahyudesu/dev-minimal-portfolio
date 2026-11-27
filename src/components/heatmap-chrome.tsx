import * as React from "react";
import type { ChartStatus } from "@/lib/heatmap";

/** Fade used when the grid reveals; removed by the global reduced-motion rule. */
export function Keyframes() {
  return (
    <style>{`@keyframes heatmap-fade { from { opacity: 0 } to { opacity: 1 } }`}</style>
  );
}

/** Placeholder for non-ready states; the grid only renders when ready. */
export function ChartState({
  status,
  height,
  empty,
  children,
}: {
  status: ChartStatus;
  height: number;
  empty: { title: string; description: string };
  children: React.ReactNode;
}) {
  if (status === "empty" || status === "error") {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl bg-muted/50 px-4 text-center"
        style={{ height }}
      >
        <p className="text-sm font-medium text-foreground">{empty.title}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {empty.description}
        </p>
      </div>
    );
  }
  if (status === "loading") {
    return (
      <div
        className="animate-pulse rounded-xl bg-muted/60"
        style={{ height }}
        aria-hidden
      />
    );
  }
  return <>{children}</>;
}

/** Fades a stat in once its data is ready. */
export function Stat({
  ready,
  children,
}: {
  ready: boolean;
  children: React.ReactNode;
}) {
  return (
    <span className={ready ? "opacity-100 transition-opacity" : "opacity-0"}>
      {children}
    </span>
  );
}
