import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { createFileRoute } from "@tanstack/react-router";
import { streamText } from "ai";
import { currentCompany, profile, sections } from "@/data/portfolio";
import { source } from "@/lib/source";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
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
        if (!process.env.OPENROUTER_API_KEY) {
          return new Response("Chat is not configured", { status: 503 });
        }

        const body = (await request.json()) as {
          text?: string;
          messages?: Array<{ role: string; content: string }>;
        };
        const text = body.text?.trim();
        if (!text) return new Response("Missing text", { status: 400 });

        const messages = body.messages ?? [];
        const result = streamText({
          model: openrouter.chat(
            process.env.OPENROUTER_MODEL ?? "anthropic/claude-sonnet-5.5",
          ),
          instructions: systemPrompt,
          messages: [
            ...messages.map((m) => ({
              role: m.role as "user" | "assistant",
              content: m.content,
            })),
            { role: "user", content: text },
          ],
        });

        return result.toDataStreamResponse();
      },
    },
  },
});
