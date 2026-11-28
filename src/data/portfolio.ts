/**
 * Everything the site renders lives here: profile copy, companies, links,
 * collaborations, credits and page sections. Presentation components read from
 * this file so owner-supplied details replace samples centrally.
 *
 * Logo fields are remote URLs taken from each brand's own site. An optional
 * logo renders that image; without it the component falls back to a lettermark.
 */

export const profile = {
  name: "Wahyu Ikbal Maulana",
  role: "AI/ML Engineer",
  location: "Surabaya, Indonesia",
  avatar: "/avatar.jpg",
  heroDescription:
    "From data security to solutions that fit your business needs, I match the approach to the problem, not the other way around.",
  statement:
    "I'm an AI/ML Engineer helping growing and enterprise companies build practical AI solutions and automate repetitive work.",
  intro: [
    [
      {
        text: "I'm an AI/ML Engineer helping growing and enterprise companies build practical AI solutions and automate repetitive work.",
      },
    ],
    [
      { text: "I also lead " },
      { text: "TechFusion", href: "https://www.instagram.com/techfusion.id" },
      {
        text: " (7k+ followers) and a coding club at ",
      },
      {
        text: "KaburAjaDulu",
        href: "https://discord.gg/kaburajadulu",
      },
      {
        text: " (26k+ members), create content daily, and contribute to open source. Open to collaboration. ",
      },
      { text: "Get in touch", href: "mailto:why@wahyuikbal.com" },
    ],
  ],
  email: "mailto:why@wahyuikbal.com",
  contactLabel: "Get in touch",
  contributions: 940,
  contributionsYear: 2026,
  // Revealed on hover of the employment line, which is otherwise a single row.
  currentLabel: "Currently ML Engineer at",
  previousLabel: "Previously at",
  socialLabel: "Find me online",
  collaborationLabel: "Featured speaker & collaboration",
  credits: {
    label: "Built with",
    tools: [
      { label: "Fumadocs", href: "https://fumadocs.dev" },
      {
        label: "OpenNext",
        href: "https://opennext.js.org/cloudflare",
      },
      { label: "takumi js", href: "https://takumi.kane.tw/docs/" },
    ],
    lastUpdated: "9 November 2026",
  },
};

export const sections = {
  work: {
    title: "Selected Work",
    description:
      "A look at what I'm building — the problem, the approach, and what shipped.",
  },
  articles: {
    title: "Articles",
    description: "Notes on building AI systems that work in production.",
    sourceLabel: "Medium",
    emptyLabel: "New stories coming soon.",
    mediumUrl: "https://medium.com/@wahyuikbal",
  },
  experience: {
    title: "Speaking",
  },
};

export type FeaturedRepo = {
  name: string;
  description: string;
  stars: string;
  url: string;
};

// Open-source contributions shown under the contribution graph.
export const featuredRepos: FeaturedRepo[] = [
  {
    name: "ahmadrosid/nakama",
    description:
      "The AI workspace where teams share agents, skills and automations. Contributed to a 800-star TypeScript project.",
    stars: "800",
    url: "https://github.com/ahmadrosid/nakama",
  },
  {
    name: "wahyudesu/Fastapi-AI-Production-Template",
    description:
      "Simple starter template for ML/AI projects — uv package manager, REST API and production conventions.",
    stars: "115",
    url: "https://github.com/wahyudesu/Fastapi-AI-Production-Template",
  },
  {
    name: "Yayasan-Digital-Islami-Indonesia/quran-api-go",
    description:
      "REST API for the Quran built with Go, under Yayasan Digital Islami Indonesia.",
    stars: "54",
    url: "https://github.com/Yayasan-Digital-Islami-Indonesia/quran-api-go",
  },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  url: string;
};
// Replace this list with the Medium feed once the author URL is provided.
export const articles: Article[] = [];

export type Company = {
  name: string;
  url: string;
  /** Remote brand mark, used when the brand publishes a standalone icon. */
  logo?: string;
  /** Lettermark fallback; tint is any CSS color. */
  initial: string;
  tint: string;
};

export const currentCompany: Company = {
  name: "Insignia.ai",
  url: "https://insignia.co.id",
  logo: "https://insignia.co.id/favicon.ico?favicon.33nv1wf6pte1d.ico",
  initial: "I",
  tint: "oklch(0.62 0.19 30)",
};

export const previousCompanies: Company[] = [
  {
    name: "Perfect10.ai",
    url: "https://perfect10.id",
    logo: "https://perfect10.id/icon.png",
    initial: "P",
    tint: "oklch(0.58 0.2 255)",
  },
  {
    name: "AIWorkerX",
    url: "https://aiworkerx.com",
    logo: "https://aiworkerx.com/icon.png",
    initial: "A",
    tint: "oklch(0.62 0.2 340)",
  },
  {
    name: "80& Company",
    url: "https://80and.co",
    logo: "https://80and.co/favicon.ico",
    initial: "80",
    tint: "oklch(0.55 0.12 200)",
  },
];

/** Platform name; the icon set maps each one to its real brand mark. */
export type SocialIconName =
  | "linkedin"
  | "instagram"
  | "threads"
  | "github"
  | "youtube"
  | "medium"
  | "mail";

/** Brands Simple Icons serves on its CDN; the rest are inlined in `social-icons.tsx`. */
export type BrandIcon =
  | "instagram"
  | "threads"
  | "github"
  | "youtube"
  | "medium";

export type Social = {
  label: string;
  href?: string;
  icon: SocialIconName;
  /** Displayed count under the brand mark; sample numbers until a real feed exists. */
  followers: string;
  /** Handle shown in the badge popover, e.g. "@wahyuikbal_m". */
  username?: string;
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    followers: "4.9K",
    href: "https://www.linkedin.com/in/wahyuikbalmaulana/",
    icon: "linkedin",
    username: "wahyuikbalmaulana",
  },
  {
    label: "Threads",
    followers: "750",
    href: "https://www.threads.com/@wahyuikbal_m",
    icon: "threads",
    username: "@wahyuikbal_m",
  },
  {
    label: "Instagram",
    followers: "3K",
    href: "https://www.instagram.com/wahyuikbal_m/",
    icon: "instagram",
    username: "@wahyuikbal_m",
  },
  {
    label: "GitHub",
    href: "https://github.com/wahyudesu/",
    icon: "github",
    followers: "1.2K",
    username: "@wahyudesu",
  },
  {
    label: "YouTube",
    icon: "youtube",
    followers: "5K",
    href: "https://www.youtube.com/wahyuikbalmaulana",
  },
  {
    label: "Medium",
    icon: "medium",
    followers: "62",
    href: "https://medium.com/@wahyuikbal",
  },
];

export type Collaboration = {
  name: string;
  href?: string;
  /** Remote brand mark; absent where the brand publishes no standalone icon. */
  logo?: string;
};

export const collaborations: Collaboration[] = [
  {
    name: "Data Sorcerer",
    href: "https://data-sorcerers.com",
    logo: "https://data-sorcerers.com/brand/company-icon.png",
  },
  {
    name: "JagoanHosting",
    href: "https://jagoanhosting.com",
    logo: "https://asset.jagoanhosting.com/wp-content/uploads/2024/01/cropped-cropped-cropped-cropped-logo-JH-e1704162514796-2-e1704178548518-192x192.png",
  },
  {
    name: "dibimbing",
    href: "https://dibimbing.id",
    logo: "https://dibimbing-cdn.sgp1.cdn.digitaloceanspaces.com/dibimbing.jpeg",
  },
  {
    name: "GDGoC Surabaya",
    href: "https://gdg.community.dev/gdg-on-campus-politeknik-elektronika-negeri-surabaya-surabaya-indonesia",
    logo: "https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2.0,f_auto,g_center,h_64,q_auto:good,w_64/v1/gcs/platform-data-goog/contentbuilder/GDG_Bevy_Favicon_y29LtMy.png",
  },
  {
    name: "Fydemy",
    href: "https://fydemy.com",
    logo: "https://fydemy.com/fav.svg",
  },
  { name: "TemanRemote" },
  { name: "Dentech" },
];

export const quoteSection = {
  title: "Words to think with",
  previousLabel: "Previous quote",
  nextLabel: "Next quote",
};
export const suggestions = [
  // AI chat panel
  "What does Wahyu do?",
  "Tell me about his work",
  "How can I collaborate with him?",
  "Share his Medium articles",
];
export const quickSuggestions = [
  // suggestion bar at the bottom of the page
  "Summarize this page",
  "Show his latest work",
  "Open his GitHub",
];
export const quotes = [
  {
    text: "The sole test of [an idea’s] validity is experiment.",
    author: "Richard Feynman",
    role: "Theoretical physicist · The Feynman Lectures on Physics",
    source: "https://www.feynmanlectures.caltech.edu/I_01.html",
  },
  {
    text: "Take the world from another point of view.",
    author: "Richard Feynman",
    role: "Theoretical physicist · 1973 interview",
    source: "https://calteches.library.caltech.edu/35/2/PointofView.htm",
  },
  {
    text: "Of all its many values, the greatest must be the freedom to doubt.",
    author: "Richard Feynman",
    role: "Theoretical physicist · The Value of Science",
    source: "https://calteches.library.caltech.edu/1575/",
  },
];

export type WorkItem = {
  slug: string;
  title: string;
  blurb: string;
  /** Solid poster color; replaced by the MDX cover image later. */
  color: string;
  /** Placeholder tags until the owner picks the real ones. */
  tags: string[];
  /** Long-form story shown on the item's own page. */
  body: string[];
};

export const workItems: WorkItem[] = [
  {
    slug: "website",
    title: "Bisa Website",
    blurb:
      "Company profile and business websites — fast, responsive and easy to maintain. Coming soon.",
    color: "#1d4ed8",
    tags: ["Website", "Coming soon"],
    // Placeholder narrative until the real story is written.
    body: [
      "More on this project is coming soon — the story, the constraints and what shipped.",
    ],
  },
  {
    slug: "fastapi-project-template",
    title: "FastAPI Project Template",
    blurb:
      "A production-ready FastAPI starter — structured, tested and deploy-ready for AI and data services. Coming soon.",
    color: "#0f766e",
    tags: ["FastAPI", "Python", "Coming soon"],
    // Placeholder narrative until the real story is written.
    body: [
      "More on this project is coming soon — the story, the constraints and what shipped.",
    ],
  },
  {
    slug: "database-report-automation",
    title: "Database Report Automation",
    blurb:
      "Automated reporting pipelines that turn raw database queries into scheduled, shareable reports. Coming soon.",
    color: "#b45309",
    tags: ["Data Engineering", "Automation", "Coming soon"],
    // Placeholder narrative until the real story is written.
    body: [
      "More on this project is coming soon — the story, the constraints and what shipped.",
    ],
  },
  {
    slug: "rag-chatbot-aktuaria",
    title: "RAG Chatbot Aktuaria",
    blurb:
      "Retrieval-augmented chatbot for actuarial documents — ask questions, get grounded answers with sources. Coming soon.",
    color: "#7c3aed",
    tags: ["RAG", "AI", "Coming soon"],
    // Placeholder narrative until the real story is written.
    body: [
      "More on this project is coming soon — the story, the constraints and what shipped.",
    ],
  },
  {
    slug: "tax-rag-chatbot",
    title: "Tax RAG Chatbot",
    blurb:
      "Retrieval-augmented chatbot for tax regulations — grounded answers with citations from tax rules. Coming soon.",
    color: "#be185d",
    tags: ["RAG", "AI", "Coming soon"],
    // Placeholder narrative until the real story is written.
    body: [
      "More on this project is coming soon — the story, the constraints and what shipped.",
    ],
  },
];

export type Talk = {
  /** Event poster, served from /public/speaking. */
  image: string;
  /** Width/height of the poster; sizes the speaking card. */
  aspect: number;
  title: string;
  href: string;
};

export const talks: Talk[] = [
  {
    image: "/speaking/sorcerer.jpg",
    aspect: 0.8,
    title: "Data Sorcerers — Sorcery Talks: Data Power Play, Web Scraping",
    href: "https://www.linkedin.com/posts/data-sorcerers_sorcery-talks-data-power-play-activity-7408702984945053698-iu_B",
  },
  {
    image: "/speaking/dewatalks.jpg",
    aspect: 0.8,
    title: "Dewatalks — Building websites with AI",
    href: "https://www.instagram.com/p/DPgI0cUjh6d/",
  },
  {
    image: "/speaking/artifisial.webp",
    aspect: 0.8,
    title: "Artifisial — Community Meet Up #3: AI for Students",
    href: "https://www.instagram.com/p/DQ8Wrb_kZBj/",
  },
  {
    image: "/speaking/jagoanhosting.webp",
    aspect: 0.8,
    title:
      "JagoanHosting — Tech Corner: AI Agent Harness, Basics to Production",
    href: "https://www.instagram.com/p/DfTmhWQgivp/",
  },
  {
    image: "/speaking/fydemy.webp",
    aspect: 0.8,
    title: "Fydemy — SME Accelerator Hackathon Batch 2",
    href: "https://www.instagram.com/p/DYoGdGJyLmc/",
  },
  {
    image: "/speaking/temanremote.jpg",
    aspect: 1,
    title: "TemanRemote — Kerja Remote Jepang",
    href: "https://goakal.com/temanremote/japan",
  },
  {
    image: "/speaking/gdgoc.pens.webp",
    aspect: 0.8,
    title:
      "GDGoC PENS — Tech Talk 1: Learning Data Science During the Era of AI",
    href: "https://www.instagram.com/p/DVc-p7qD2p9/",
  },
];
