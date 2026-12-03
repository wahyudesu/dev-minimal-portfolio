import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { currentCompany, profile, sections } from "@/data/portfolio";
import { source } from "@/lib/source";

const openai = createOpenAICompatible({
  name: "openai-compatible",
  baseURL: process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1",
  apiKey: process.env.OPENAI_API_KEY,
});

const workSummary = source
  .getPages()
  .map(
    (page) =>
      `- ${page.data.title} (${page.data.company}): ${page.data.description ?? ""}`,
  )
  .join("\n");

const systemPrompt = [
  `You are the portfolio assistant for ${profile.name}, ${profile.role} based in ${profile.location}.`,
  "Answer questions about his work, background, stack, speaking, writing, and availability.",
  'Be concise and friendly. Use plain text; short paragraphs and "-" lists are fine.',
  "Never invent employers, projects, dates, or metrics. If a detail is unknown, say so and point to the contact links.",
  "",
  `Statement: ${profile.statement}`,
  "",
  `Current: ${profile.currentLabel} ${currentCompany.name}`,
  "",
  `Case studies:\n${workSummary}`,
  "",
  `Work section: ${sections.work.description}`,
  `Writing: ${sections.articles.mediumUrl}`,
  "Contact: hello@wahyuikbal.com",
].join("\n");

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const model = process.env.OPENAI_MODEL;
        if (!process.env.OPENAI_API_KEY || !model) {
          return new Response("Chat is not configured", { status: 503 });
        }

        const body = (await request.json()) as { messages?: UIMessage[] };
        const messages = body.messages ?? [];
        if (messages.length === 0) {
          return new Response("Missing messages", { status: 400 });
        }

        const result = streamText({
          model: openai(model),
          instructions: systemPrompt,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse();
      },
    },
  },
});
