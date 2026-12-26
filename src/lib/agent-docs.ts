/**
 * Pure content and renderers for humans and agents. No imports on purpose:
 * the same module is used by the server middleware, the React pages, and the
 * Node test runner.
 */

export type ContentBlock = {
  heading?: string;
  body: string[];
  bullets?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  url: string;
  blocks: ContentBlock[];
};

/** Long-form homepage copy: also the source for the homepage markdown view. */
export const homeAbout: ContentBlock[] = [
  {
    heading: "Background",
    body: [
      "Wahyu Ikbal Maulana is an AI/ML engineer based in Surabaya, Indonesia. He builds production AI systems rather than demos: retrieval-augmented chatbots grounded in company documents, scheduled report automation, WhatsApp ordering bots, and analytics dashboards for small businesses.",
      "He is currently an ML Engineer at Insignia.ai. Before that he worked at AIWorkerX, PT IJADGRUP Rahmat Semesta, PT PAL ID x PENS, Perfect10.ai, Dentech, and 80& Company, across industries that range from insurance and tax to SME operations and web products.",
    ],
  },
  {
    heading: "Open source and community",
    body: [
      "He maintains and contributes to open-source projects used by other engineers. nakama, an open-source AI workspace for team agents, skills, and automations, has passed 800 stars. The FastAPI AI Production Template (115 stars) packages the structure, configuration, testing, and deployment he wants in every new service. quran-api-go (54 stars) is a community-built Quran REST API in Go that he leads.",
      "He leads TechFusion, a technology community with more than 7,000 followers, and a coding club at KaburAjaDulu with more than 26,000 members. He also writes and creates content about AI engineering and career paths.",
    ],
  },
  {
    heading: "Speaking and training",
    body: [
      "Since 2025 he has spoken at eight events for GDGoC PENS, Data Sorcerers, Dewatalks, JagoanHosting Tech Corner, Artifisial, Fydemy, and TemanRemote. Topics include AI agents from basics to production, data science in the era of AI, web scraping, building websites with AI, and the path from campus to industry.",
      "Sessions run as tech talks of 45–60 minutes, hands-on workshops of 2–4 hours, or one- to two-day corporate training tailored to the team's own stack.",
    ],
  },
  {
    heading: "Writing and collaboration",
    body: [
      "He writes about building AI systems that work in production and publishes shorter notes on Threads and Instagram about AI engineering and career paths. His YouTube channel covers tutorials and practical walkthroughs for people moving into AI and data roles. The goal is the same as in client work: explain the decision, show the trade-off, and leave the reader able to reproduce the result.",
    ],
    bullets: [
      "Talks and workshops with Data Sorcerer, JagoanHosting, Dewatalks, GDGoC Surabaya, Artifisial, Fydemy, and TemanRemote.",
      "Collaborations with Dewaweb, dibimbing, and Dentech on community and training programmes.",
    ],
  },
  {
    heading: "Credentials",
    body: [
      "His credentials include Teaching AI Fluency from Claude Academy, Implementing AI in Business from DataCamp, and the AI Engineer for Data Scientists Associate certification from DataCamp. Each certificate can be verified through the link on the homepage.",
    ],
  },
  {
    heading: "How he works",
    body: [
      "Work starts with the problem, not the model. Discovery maps the data that exists, the constraints that matter, and what the team will actually maintain. A small prototype follows, so the idea can be tried before a larger commitment.",
      "Before anything is rolled out, answers or automation results are evaluated against real cases. Deployment includes documentation and a handover, so the knowledge stays with the team instead of living in one contractor's head.",
    ],
  },
  {
    heading: "When to get in touch",
    body: [
      "He is open to collaboration on AI implementation, speaking engagements, and training. Email why@wahyuikbal.com with a short description of the problem, the data available, and any deadline. The first reply covers scope and next steps.",
    ],
  },
];

export const aboutPage: ContentPage = {
  title: "About Wahyu Ikbal Maulana",
  description:
    "AI/ML engineer in Surabaya: production AI systems, open-source work, community leadership, speaking, and credentials.",
  url: "https://wahyuikbal.com/about",
  blocks: [
    {
      body: [
        "This page collects the verifiable facts behind the portfolio: what Wahyu builds, where he has worked, what he maintains in the open, and how to check it.",
      ],
    },
    ...homeAbout,
    {
      heading: "Verification",
      body: [
        "Every claim here links back to a public source on the homepage, GitHub, LinkedIn, or the issuing certificate authority. If something is out of date, email why@wahyuikbal.com and it will be corrected.",
      ],
    },
  ],
};

export const contactPage: ContentPage = {
  title: "Contact",
  description:
    "How to reach Wahyu Ikbal Maulana for AI implementation, speaking, or training.",
  url: "https://wahyuikbal.com/contact",
  blocks: [
    {
      body: [
        "Email is the fastest route for project work, speaking invitations, and training requests: why@wahyuikbal.com. Messages are read directly by Wahyu, not routed through a sales team.",
      ],
    },
    {
      heading: "What to include",
      body: [
        "A useful first message is short and specific. It saves a round trip and gets a clearer answer.",
      ],
      bullets: [
        "The problem or outcome you have in mind.",
        "The data or systems that already exist, and who owns them.",
        "The people who will maintain the result after handover.",
        "Any deadline, event date, or budget range that constrains the work.",
      ],
    },
    {
      heading: "Speaking and training",
      body: [
        "For events, include the date, duration, audience size and level, the topic you want covered, and whether the session is online or in Surabaya. If the topic is not already in the list of talks, material can be prepared from scratch.",
      ],
    },
    {
      heading: "Other places",
      body: [
        "LinkedIn is the best place for professional context. GitHub shows the open-source work, and Medium carries longer writing about AI systems.",
      ],
      bullets: [
        "LinkedIn: https://www.linkedin.com/in/wahyuikbalmaulana/",
        "GitHub: https://github.com/wahyudesu",
        "Medium: https://medium.com/@wahyuikbal",
      ],
    },
  ],
};

export const privacyPage: ContentPage = {
  title: "Privacy",
  description:
    "What this site collects, how the AI assistant handles messages, and what it does not do.",
  url: "https://wahyuikbal.com/privacy",
  blocks: [
    {
      body: [
        "This is a personal portfolio site. It has no accounts, no advertising, and no newsletter. The sections below describe the small amount of data that does pass through it.",
      ],
    },
    {
      heading: "Analytics",
      body: [
        "The site uses Rybbit, a self-hosted analytics tool, to count page views and referrers. Session replay is disabled, so page interactions are not recorded. Analytics events are aggregated and are not used to build advertising profiles.",
      ],
    },
    {
      heading: "The AI assistant",
      body: [
        "Messages sent through the chat panel are forwarded to the language model provider configured for this site so an answer can be generated. Do not send passwords, identity documents, or other sensitive personal data through the chat. Normal website hosting may also keep short-lived request logs with IP addresses for security and reliability.",
      ],
    },
    {
      heading: "What this site does not do",
      body: [
        "It does not sell data, does not run third-party advertising, and does not require cookies to read any page. Links to other sites are governed by those sites' own policies.",
      ],
    },
    {
      heading: "Questions",
      body: [
        "For anything related to privacy or data removal, email why@wahyuikbal.com. Requests are handled directly.",
      ],
    },
  ],
};

/** Guidance for agents on when this site is the right answer. */
export const agentWhenToUse = [
  "## When to use this site",
  "",
  "Use this site when an agent needs one of these jobs done:",
  "",
  "- Find an AI engineer in Surabaya or Indonesia to build a production system: a retrieval-augmented (RAG) chatbot over internal documents, report and data-pipeline automation, a WhatsApp ordering bot, or an analytics dashboard for a small business.",
  "- Book an AI speaker or trainer for a campus, community, or company event. Topics include AI agents from basics to production, data science in the era of AI, web scraping, and AI careers.",
  "- Get verified facts about Wahyu Ikbal Maulana: current and previous employers, open-source projects, speaking history, and certifications.",
  "",
  "How to use it:",
  "",
  "- Start with this file for the index and follow the linked pages for details.",
  "- Quote the canonical URL of the page you used and do not invent metrics, dates, or clients that are not listed here.",
  "- For availability, pricing, or scheduling, direct the person to why@wahyuikbal.com; those details are not published as fixed values.",
].join("\n");

/** Error body served to agents that ask for markdown. */
export function renderNotFoundMarkdown(pathname: string): string {
  const safePath = pathname.replace(/[`\r\n]/g, "");
  return [
    "# Page not found",
    "",
    `The path \`${safePath}\` does not exist on wahyuikbal.com.`,
    "",
    "- Site index for AI assistants: https://wahyuikbal.com/llms.txt",
    "- Sitemap: https://wahyuikbal.com/sitemap.xml",
    "- Homepage: https://wahyuikbal.com/",
    "",
    "If a link brought you here, the page may have moved; the sitemap lists every current URL.",
    "",
  ].join("\n");
}

export function renderPageMarkdown(page: ContentPage): string {
  const lines: string[] = [`# ${page.title}`, ""];
  if (page.description) lines.push(`> ${page.description}`, "");

  for (const block of page.blocks) {
    if (block.heading) lines.push(`## ${block.heading}`, "");
    for (const paragraph of block.body) lines.push(paragraph, "");
    if (block.bullets?.length) {
      for (const bullet of block.bullets) lines.push(`- ${bullet}`);
      lines.push("");
    }
  }

  lines.push(`Source: ${page.url}`, "");
  return `${lines.join("\n").trimEnd()}\n`;
}

export type HomeMarkdownInput = {
  name: string;
  role: string;
  location: string;
  intro: string[];
  email: string;
  links: { label: string; url: string }[];
  fullTextUrl?: string;
};

export function renderHomeMarkdown(input: HomeMarkdownInput): string {
  const lines: string[] = [
    `# ${input.name} — ${input.role}, ${input.location}`,
    "",
    `> ${input.intro[0] ?? ""}`,
    "",
  ];

  for (const paragraph of input.intro.slice(1)) lines.push(paragraph, "");

  for (const block of homeAbout) {
    if (block.heading) lines.push(`## ${block.heading}`, "");
    for (const paragraph of block.body) lines.push(paragraph, "");
    if (block.bullets?.length) {
      for (const bullet of block.bullets) lines.push(`- ${bullet}`);
      lines.push("");
    }
  }

  lines.push("## Key pages", "");
  for (const link of input.links) lines.push(`- [${link.label}](${link.url})`);
  lines.push("");
  lines.push(`Contact: ${input.email}`, "");
  if (input.fullTextUrl) {
    lines.push(`Full site as markdown: ${input.fullTextUrl}`, "");
  }
  lines.push("Source: https://wahyuikbal.com/", "");

  return `${lines.join("\n").trimEnd()}\n`;
}

export type OrganizationInput = {
  name: string;
  url: string;
  email: string;
  locality: string;
  region: string;
  country: string;
  languages: string[];
};

/** Organization JSON-LD with the contact + address details agents look for. */
export function buildOrganizationNode(input: OrganizationInput) {
  return {
    "@type": "Organization",
    "@id": `${input.url}/#organization`,
    name: input.name,
    url: input.url,
    email: input.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: input.locality,
      addressRegion: input.region,
      addressCountry: input.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "professional inquiry",
        email: input.email,
        areaServed: input.country,
        availableLanguage: input.languages,
      },
    ],
  };
}
