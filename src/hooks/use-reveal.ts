import { type RefObject, useEffect } from "react";

export function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-reveal-load])",
      ),
    );
    if (nodes.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const node of nodes) node.dataset.revealed = "";
      return;
    }

    const order = new Map(nodes.map((node, index) => [node, index]));
    const delays = [0, 110, 190, 250, 300];

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0));

        entering.forEach((node, index) => {
          if (entering.length > 1) {
            node.style.setProperty(
              "--reveal-delay",
              `${delays[Math.min(index, delays.length - 1)]}ms`,
            );
          }
          node.dataset.revealed = "";
          observer.unobserve(node);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const node of nodes) observer.observe(node);

    return () => observer.disconnect();
  }, [scope]);
}
