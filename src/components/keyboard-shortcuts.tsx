import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useSidebar } from "@/components/side-panels";

const SHORTCUTS = [
  { keys: "?", label: "Show shortcuts" },
  { keys: "/", label: "Open the chat dock" },
  { keys: "t", label: "Toggle light / dark theme" },
  { keys: "c", label: "Open chat" },
  { keys: "r", label: "Open résumé" },
  { keys: "g", label: "Open games" },
  { keys: "Esc", label: "Close panel" },
];

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
  );
}

export function KeyboardShortcuts() {
  const { toggle } = useSidebar();
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) {
        return;
      }
      if (isTypingTarget(event.target)) return;

      switch (event.key) {
        case "?":
          event.preventDefault();
          setOpen((value) => !value);
          break;
        case "t": {
          event.preventDefault();
          const isDark = document.documentElement.classList.contains("dark");
          setTheme(isDark ? "light" : "dark");
          break;
        }
        case "c":
        case "r":
        case "g": {
          event.preventDefault();
          toggle(
            event.key === "c" ? "chat" : event.key === "r" ? "resume" : "game",
          );
          break;
        }
        case "Escape":
          setOpen(false);
          break;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggle, setTheme]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close shortcuts"
        onClick={() => setOpen(false)}
        className="absolute inset-0 cursor-default bg-black/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        className="relative w-full max-w-xs rounded-2xl border border-border bg-background p-5 shadow-xl"
      >
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Keyboard shortcuts
        </p>
        <ul className="mt-3 flex flex-col gap-2.5">
          {SHORTCUTS.map(({ keys, label }) => (
            <li
              key={keys}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <span className="text-muted-foreground">{label}</span>
              <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1 font-sans text-[11px] font-medium text-foreground">
                {keys}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
