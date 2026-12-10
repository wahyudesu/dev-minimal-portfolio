import { currentCompany, profile, socials, type Talk } from "@/data/portfolio";
import { buildOrganizationNode } from "@/lib/agent-docs";
import { siteUrl } from "@/lib/shared";

const abs = (path: string) => `${siteUrl}${path}`;

/** Stable node ids let answer engines join the person, site and pages. */
export const PERSON_ID = `${siteUrl}/#person`;
export const WEBSITE_ID = `${siteUrl}/#website`;
export const ORGANIZATION_ID = `${siteUrl}/#organization`;

export type Crumb = { name: string; path: string };

export type HeadScript = { type: string; children: string };

const MONTH_INDEX: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

/** "December 2026" → "2026-12". Only the precision the source data has. */
function monthDate(date: string) {
  const [month, year] = date.split(" ");
  return `${year}-${MONTH_INDEX[month] ?? "01"}`;
}

export function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: siteUrl,
    image: abs(profile.avatar),
    jobTitle: "AI/ML Engineer & AI Speaker",
    description:
      "AI/ML Engineer based in Surabaya, Indonesia. Builds production AI systems — RAG chatbots, automation, and LLM agents — and speaks on AI engineering and data science.",
    email: profile.email.replace(/^mailto:/, ""),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surabaya",
      addressRegion: "East Java",
      addressCountry: "ID",
    },
    sameAs: socials.flatMap((social) => (social.href ? [social.href] : [])),
    knowsAbout: [
      "Artificial intelligence",
      "Machine learning",
      "AI engineering",
      "Retrieval-augmented generation",
      "Large language models",
      "AI agents",
      "Data science",
      "Python",
      "TypeScript",
      "PyTorch",
      "FastAPI",
      "Go",
      "PostgreSQL",
      "Apache Airflow",
      "Docker",
      "Amazon Web Services",
      "Google Cloud Platform",
      "LangChain",
      "Vercel AI SDK",
    ],
    worksFor: {
      "@type": "Organization",
      name: currentCompany.name,
      url: currentCompany.url,
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteUrl,
    name: `${profile.name} — ${profile.role}`,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function profilePageNode(path = "/") {
  return {
    "@type": "ProfilePage",
    "@id": `${abs(path)}#profilepage`,
    url: abs(path),
    name: `${profile.name} — ${profile.role}`,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export function organizationNode() {
  return buildOrganizationNode({
    name: `${profile.name} — AI Engineering`,
    url: siteUrl,
    email: profile.email.replace(/^mailto:/, ""),
    locality: "Surabaya",
    region: "East Java",
    country: "ID",
    languages: ["en", "id"],
  });
}

export function breadcrumbNode(items: Crumb[]) {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(last?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function itemListNode(
  path: string,
  items: { name: string; path: string }[],
) {
  return {
    "@type": "ItemList",
    "@id": `${abs(path)}#items`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: abs(item.path),
    })),
  };
}

export function techArticleNode(input: {
  slug: string;
  title: string;
  description: string;
  image: string;
  company: string;
}) {
  const path = `/work/${input.slug}`;
  return {
    "@type": "TechArticle",
    "@id": `${abs(path)}#article`,
    headline: input.title,
    description: input.description,
    url: abs(path),
    image: abs(input.image),
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    about: input.company,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: abs(path),
  };
}

export function serviceNodes(
  path: string,
  services: { id: string; name: string; description: string }[],
) {
  return services.map((service) => ({
    "@type": "Service",
    "@id": `${abs(path)}#${service.id}`,
    name: service.name,
    description: service.description,
    serviceType: service.name,
    url: abs(path),
    provider: { "@id": PERSON_ID },
    areaServed: [
      { "@type": "City", name: "Surabaya" },
      { "@type": "Country", name: "Indonesia" },
    ],
  }));
}

export function eventNodes(talks: Talk[]) {
  return talks.map((talk) => ({
    "@type": "Event",
    name: talk.title,
    startDate: monthDate(talk.date),
    inLanguage: "id",
    performer: { "@id": PERSON_ID },
    ...(talk.community
      ? { organizer: { "@type": "Organization", name: talk.community } }
      : {}),
    ...(talk.href ? { url: talk.href } : {}),
  }));
}

export function faqNode(path: string, items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${abs(path)}#faq`,
    inLanguage: path === "/" ? "en" : "id",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Wrap nodes in a single `@graph` so ids reference each other cleanly. */
export function graph(...nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

/** Ready-to-spread `scripts` entries for a route `head()`. */
export function jsonLd(...nodes: object[]): HeadScript[] {
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify(graph(...nodes)),
    },
  ];
}
