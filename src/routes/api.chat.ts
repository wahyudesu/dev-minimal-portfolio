import { createFileRoute } from "@tanstack/react-router";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";
import { currentCompany, profile, sections, workItems } from "@/data/portfolio";

const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const workSummary = workItems
  .map((item) => `- ${item.title}: ${item.blurb}`)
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

        const body = (await request.json()) as { text?: string };
        const text = body.text?.trim();
        if (!text) return new Response("Missing text", { status: 400 });

        const result = streamText({
          model: openrouter.chat(
            process.env.OPENROUTER_MODEL ?? "anthropic/claude-sonnet-5.5",
          ),
          instructions: systemPrompt,
          prompt: text,
        });

        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          async start(controller) {
            try {
              for await (const chunk of result.textStream) {
                controller.enqueue(
                  encoder.encode(
                    `data: ${JSON.stringify({ type: "text-delta", text: chunk })}\n\n`,
                  ),
                );
              }
            } catch (error) {
              controller.error(error);
              return;
            }
            controller.close();
          },
        });

        return new Response(stream, {
          headers: {
            "content-type": "text/event-stream; charset=utf-8",
            "cache-control": "no-cache, no-transform",
            connection: "keep-alive",
          },
        });
      },
    },
  },
});
