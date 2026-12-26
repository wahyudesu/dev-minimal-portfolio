import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/data/aeo";
import { credentials, profile, socials, talks } from "@/data/portfolio";
import { agentWhenToUse } from "@/lib/agent-docs";
import { siteUrl, workPublished } from "@/lib/shared";
import { source } from "@/lib/source";

/**
 * Site index for language models, following the llmstxt.org convention:
 * one H1, a blockquote summary, then link sections.
 */
function buildIndex() {
  const work = workPublished ? source.getPages() : [];
  const lines: string[] = [];

  lines.push(`# ${profile.name} — AI/ML Engineer & AI Speaker, Surabaya`, "");
  lines.push(
    "> AI/ML Engineer based in Surabaya, Indonesia. Builds production AI systems — RAG chatbots, LLM agents, and report automation — and speaks on AI engineering and data science.",
    "",
  );

  lines.push("## Identity", "");
  lines.push(`- Name: ${profile.name}`);
  lines.push("- Role: AI/ML Engineer & AI Speaker");
  lines.push(`- Location: ${profile.location}`);
  lines.push("- Current: ML Engineer at Insignia.ai (https://insignia.co.id)");
  lines.push(
    "- Previously: AIWorkerX, PT PAL ID x PENS, Perfect10.ai, 80& Company",
  );
  lines.push(`- Email: ${profile.email.replace(/^mailto:/, "")}`);
  for (const social of socials) {
    if (social.href) lines.push(`- ${social.label}: ${social.href}`);
  }
  lines.push("");

  lines.push(agentWhenToUse, "");

  lines.push("## Services (Bahasa Indonesia)", "");
  lines.push(
    `- [Jasa implementasi AI](${siteUrl}/jasa-ai): ${services
      .map((service) => service.name)
      .join("; ")}.`,
  );
  lines.push(
    `- [AI speaker & trainer](${siteUrl}/pembicara-ai): tech talks, hands-on workshops, and corporate training on AI agents, data science, and AI engineering.`,
  );
  lines.push("");

  lines.push("## Trust pages", "");
  lines.push(
    `- [About](${siteUrl}/about): background, open source, speaking, credentials.`,
  );
  lines.push(
    `- [Contact](${siteUrl}/contact): email, what to include, other profiles.`,
  );
  lines.push(
    `- [Privacy](${siteUrl}/privacy): analytics, AI assistant handling, no ads or data selling.`,
  );
  lines.push("");

  if (work.length) {
    lines.push("## Case studies", "");
    for (const page of work) {
      lines.push(
        `- [${page.data.title}](${siteUrl}${page.url}) — ${page.data.company}: ${page.data.description ?? ""}`,
      );
      lines.push(`  - Markdown: ${siteUrl}${page.url}.md`);
    }
    lines.push("");
  }

  lines.push("## Speaking history", "");
  for (const talk of talks) {
    const organizer = talk.community ? ` — ${talk.community}` : "";
    lines.push(`- ${talk.date}: ${talk.title}${organizer}`);
  }
  lines.push("");

  lines.push("## Certifications", "");
  for (const credential of credentials) {
    lines.push(`- ${credential.title} — ${credential.issuer}`);
  }
  lines.push("");

  if (workPublished) {
    lines.push("## Full text", "");
    lines.push(`- ${siteUrl}/llms-full.txt — every case study in markdown`);
    lines.push("");
  }

  return lines.join("\n");
}

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildIndex(), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=86400",
          },
        }),
    },
  },
});
