import { cn } from "cn";
import {
  ArrowUpRight,
  FileText,
  Gamepad2,
  Maximize2,
  MessageSquare,
  Minimize2,
  X,
} from "lucide-react";
import {
  createContext,
  lazy,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ChatKick } from "@/components/chat-panel";
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";

type PanelKey = "game" | "resume" | "chat";

const ChatPanel = lazy(() => import("@/components/chat-panel"));
const SpaceInvaders = lazy(() => import("@/components/ui/space-invaders"));

const panels: {
  key: PanelKey;
  label: string;
  icon: typeof Gamepad2;
}[] = [
  {
    key: "game",
    label: "Games",
    icon: Gamepad2,
  },
  {
    key: "resume",
    label: "Résumé",
    icon: FileText,
  },
  {
    key: "chat",
    label: "Chat",
    icon: MessageSquare,
  },
];

type SidebarState = {
  open: boolean;
  active: PanelKey;
  chatKick: ChatKick | null;
  toggle: (key: PanelKey) => void;
  ask: (text: string) => void;
  clearChatKick: () => void;
  close: () => void;
};

const SidebarContext = createContext<SidebarState | null>(null);

/** The sidebar is part of the layout, so opening it shrinks the page content. */
export function SidebarProvider({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>{<SidebarShell>{children}</SidebarShell>}</TooltipProvider>
  );
}

function SidebarShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<PanelKey>("game");
  const [chatKick, setChatKick] = useState<ChatKick | null>(null);

  function toggle(key: PanelKey) {
    if (open && active === key) {
      setOpen(false);
      return;
    }
    setActive(key);
    setOpen(true);
  }
  const stableToggle = useCallback(toggle, [open, active]);

  function ask(text: string) {
    setActive("chat");
    setOpen(true);
    setChatKick({ id: Date.now(), text });
  }
  const stableAsk = useCallback(ask, []);

  const clearChatKick = useCallback(() => setChatKick(null), []);
  const close = useCallback(() => setOpen(false), []);

  // Press "/" anywhere outside a text field to open the dock.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.isContentEditable ||
        (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      event.preventDefault();
      setActive("chat");
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const sidebar = useMemo(
    () => ({
      open,
      active,
      chatKick,
      toggle: stableToggle,
      ask: stableAsk,
      clearChatKick,
      close,
    }),
    [open, active, chatKick, stableToggle, stableAsk, clearChatKick, close],
  );

  return (
    <SidebarContext.Provider value={sidebar}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used inside SidebarProvider");
  }
  return context;
}

/** Header icons toggle the right sidebar; the active panel stays mounted. */
export function HeaderPanels() {
  const { open, active, toggle } = useSidebar();

  return panels.map(({ key, label, icon: Icon }) => {
    const selected = open && active === key;
    return (
      <Tooltip key={key}>
        <TooltipTrigger
          render={
            <Button
              variant="secondary"
              size="icon"
              aria-label={label}
              aria-pressed={selected}
              onClick={() => toggle(key)}
              className={cn("rounded-full", selected && "ring-1 ring-border")}
            >
              <Icon className="size-[18px]" strokeWidth={1.8} />
            </Button>
          }
        />
        <TooltipContent>{label}</TooltipContent>
      </Tooltip>
    );
  });
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <EscapeCloses />
      <KeyboardShortcuts />
      <div className="flex min-h-screen sm:h-screen sm:overflow-hidden">
        <div
          data-scroll-root=""
          className="@container flex min-w-0 flex-1 flex-col sm:h-full sm:overflow-y-auto sm:overscroll-contain"
        >
          {children}
        </div>
        <Sidebar />
      </div>
    </SidebarProvider>
  );
}

/** Escape closes the open sidebar panel. */
function EscapeCloses() {
  const { open, close } = useSidebar();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  return null;
}

function Sidebar() {
  const { open, active, chatKick, clearChatKick, close } = useSidebar();
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({
    startY: 0,
    lastY: 0,
    lastT: 0,
    active: false,
    velocity: 0,
  });

  useEffect(() => {
    if (!open) setExpanded(false);
  }, [open]);

  useEffect(() => {
    if (open) return;
    setDragging(false);
    setDragOffset(0);
  }, [open]);

  // Drag the mobile sheet down from its header to dismiss it.
  function onDragStart(event: ReactPointerEvent<HTMLDivElement>) {
    if (!open) return;
    if ((event.target as HTMLElement).closest("button")) return;
    dragRef.current = {
      startY: event.clientY,
      lastY: event.clientY,
      lastT: performance.now(),
      active: true,
      velocity: 0,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onDragMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag.active) return;
    const now = performance.now();
    const elapsed = now - drag.lastT;
    if (elapsed > 0) drag.velocity = (event.clientY - drag.lastY) / elapsed;
    drag.lastY = event.clientY;
    drag.lastT = now;
    setDragOffset(Math.max(0, event.clientY - drag.startY));
  }

  function onDragEnd(
    event: ReactPointerEvent<HTMLDivElement>,
    cancelled = false,
  ) {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    setDragging(false);
    const distance = Math.max(0, event.clientY - drag.startY);
    const height = event.currentTarget.parentElement?.clientHeight ?? 0;
    const shouldClose =
      !cancelled &&
      (distance > Math.min(160, height * 0.28) || drag.velocity > 0.6);
    setDragOffset(0);
    if (shouldClose) close();
  }

  // Scrolling the page behind the sheet closes it. The hook reports `false`
  // until it mounts, so the listener waits a couple of frames before arming.
  useEffect(() => {
    // Fullscreen scrolls the panel body only; the page behind cannot move.
    if (!open || !isMobile || expanded) return;
    let armed = false;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        armed = true;
      });
    });
    const onScroll = () => {
      if (armed) close();
    };
    window.addEventListener("scroll", onScroll, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open, close, isMobile, expanded]);

  return (
    <>
      <div
        aria-hidden
        onClick={close}
        className={cn(
          "fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 sm:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "relative hidden h-full w-0 shrink-0 overflow-hidden border-l border-border bg-background transition-[width] duration-300 ease-in-out sm:block",
          open ? "w-[26rem]" : "w-0 border-l-0",
        )}
      >
        <div className="relative flex h-full w-[26rem] flex-col">
          <Button
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label="Close panel"
            className="absolute top-3 right-3 z-10"
          >
            <X className="size-4" />
          </Button>
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            {open && active === "game" && <GamePanel />}
            {active === "resume" && <ResumePanel />}
            {active === "chat" && (
              <Suspense
                fallback={
                  <p className="text-xs text-muted-foreground">Loading chat…</p>
                }
              >
                <ChatPanel chatKick={chatKick} clearChatKick={clearChatKick} />
              </Suspense>
            )}
          </div>
        </div>
      </aside>

      <div
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 flex flex-col border-t border-border bg-background shadow-xl duration-300 ease-in-out sm:hidden",
          dragging
            ? "transition-[height,border-radius]"
            : "transition-[transform,height,border-radius]",
          expanded ? "h-dvh rounded-none" : "h-[75dvh] rounded-t-2xl",
        )}
        style={{
          transform: open ? `translateY(${dragOffset}px)` : "translateY(100%)",
          // Keep an inert sheet off-screen so its box cannot show through.
          visibility: open ? undefined : "hidden",
        }}
      >
        <div
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={(event) => onDragEnd(event, true)}
          className={cn(
            "relative flex h-14 shrink-0 touch-none items-center justify-end gap-1 px-3",
            dragging ? "cursor-grabbing" : "cursor-grab",
          )}
        >
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 h-1 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-border"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setExpanded((value) => !value)}
            aria-label={expanded ? "Exit fullscreen" : "Fullscreen"}
            aria-pressed={expanded}
          >
            {expanded ? (
              <Minimize2 className="size-4" />
            ) : (
              <Maximize2 className="size-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label="Close panel"
          >
            <X className="size-4" />
          </Button>
        </div>
        <div
          className={cn(
            "min-h-0 flex-1",
            active === "chat"
              ? "overflow-hidden px-4 pt-2 pb-[calc(env(safe-area-inset-bottom)_+_1rem)]"
              : "overflow-y-auto p-5 pb-[calc(env(safe-area-inset-bottom)_+_1.25rem)]",
          )}
        >
          {open && active === "game" && <GamePanel />}
          {active === "resume" && <ResumePanel />}
          {active === "chat" && (
            <Suspense
              fallback={
                <p className="text-xs text-muted-foreground">Loading chat…</p>
              }
            >
              <ChatPanel chatKick={chatKick} clearChatKick={clearChatKick} />
            </Suspense>
          )}
        </div>
      </div>
    </>
  );
}

/* ---------- Game ---------- */

function GamePanel() {
  return (
    <div className="flex h-full flex-col">
      <Suspense
        fallback={
          <p className="text-xs text-muted-foreground">Loading game…</p>
        }
      >
        <div className="mt-4 flex flex-1 items-start justify-center">
          <SpaceInvaders className="w-full max-w-sm" />
        </div>
      </Suspense>
    </div>
  );
}

/* ---------- Résumé ---------- */

function ResumePanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-2 pr-10">
        <p className="text-xs font-medium text-muted-foreground">Resume</p>
        <Button
          variant="ghost"
          size="sm"
          className="hidden sm:inline-flex"
          render={
            <a
              href="/resume/CV.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Open CV in a new tab"
            />
          }
        >
          Open
          <ArrowUpRight />
        </Button>
      </div>
      <iframe
        src="/resume/CV.pdf#view=FitH"
        title="Curriculum Vitae — Wahyu Ikbal Maulana"
        className="hidden min-h-0 w-full flex-1 rounded-xl border border-border bg-background [@media(min-width:640px)_and_(pointer:fine)]:block"
      />
      <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-paper-soft px-6 py-10 text-center [@media(min-width:640px)_and_(pointer:fine)]:hidden">
        <span className="grid size-10 place-items-center rounded-full bg-background text-muted-foreground">
          <FileText className="size-5" strokeWidth={1.6} />
        </span>
        <div>
          <p className="text-sm font-medium text-foreground">
            Curriculum Vitae
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Open the PDF to read or download Wahyu’s full resume in a new tab.
          </p>
        </div>
        <Button
          size="sm"
          render={
            <a
              href="/resume/CV.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Open CV in a new tab"
            />
          }
        >
          View résumé (PDF)
          <ArrowUpRight />
        </Button>
      </div>
    </div>
  );
}
