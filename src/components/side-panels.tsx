import { cn } from "cn";
import {
  CornerDownRight,
  FileText,
  Gamepad2,
  MessageSquare,
  Send,
  X,
} from "lucide-react";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { HelpPopover } from "@/components/ui/help-popover";
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Message, MessageContent } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { matchRegexReply } from "@/data/chat-regex";
import { suggestions } from "@/data/portfolio";

type PanelKey = "game" | "resume" | "chat";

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

type ChatKick = { id: number; text: string };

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
      <HelpPopover key={key} title={label}>
        <Button
          variant={selected ? "secondary" : "ghost"}
          size="icon"
          aria-label={label}
          aria-pressed={selected}
          onClick={() => toggle(key)}
        >
          <Icon className="size-[18px]" strokeWidth={1.8} />
        </Button>
      </HelpPopover>
    );
  });
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <EscapeCloses />
      <div className="flex min-h-screen sm:h-screen sm:overflow-hidden">
        <div className="flex min-w-0 flex-1 flex-col sm:h-full sm:overflow-y-auto sm:overscroll-contain">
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
  const { open, active, close } = useSidebar();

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
          "fixed inset-y-0 right-0 z-50 w-[min(26rem,100vw)] overflow-hidden border-l border-border bg-background shadow-xl transition-transform duration-300 ease-in-out sm:static sm:z-auto sm:h-full sm:shrink-0 sm:translate-x-0 sm:shadow-none sm:transition-[width] sm:duration-300",
          open
            ? "translate-x-0 sm:w-[26rem]"
            : "translate-x-full sm:w-0 sm:border-l-0",
        )}
      >
        <div className="flex h-full w-[min(26rem,100vw)] flex-col">
          <div className="flex h-20 shrink-0 items-center justify-end border-b border-border px-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={close}
              aria-label="Close panel"
            >
              <X className="size-4" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            {active === "game" && <GamePanel />}
            {active === "resume" && <ResumePanel />}
            {active === "chat" && <ChatPanel />}
          </div>
        </div>
      </aside>
    </>
  );
}

/** Title block shared by the three sidebar panels. */
function PanelHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

/* ---------- Game ---------- */

function GamePanel() {
  return (
    <div className="flex h-full flex-col">
      <div className="mt-4 flex flex-1 items-center justify-center rounded-xl border border-dashed border-border bg-paper-soft px-6 py-12 text-center">
        <p className="text-sm text-muted-foreground">
          In progress — check back soon.
        </p>
      </div>
    </div>
  );
}

/* ---------- Résumé ---------- */

function ResumePanel() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <svg
        viewBox="0 0 96 120"
        className="h-28 w-auto"
        fill="none"
        aria-hidden="true"
      >
        {/* document body */}
        <path
          d="M20 8h38l18 18v86a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4Z"
          className="fill-paper-soft stroke-border"
          strokeWidth="2"
        />
        {/* folded corner */}
        <path
          d="M58 8v14a4 4 0 0 0 4 4h14"
          className="stroke-border"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* text lines */}
        <path
          d="M26 42h44M26 52h44M26 62h32"
          className="stroke-muted-foreground/50"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* PDF badge */}
        <rect
          x="24"
          y="76"
          width="34"
          height="18"
          rx="4"
          className="fill-destructive/15 stroke-destructive/60"
          strokeWidth="2"
        />
        <text
          x="41"
          y="89"
          textAnchor="middle"
          className="fill-destructive text-[11px] font-semibold"
        >
          PDF
        </text>
        {/* open-in-new arrow */}
        <circle
          cx="70"
          cy="88"
          r="12"
          className="fill-background stroke-border"
          strokeWidth="2"
        />
        <path
          d="M66 92l8-8m0 0h-6m6 0v6"
          className="stroke-muted-foreground"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <Button
        render={<a href="/resume/CV.pdf" target="_blank" rel="noreferrer" />}
      >
        View CV (PDF)
      </Button>
    </div>
  );
}

/* ---------- Chat ---------- */

type ChatMessage = {
  id: string;
  from: "you" | "me";
  text: string;
  isStreaming?: boolean;
};

const TYPING_SPEED = 18;
const THINKING_DELAY = 400;

function typeText(
  targetId: string,
  fullText: string,
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
): Promise<void> {
  return new Promise((resolve) => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        i++;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === targetId ? { ...m, text: fullText.slice(0, i) } : m,
          ),
        );
      } else {
        clearInterval(interval);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === targetId ? { ...m, isStreaming: false } : m,
          ),
        );
        resolve();
      }
    }, TYPING_SPEED);
  });
}

function ChatPanel() {
  const { chatKick, clearChatKick } = useSidebar();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      from: "me",
      text: "Ask me something…",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [isReplying, setIsReplying] = useState(false);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const idRef = useRef(1);
  const handledKickRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const sendText = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setShowSuggestions(false);
    setIsReplying(true);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const userId = `user-${idRef.current++}`;
    setMessages((prev) => [...prev, { id: userId, from: "you", text }]);
    setDraft("");

    await new Promise((r) => setTimeout(r, THINKING_DELAY));
    if (controller.signal.aborted) return;

    const regexReply = matchRegexReply(text);
    const replyId = `reply-${idRef.current++}`;

    if (regexReply) {
      setMessages((prev) => [
        ...prev,
        { id: replyId, from: "me", text: "", isStreaming: true },
      ]);
      void typeText(replyId, regexReply, setMessages);
      setIsReplying(false);
      return;
    }

    setMessages((prev) => [
      ...prev,
      { id: replyId, from: "me", text: "", isStreaming: true },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Chat request failed: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === replyId
              ? { ...m, isStreaming: false, text: "(no stream)" }
              : m,
          ),
        );
        setIsReplying(false);
        return;
      }

      const decoder = new TextDecoder();
      let accumulated = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done || controller.signal.aborted) break;
        const chunk = decoder.decode(value);
        for (const line of chunk.split("\n")) {
          const trimmed = line.trimStart();
          if (trimmed.startsWith("data: ")) {
            const jsonStr = trimmed.slice(6).trim();
            if (!jsonStr) continue;
            try {
              const parsed = JSON.parse(jsonStr);
              if (
                (parsed.type === "text-delta" ||
                  parsed.type === "text_delta") &&
                typeof parsed.text === "string"
              ) {
                accumulated += parsed.text;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === replyId ? { ...m, text: accumulated } : m,
                  ),
                );
              }
            } catch {}
          }
        }
      }
    } catch (_err) {
      if (controller.signal.aborted) return;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === replyId
            ? {
                ...m,
                isStreaming: false,
                text: "(connection issue — please try again)",
              }
            : m,
        ),
      );
    } finally {
      setIsReplying(false);
    }
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const sendRef = useRef(sendText);
  sendRef.current = sendText;

  useEffect(() => {
    if (!chatKick || chatKick.id <= handledKickRef.current) return;
    handledKickRef.current = chatKick.id;
    sendRef.current(chatKick.text);
    clearChatKick();
  }, [chatKick, clearChatKick]);

  return (
    <div className="flex h-full flex-col">
      <PanelHeading title="Chat" description="Ask me something…" />

      <MessageScrollerProvider autoScroll>
        <MessageScroller className="mt-4 min-h-0 flex-1">
          <MessageScrollerViewport className="pr-1">
            <MessageScrollerContent className="gap-4 px-1 py-1">
              {messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.from === "you"}
                >
                  <Message align={message.from === "you" ? "end" : "start"}>
                    <MessageContent>
                      <Bubble
                        align={message.from === "you" ? "end" : "start"}
                        variant={message.from === "you" ? "default" : "muted"}
                      >
                        <BubbleContent>{message.text}</BubbleContent>
                        {message.isStreaming && (
                          <span
                            className="inline-block w-0.5 animate-pulse bg-current opacity-70"
                            style={{ height: "1em" }}
                          />
                        )}
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>

      {isReplying && !showSuggestions && (
        <p className="mt-2 flex items-center gap-1.5 text-xs italic text-muted-foreground">
          <span className="flex gap-0.5">
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
              style={{ animationDelay: "300ms" }}
            />
          </span>
        </p>
      )}

      {showSuggestions && !isReplying && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant="outline"
              size="sm"
              className="h-7 rounded-full px-2.5 text-xs"
              onClick={() => sendText(suggestion)}
            >
              <CornerDownRight className="size-3 text-muted-foreground" />
              {suggestion}
            </Button>
          ))}
        </div>
      )}

      <form
        className="mt-3"
        onSubmit={(event) => {
          event.preventDefault();
          sendText(draft);
        }}
      >
        <InputGroup>
          <InputGroupInput
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a message…"
            aria-label="Type a message"
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                sendText(draft);
              }
            }}
          />
          <InputGroupButton
            type="submit"
            size="icon-xs"
            aria-label="Send message"
            disabled={!draft.trim() || isReplying}
          >
            <Send className="size-4" />
          </InputGroupButton>
        </InputGroup>
      </form>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Powered by AI — regex-first for common questions, LLM for everything
        else. For deeper questions, email me.
      </p>
    </div>
  );
}
