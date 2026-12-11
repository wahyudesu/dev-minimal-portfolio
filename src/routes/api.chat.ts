import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { homeFaq } from "@/data/aeo";
import { currentCompany, profile, sections } from "@/data/portfolio";
import { source } from "@/lib/source";

const baseURL =
  process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1";
const apiKey = process.env.OPENAI_API_KEY?.trim();
const modelId = process.env.OPENAI_MODEL?.trim() || "auto";

const openai = createOpenAICompatible({
  name: "openai-compatible",
  baseURL,
  apiKey,
});

const workSummary = source
  .getPages()
  .map(
    (page) =>
      `- ${page.data.title} (${page.data.company}): ${page.data.description ?? ""}`,
  )
  .join("\n");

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
  `Case studies:\n${workSummary}`,
  "",
  `Reference answers:\n${faqKnowledge}`,
  "",
  `Work section: ${sections.work.description}`,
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

        const body = (await request.json()) as { messages?: UIMessage[] };
        const messages = body.messages ?? [];
        if (messages.length === 0) {
          return new Response("Missing messages", { status: 400 });
        }

        const result = streamText({
          model: openai(modelId),
          instructions: systemPrompt,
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
