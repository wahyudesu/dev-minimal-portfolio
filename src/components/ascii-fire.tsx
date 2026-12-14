import { useEffect, useRef } from "react";
import { asciiFire, createFooterFire } from "@/lib/ascii-fire";

const ROWS = 8;
const FONT_SIZE = 8;
const INTENSITY = 0.6;
const STEP_MS = 1000 / 8;
const INITIAL_COLS = 180;
const initialFire = asciiFire(INITIAL_COLS, ROWS, INTENSITY);

export function AsciiFire() {
  const containerRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const node = preRef.current;
    if (!container || !node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let sim = createFooterFire(INITIAL_COLS, ROWS, INTENSITY);
    let frame = 0;
    let resizeTimer = 0;
    let visible = false;
    let lastTime = 0;
    let accumulator = 0;

    const applyWidth = (width: number) => {
      if (width <= 0) return;
      const cols = Math.max(48, Math.round(width / (FONT_SIZE * 0.6)));
      node.style.fontSize = `${width / (cols * 0.6)}px`;
      sim = createFooterFire(cols, ROWS, INTENSITY);
      node.textContent = sim.render();
      accumulator = 0;
    };

    const measure = () => applyWidth(container.clientWidth);

    const update = (time: number) => {
      frame = requestAnimationFrame(update);
      if (!visible) {
        lastTime = time;
        return;
      }
      if (lastTime === 0) lastTime = time;
      accumulator += time - lastTime;
      lastTime = time;
      let steps = 0;
      while (accumulator >= STEP_MS && steps < 4) {
        sim.step();
        accumulator -= STEP_MS;
        steps += 1;
      }
      if (steps === 4) accumulator = 0;
      if (steps > 0) node.textContent = sim.render();
    };

    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 120);
    });
    resizeObserver.observe(container);
    measure();

    let intersectionObserver: IntersectionObserver | undefined;
    if (!reducedMotion) {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        lastTime = 0;
      });
      intersectionObserver.observe(node);
      frame = requestAnimationFrame(update);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none select-none overflow-hidden"
    >
      <pre
        ref={preRef}
        className="m-0 mx-auto w-fit font-mono text-muted-foreground/60"
        style={{
          fontSize: `${FONT_SIZE}px`,
          lineHeight: 1.0417,
          whiteSpace: "pre",
        }}
      >
        {initialFire}
      </pre>
    </div>
  );
}
