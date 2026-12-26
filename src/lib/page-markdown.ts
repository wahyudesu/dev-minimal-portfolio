import {
  serviceSteps,
  services,
  speakingFaq,
  speakingFormats,
  speakingTopics,
} from "@/data/aeo";
import { profile, talks } from "@/data/portfolio";
import {
  type ContentPage,
  renderHomeMarkdown,
  renderPageMarkdown,
} from "@/lib/agent-docs";
import { siteUrl, workPublished } from "@/lib/shared";
import { source } from "@/lib/source";

function introParagraphs() {
  return profile.intro.map((paragraph) =>
    paragraph.map((part) => part.text).join(""),
  );
}

export function homeMarkdown() {
  return renderHomeMarkdown({
    name: profile.name,
    role: profile.role,
    location: profile.location,
    intro: introParagraphs(),
    email: profile.email.replace(/^mailto:/, ""),
    links: [
      { label: "AI implementation services", url: `${siteUrl}/jasa-ai` },
      { label: "AI speaker & trainer", url: `${siteUrl}/pembicara-ai` },
      ...(workPublished
        ? [{ label: "Selected work", url: `${siteUrl}/work` }]
        : []),
      { label: "About", url: `${siteUrl}/about` },
      { label: "Contact", url: `${siteUrl}/contact` },
      { label: "Privacy", url: `${siteUrl}/privacy` },
      { label: "Site index for AI assistants", url: `${siteUrl}/llms.txt` },
      { label: "Sitemap", url: `${siteUrl}/sitemap.xml` },
    ],
    fullTextUrl: workPublished ? `${siteUrl}/llms-full.txt` : undefined,
  });
}

const servicesPage: ContentPage = {
  title: "Jasa Implementasi AI & AI Engineer di Surabaya",
  description:
    "Jasa implementasi AI di Surabaya: RAG chatbot untuk dokumen internal, otomasi laporan, WhatsApp bot, dashboard UMKM, dan pelatihan data science untuk tim.",
  url: `${siteUrl}/jasa-ai`,
  blocks: [
    {
      heading: "Layanan",
      body: [],
      bullets: services.map(
        (service) => `${service.name} — ${service.description}`,
      ),
    },
    {
      heading: "Cara kerja",
      body: [],
      bullets: serviceSteps.map((step) => `${step.name}: ${step.detail}`),
    },
    {
      heading: "Kontak",
      body: [
        "Ceritakan singkat masalah, data yang tersedia, dan tenggatnya. Balasan pertama berisi estimasi cakupan dan tahapan. Email: why@wahyuikbal.com.",
      ],
    },
  ],
};

const speakingPage: ContentPage = {
  title: "AI Speaker & Trainer untuk Event, Kampus, dan Perusahaan",
  description:
    "AI speaker dan trainer di Surabaya. 8 sesi untuk kampus, komunitas teknologi, dan perusahaan — topik AI agent, data science, dan membangun produk AI yang dipakai.",
  url: `${siteUrl}/pembicara-ai`,
  blocks: [
    {
      heading: "Topik",
      body: [],
      bullets: speakingTopics.map(
        (topic) => `${topic.title} — ${topic.description} (${topic.event})`,
      ),
    },
    {
      heading: "Riwayat mengisi acara",
      body: [],
      bullets: talks.map(
        (talk) =>
          `${talk.date}: ${talk.title}${talk.community ? ` — ${talk.community}` : ""}`,
      ),
    },
    {
      heading: "Format sesi",
      body: [],
      bullets: speakingFormats.map(
        (format) => `${format.name}: ${format.detail}`,
      ),
    },
    {
      heading: "Pertanyaan yang sering muncul",
      body: speakingFaq.map((item) => `${item.q} — ${item.a}`),
    },
    {
      heading: "Kontak",
      body: [
        "Sertakan tanggal, durasi, audiens, dan topik yang diinginkan. Email: why@wahyuikbal.com.",
      ],
    },
  ],
};

export function servicesMarkdown() {
  return renderPageMarkdown(servicesPage);
}

export function speakingMarkdown() {
  return renderPageMarkdown(speakingPage);
}

export function workIndexMarkdown() {
  const lines = [
    "# Selected Work",
    "",
    "> A look at what I'm building — the problem, the approach, and what shipped.",
    "",
    "## Case studies",
    "",
  ];

  for (const page of source.getPages()) {
    lines.push(
      `- [${page.data.title}](${siteUrl}${page.url}) — ${page.data.company}: ${page.data.description ?? ""}`,
    );
    lines.push(`  - Markdown: ${siteUrl}${page.url}.md`);
  }

  lines.push("", `Source: ${siteUrl}/work`, "");
  return lines.join("\n");
}
