import { useTheme } from "fumadocs-ui/provider/base";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, domAnimation, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/cn";

type AnimatedThemeTogglerProps = {
  className?: string;
};

/** The applied theme lives on <html class>; next-themes' head script sets it before first paint. */
const getDarkSnapshot = () =>
  document.documentElement.classList.contains("dark");

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  // The class may already be applied before hydration finishes; catch up now.
  onChange();
  return () => observer.disconnect();
}

export const AnimatedThemeToggler = ({
  className,
}: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { setTheme } = useTheme();
  const darkMode = useSyncExternalStore(
    subscribeToTheme,
    getDarkSnapshot,
    () => false,
  );

  const onToggle = useCallback(async () => {
    if (!buttonRef.current) return;

    const toggled = !darkMode;
    const applyTheme = () => {
      flushSync(() => {
        setTheme(toggled ? "dark" : "light");
      });
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme();
      return;
    }

    await document.startViewTransition(applyTheme).ready;

    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const maxDistance = Math.hypot(
      Math.max(centerX, window.innerWidth - centerX),
      Math.max(centerY, window.innerHeight - centerY),
    );

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${centerX}px ${centerY}px)`,
          `circle(${maxDistance}px at ${centerX}px ${centerY}px)`,
        ],
      },
      {
        duration: 700,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  }, [darkMode, setTheme]);

  return (
    <button
      ref={buttonRef}
      onClick={onToggle}
      aria-label="Switch theme"
      aria-pressed={darkMode}
      className={cn(
        "flex items-center justify-center p-2 rounded-full outline-none focus:outline-none active:outline-none focus:ring-0 cursor-pointer",
        className,
      )}
      type="button"
    >
      <LazyMotion features={domAnimation}>
        <AnimatePresence mode="wait" initial={false}>
          {darkMode ? (
            <m.span
              key="sun-icon"
              initial={{ opacity: 0, scale: 0.55, rotate: 25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.33 }}
            >
              <Sun className="size-[18px] text-foreground" strokeWidth={1.8} />
            </m.span>
          ) : (
            <m.span
              key="moon-icon"
              initial={{ opacity: 0, scale: 0.55, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.33 }}
            >
              <Moon className="size-[18px] text-foreground" strokeWidth={1.8} />
            </m.span>
          )}
        </AnimatePresence>
      </LazyMotion>
    </button>
  );
};
