import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { homeFaq } from "@/data/aeo";
import { currentCompany, profile, sections } from "@/data/portfolio";
import { workPublished } from "@/lib/shared";
import { source } from "@/lib/source";

const baseURL =
  process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1";
const apiKey = process.env.OPENAI_API_KEY?.trim();
const modelId = process.env.OPENAI_MODEL?.trim() || "auto";

const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2_000;
const MAX_TOTAL_CHARS = 8_000;
const MAX_OUTPUT_TOKENS = 400;

const openai = createOpenAICompatible({
  name: "openai-compatible",
  baseURL,
  apiKey,
});

const workSummary = workPublished
  ? source
      .getPages()
      .map(
        (page) =>
          `- ${page.data.title} (${page.data.company}): ${page.data.description ?? ""}`,
      )
      .join("\n")
  : "";

/** Reference answers from the old homepage FAQ, kept as chat knowledge only. */
const faqKnowledge = homeFaq
  .map((item) => `Q: ${item.q}\nA: ${item.a}`)
  .join("\n\n");

const systemPrompt = [
  `You are the portfolio assistant for ${profile.name}, ${profile.role} based in ${profile.location}.`,
  "Answer questions about his work, background, stack, speaking, writing, and availability.",
  "Be concise and friendly. Reply in plain text only: no markdown, no bold or italic, no headings, no bullet characters, no code blocks. Separate paragraphs with a single line break when the answer is long.",
  "Never invent employers, projects, dates, or metrics. If a detail is unknown, say so and point to the contact links.",
  "",
  `Statement: ${profile.statement}`,
  "",
  `Current: ${profile.currentLabel} ${currentCompany.name}`,
  "",
  ...(workPublished
    ? [
        `Case studies:\n${workSummary}`,
        "",
        `Work section: ${sections.work.description}`,
        "",
      ]
    : []),
  `Reference answers:\n${faqKnowledge}`,
  "",
  `Writing: ${sections.articles.mediumUrl}`,
  "Contact: why@wahyuikbal.com",
].join("\n");

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!apiKey) {
          return new Response("Chat is not configured", { status: 503 });
        }

        const origin = request.headers.get("origin");
        if (origin) {
          try {
            if (new URL(origin).host !== new URL(request.url).host) {
              return new Response("Forbidden", { status: 403 });
            }
          } catch {
            return new Response("Forbidden", { status: 403 });
          }
        }

        const body = (await request.json().catch(() => null)) as {
          messages?: UIMessage[];
        } | null;
        const tooMany = (body?.messages?.length ?? 0) > MAX_MESSAGES;
        const messages = (body?.messages ?? []).slice(-MAX_MESSAGES);
        if (messages.length === 0 || tooMany) {
          return new Response("Invalid messages", { status: 400 });
        }

        let totalChars = 0;
        for (const message of messages) {
          const chars = message.parts.reduce(
            (sum, part) => sum + (part.type === "text" ? part.text.length : 0),
            0,
          );
          if (chars > MAX_MESSAGE_CHARS) {
            return new Response("Message too long", { status: 413 });
          }
          totalChars += chars;
        }
        if (totalChars > MAX_TOTAL_CHARS) {
          return new Response("Conversation too long", { status: 413 });
        }

        const result = streamText({
          model: openai(modelId),
          instructions: systemPrompt,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
          messages: await convertToModelMessages(messages),
          onError: ({ error }) => {
            console.error("[api/chat] stream error:", error);
          },
        });

        return result.toUIMessageStreamResponse();
      },
    },
  },
});
