import { services } from "@/data/aeo";
import {
  currentCompany,
  previousCompanies,
  profile,
  socials,
  talks,
} from "@/data/portfolio";

type JsonSchema = Record<string, unknown>;

type ToolDefinition = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonSchema;
  annotations: { readOnlyHint: boolean };
  execute: (input: Record<string, unknown>) => Promise<unknown>;
};

/**
 * WebMCP surface as of the 10 December 2026 draft: `Document.modelContext`.
 * Older Chrome builds exposed the same shape on `navigator.modelContext`.
 */
type ModelContext = {
  registerTool?: (
    tool: ToolDefinition,
    options?: { signal?: AbortSignal },
  ) => Promise<unknown>;
  provideContext?: (context: { tools: ToolDefinition[] }) => void;
};

const NO_INPUT: JsonSchema = {
  type: "object",
  properties: {},
  additionalProperties: false,
};

function getModelContext(): ModelContext | null {
  if (typeof document === "undefined") return null;
  const fromDocument = (document as unknown as { modelContext?: ModelContext })
    .modelContext;
  if (fromDocument) return fromDocument;
  if (typeof navigator === "undefined") return null;
  return (
    (navigator as unknown as { modelContext?: ModelContext }).modelContext ??
    null
  );
}

/** Read-only facts an agent can ask the portfolio for. */
function buildTools(): ToolDefinition[] {
  return [
    {
      name: "get_portfolio_profile",
      title: "Get profile",
      description:
        "Returns who Wahyu Ikbal Maulana is: role, location, current and previous companies, and a short statement.",
      inputSchema: NO_INPUT,
      annotations: { readOnlyHint: true },
      execute: async () => ({
        name: profile.name,
        role: profile.role,
        location: profile.location,
        statement: profile.statement,
        current: { company: currentCompany.name, role: "ML Engineer" },
        previous: previousCompanies.map((company) => company.name),
        email: profile.email.replace(/^mailto:/, ""),
      }),
    },
    {
      name: "list_ai_services",
      title: "List AI services",
      description:
        "Lists the AI implementation services offered: RAG chatbots, report automation, WhatsApp bots, dashboards, and team training.",
      inputSchema: NO_INPUT,
      annotations: { readOnlyHint: true },
      execute: async () =>
        services.map(({ name, description }) => ({ name, description })),
    },
    {
      name: "list_speaking_events",
      title: "List speaking events",
      description:
        "Lists past AI speaking and training sessions with their organizer and date.",
      inputSchema: NO_INPUT,
      annotations: { readOnlyHint: true },
      execute: async () =>
        talks.map((talk) => ({
          title: talk.title,
          organizer: talk.community,
          date: talk.date,
          url: talk.href,
        })),
    },
    {
      name: "get_contact_details",
      title: "Get contact details",
      description:
        "Returns the public email address and social profiles for collaboration inquiries.",
      inputSchema: NO_INPUT,
      annotations: { readOnlyHint: true },
      execute: async () => ({
        email: profile.email.replace(/^mailto:/, ""),
        profiles: socials.flatMap((social) =>
          social.href ? [{ name: social.label, url: social.href }] : [],
        ),
      }),
    },
  ];
}

/**
 * Registers the tools on the page's model context. No-op where WebMCP is not
 * available, so it is safe to call on every page. Returns a cleanup function.
 */
export function registerPortfolioTools() {
  const context = getModelContext();
  if (!context) return () => {};

  const tools = buildTools();
  const controller = new AbortController();

  if (typeof context.registerTool === "function") {
    for (const tool of tools) {
      Promise.resolve(
        context.registerTool(tool, { signal: controller.signal }),
      ).catch(() => {});
    }
  } else if (typeof context.provideContext === "function") {
    context.provideContext({ tools });
  } else {
    return () => {};
  }

  return () => controller.abort();
}
