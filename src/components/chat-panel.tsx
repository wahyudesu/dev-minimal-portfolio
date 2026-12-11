import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { CornerDownRight, Send } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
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

export type ChatKick = { id: number; text: string };

const chatTransport = new DefaultChatTransport({ api: "/api/chat" });

/** Declarative WebMCP annotation: lets agents discover and submit this form. */
const webMcpFormAttributes = {
  toolname: "ask_portfolio_assistant",
  tooldescription:
    "Ask the portfolio assistant a question about Wahyu Ikbal Maulana's experience, AI services, speaking, or availability.",
} as Record<string, string>;

function PanelHeading({
  title,
  // description,
}: {
  title: string;
  // description: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold text-foreground">{title}</p>
      {/*<p className="mt-1 text-xs text-muted-foreground">{description}</p>*/}
    </div>
  );
}

export default function ChatPanel({
  chatKick,
  clearChatKick,
}: {
  chatKick: ChatKick | null;
  clearChatKick: () => void;
}) {
  const [draft, setDraft] = useState("");
  const [regexStreamingId, setRegexStreamingId] = useState<string | null>(null);
  const handledKickRef = useRef(0);
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { messages, sendMessage, setMessages, status, error } = useChat({
    transport: chatTransport,
  });
  const busy =
    status === "submitted" ||
    status === "streaming" ||
    regexStreamingId !== null;
  const showSuggestions = messages.length === 0;

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamRegexReply = useCallback(
    (id: string, reply: string) => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
      const tokens = reply.match(/\S+\s*/g) ?? [reply];
      let index = 0;
      streamTimerRef.current = setInterval(() => {
        index += 1;
        const slice = tokens.slice(0, index).join("");
        setMessages((current) =>
          current.map((message) =>
            message.id === id
              ? { ...message, parts: [{ type: "text", text: slice }] }
              : message,
          ),
        );
        if (index >= tokens.length) {
          if (streamTimerRef.current) clearInterval(streamTimerRef.current);
          streamTimerRef.current = null;
          setRegexStreamingId(null);
        }
      }, 30);
    },
    [setMessages],
  );

  const sendText = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      setDraft("");
      const regexReply = matchRegexReply(text);
      if (regexReply) {
        const replyId = `regex-${Date.now()}`;
        setMessages((current) => [
          ...current,
          {
            id: `user-${Date.now()}`,
            role: "user",
            parts: [{ type: "text", text }],
          },
          {
            id: replyId,
            role: "assistant",
            parts: [{ type: "text", text: "" }],
          },
        ]);
        setRegexStreamingId(replyId);
        streamRegexReply(replyId, regexReply);
        return;
      }
      await sendMessage({ text });
    },
    [busy, sendMessage, setMessages, streamRegexReply],
  );

  useEffect(() => {
    if (!chatKick || chatKick.id <= handledKickRef.current) return;
    handledKickRef.current = chatKick.id;
    sendText(chatKick.text);
    clearChatKick();
  }, [chatKick, clearChatKick, sendText]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PanelHeading title="Ask me anything..." />

      <MessageScrollerProvider autoScroll>
        <MessageScroller className="mt-3 min-h-0 flex-1 sm:mt-4">
          <MessageScrollerViewport className="pr-1">
            <MessageScrollerContent className="gap-4 px-1 py-1">
              {messages.map((message) => {
                const text = message.parts
                  .map((part) => (part.type === "text" ? part.text : ""))
                  .join("");
                return (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <Message align={message.role === "user" ? "end" : "start"}>
                      <MessageContent>
                        <Bubble
                          align={message.role === "user" ? "end" : "start"}
                          variant={
                            message.role === "user" ? "default" : "muted"
                          }
                        >
                          <BubbleContent className="whitespace-pre-line">
                            {text}
                            {(regexStreamingId === message.id ||
                              (status === "streaming" &&
                                message.id ===
                                  messages[messages.length - 1]?.id)) && (
                              <span
                                className="inline-block w-0.5 animate-pulse bg-current opacity-70"
                                style={{ height: "1em" }}
                              />
                            )}
                          </BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                );
              })}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>

      {status === "submitted" && !showSuggestions && (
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

      {error && !busy && (
        <p className="mt-2 text-xs text-destructive">
          (connection issue — please try again)
        </p>
      )}

      {showSuggestions && !busy && (
        <div className="scrollbar-none mt-3 flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion}
              type="button"
              variant="outline"
              size="sm"
              className="h-7 shrink-0 rounded-full px-2.5 text-xs"
              onClick={() => sendText(suggestion)}
            >
              <CornerDownRight className="size-3 text-muted-foreground" />
              {suggestion}
            </Button>
          ))}
        </div>
      )}

      <form
        {...webMcpFormAttributes}
        className="mt-3 shrink-0"
        onSubmit={(event) => {
          event.preventDefault();
          sendText(draft);
        }}
      >
        <InputGroup className="h-12 sm:h-8">
          <InputGroupInput
            name="question"
            title="Your question for the portfolio assistant"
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
            variant="default"
            size="xs"
            aria-label="Send message"
            className="h-8 px-2.5 sm:h-6"
            disabled={!draft.trim() || busy}
          >
            Send
            <Send className="size-4 sm:size-3.5" />
          </InputGroupButton>
        </InputGroup>
      </form>

      <p className="mt-3 hidden text-xs leading-relaxed text-muted-foreground sm:block">
        Powered by AI — regex-first for common questions, LLM for everything
        else. For deeper questions, email me.
      </p>
    </div>
  );
}
