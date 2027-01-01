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
  avatar: "/avatar.webp",
  heroDescription:
    "From data security to solutions that fit your business needs, I match the approach to the problem, not the other way around.",
  statement:
    "I'm an AI/ML Engineer helping growing and enterprise companies build practical AI solutions that actually work.",
  intro: [
    [
      {
        text: "I'm an AI/ML Engineer helping growing and enterprise companies build practical AI solutions that actually work.",
      },
    ],
    [
      { text: "I also lead " },
      {
        text: "TechFusion",
        href: "https://www.instagram.com/techfusion.id",
        tooltip: "Technology community I lead on Instagram",
      },
      { text: " (7k+ followers) and a coding club at " },
      {
        text: "KaburAjaDulu",
        href: "https://discord.gg/kaburajadulu",
        tooltip: "Coding club I lead on Discord",
      },
      { text: " (26k+ members). I'm also part of " },
      {
        text: "C307 PENS",
        href: "https://c307.pens.ac.id/",
        tooltip: "CSRG — Cyber Security Research Group PENS",
      },
      {
        text: ", create content daily, and actively contribute to open source.",
      },
    ],
    [
      { text: "Open to collaboration? " },
      { text: "Say hi", href: "mailto:why@wahyuikbal.com" },
    ],
  ],
  email: "mailto:why@wahyuikbal.com",
  contactLabel: "Say hi",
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
        label: "Tanstak start",
        href: "https://tanstack.com/start/latest",
      },
      { label: "takumi js", href: "https://takumi.kane.tw/docs/" },
    ],
    lastUpdated: "3 December 2026",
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
  credentials: {
    title: "Selected Credentials",
    more: {
      label: "More certificates",
      href: "https://www.linkedin.com/in/wahyuikbalmaulana/details/certifications/",
    },
  },
};

export type FeaturedRepo = {
  name: string;
  description: string;
  stars: string;
  url: string;
  /** Banner artwork; the card falls back to `tint` when absent. */
  image?: string;
  /** Responsive candidates for the banner, e.g. "/x-640.webp 640w, /x.webp 1200w". */
  srcSet?: string;
  /** Solid placeholder color for the banner. */
  tint: string;
};

// Open-source contributions shown under the contribution graph.
export const featuredRepos: FeaturedRepo[] = [
  {
    name: "ahmadrosid/nakama",
    description:
      "AI workspace for team agents, skills and automations. Like Grok bot but open source",
    stars: "800",
    url: "https://github.com/ahmadrosid/nakama",
    image: "/repos/nakama.webp",
    srcSet: "/repos/nakama-640.webp 640w, /repos/nakama.webp 1200w",
    tint: "oklch(0.3 0.03 255)",
  },
  {
    name: "wahyudesu/Fastapi-AI-Production-Template",
    description: "Starter template for ML/AI projects in Fastapi.",
    stars: "115",
    url: "https://github.com/wahyudesu/Fastapi-AI-Production-Template",
    image: "/repos/fastapi-ai-production-template.webp",
    srcSet:
      "/repos/fastapi-ai-production-template-640.webp 640w, /repos/fastapi-ai-production-template.webp 1200w",
    tint: "oklch(0.62 0.11 200)",
  },
  {
    name: "Yayasan-Digital-Islami-Indonesia/quran-api-go",
    description: "I leading community to build Quran REST API using Golang.",
    stars: "54",
    url: "https://github.com/Yayasan-Digital-Islami-Indonesia/quran-api-go",
    image: "/repos/quran-api-go.webp",
    srcSet: "/repos/quran-api-go-640.webp 640w, /repos/quran-api-go.webp 1200w",
    tint: "oklch(0.6 0.11 155)",
  },
  {
    name: "wahyudesu/bisa-website-app",
    description: "Reverse engineering lovable in open source.",
    stars: "7",
    url: "https://github.com/wahyudesu/bisa-website-app",
    image: "/repos/bisa-website-app.webp",
    srcSet:
      "/repos/bisa-website-app-640.webp 640w, /repos/bisa-website-app.webp 1200w",
    tint: "oklch(0.55 0.12 300)",
  },
];

export type OtherRepo = {
  name: string;
  description: string;
  url?: string;
};

// Other contributions listed under the featured repo grid.
export const otherRepos: OtherRepo[] = [
  {
    name: "agent-harness-scratch",
    description: "Building agent harness from scratch for jagoanhosting event.",
    url: "https://github.com/wahyudesu/agent-harness-scratch",
  },
  {
    name: "ml-with-python-workshop",
    description: "Machine learning with Python workshop material.",
    url: "https://github.com/wahyudesu/ml-with-python-workshop",
  },
  {
    name: "langchain-workshop-2",
    description: "Intermediate lagchain for AI Engineering.",
    url: "https://github.com/wahyudesu/langchain-workshop-2",
  },
  {
    name: "langchain-workshop",
    description: "LangChain for beginner for building Generative AI apps.",
    url: "https://github.com/wahyudesu/langchain-workshop",
  },
  {
    name: "building-ai-agents-101",
    description: "Workshop repo to learn agentic workflow with Mastra.",
    url: "https://github.com/wahyudesu/building-ai-agents-101",
  },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Estimated time to read, e.g. "5 min read"; shown instead of the date. */
  readingTime?: string;
  url: string;
};
// Curated articles published outside Medium, merged into the Articles list.
export const externalArticles: Article[] = [
  {
    slug: "we-self-hosted-artex-ai-on-a-server",
    title:
      "We Self-Hosted ARTEX AI on a Server: What It Takes to Adapt to AI Pentest Orchestrators",
    excerpt:
      "Catatan eksperimen self-hosting ARTEX di DGX Spark, perbandingan dengan Decepticon, Strix, dan HexStrike, temuan lapangan, serta langkah adaptasi bagi defender.",
    date: "Dec 30, 2026",
    readingTime: "9 min read",
    url: "https://c307.pens.ac.id/news/0c5b3009-4482-4e78-9ff5-96071e2ff6c7",
  },
];

/**
 * "Off the clock" bento gallery. Image fields stay optional until real photos
 * land; each tile falls back to its tint so the layout is complete today.
 */
export const offTheClock = {
  label: "Off the clock",
  feature: {
    title: "Posters, made in Photoshop",
    meta: "7 pieces · cars, anime, wallpapers",
    tint: "oklch(0.32 0.02 255)",
    image: undefined as string | undefined,
  },
  playing: {
    label: "Playing now",
    title: "God of War Ragnarök",
    tint: "oklch(0.4 0.06 250)",
    image: undefined as string | undefined,
    href: "https://www.playstation.com/en-us/games/god-of-war-ragnarok/",
  },
  visited: {
    title: "Sar Pass",
    meta: "Visited · June 2024",
    tint: "oklch(0.62 0.09 220)",
    image: undefined as string | undefined,
    href: "https://en.wikipedia.org/wiki/Sar_Pass",
  },
  quote: {
    author: "Theo",
    handle: "@theo",
    date: "6 Dec",
    avatarTint: "oklch(0.55 0.13 30)",
    body: [
      'What "context" are you giving it? How do two threads in Claude both know about it? Do you usually do all your work in one thread?',
      "Generally speaking, your agents should be able to figure out a project by reading the code. If they can't, your code sucks and should be fixed.",
    ],
    stats: { replies: "27", reposts: "116", likes: "625", views: "37K" },
    href: "https://x.com/theo",
  },
  note: {
    kicker: "Weekly · 025 · Dec 6",
    title: "Theo Told Me My Code Sucks",
    description:
      "Asked a question about context switching, got 340K views and a public disagreement with Theo, and crossed a milestone.",
    href: "https://x.com/theo",
  },
};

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
  logo: "/brands/insignia.webp",
  initial: "I",
  tint: "oklch(0.62 0.19 30)",
};

export const previousCompanies: Company[] = [
  {
    name: "AIWorkerX",
    url: "https://aiworkerx.com",
    logo: "/brands/aiworkerx.webp",
    initial: "A",
    tint: "oklch(0.62 0.2 340)",
  },
  {
    name: "Perfect10.ai",
    url: "https://perfect10.id",
    logo: "/brands/perfect10.webp",
    initial: "P",
    tint: "oklch(0.58 0.2 255)",
  },
  {
    name: "80& Company",
    url: "https://80and.co",
    logo: "/brands/80and.webp",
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
    followers: "990",
    href: "https://www.threads.com/@wahyuikbal.ai",
    icon: "threads",
    username: "@wahyuikbal.ai",
  },
  {
    label: "Instagram",
    followers: "1.1K",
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
    followers: "4.8K",
    href: "https://www.youtube.com/wahyuikbalmaulana",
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
    logo: "/brands/data-sorcerers.webp",
  },
  {
    name: "Dewaweb",
    href: "https://dewaweb.com",
    logo: "/brands/dewaweb.webp",
  },
  {
    name: "JagoanHosting",
    href: "https://jagoanhosting.com",
    logo: "/brands/jagoanhosting.webp",
  },
  {
    name: "dibimbing",
    href: "https://dibimbing.id",
    logo: "/brands/dibimbing.webp",
  },
  {
    name: "GDGoC Surabaya",
    href: "https://gdg.community.dev/gdg-on-campus-politeknik-elektronika-negeri-surabaya-surabaya-indonesia",
    logo: "/brands/gdgoc.webp",
  },
  {
    name: "Fydemy",
    href: "https://fydemy.com",
    logo: "/brands/fydemy.svg",
  },
  {
    name: "Yamaha",
    href: "https://www.yamaha-motor.co.id/",
    logo: "/brands/yamaha.webp",
  },
  {
    name: "PT PAL",
    href: "https://www.pal.co.id/",
    logo: "/brands/pt-pal.webp",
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

export type Talk = {
  /** Event poster, served from /public/speaking (optimized -220/-440/-660 webp variants). */
  image: string;
  /** Responsive candidate list for the poster variants. */
  srcSet: string;
  /** Width/height of the poster; sizes the speaking card. */
  aspect: number;
  /** Community or event organizer, shown above the title in the list. */
  community: string;
  title: string;
  /** Month + year shown in the info list under the fan. */
  date: string;
  /** Public event link; the poster is not clickable when absent. */
  href?: string;
};

const MONTH_INDEX: Record<string, number> = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

/** "December 2025" → a sortable integer. */
function monthYearKey(date: string) {
  const [month, year] = date.split(" ");
  return Number(year) * 12 + (MONTH_INDEX[month] ?? 0);
}

const talkEntries: Talk[] = [
  {
    image: "/speaking/datacareertalk-660.webp",
    srcSet:
      "/speaking/datacareertalk-220.webp 220w, /speaking/datacareertalk-440.webp 440w, /speaking/datacareertalk-660.webp 660w",
    aspect: 0.8,
    community: "",
    title: "Dari Kampus ke Industri: Data & AI Career Talk",
    date: "December 2026",
  },
  {
    image: "/speaking/sorcerer-660.webp",
    srcSet:
      "/speaking/sorcerer-220.webp 220w, /speaking/sorcerer-440.webp 440w, /speaking/sorcerer-660.webp 660w",
    aspect: 0.8,
    community: "Data Sorcerers",
    title: "Sorcery Talks: Data Power Play, Web Scraping",
    date: "December 2025",
    href: "https://www.linkedin.com/posts/data-sorcerers_sorcery-talks-data-power-play-activity-7408702984945053698-iu_B",
  },
  {
    image: "/speaking/dewatalks-660.webp",
    srcSet:
      "/speaking/dewatalks-220.webp 220w, /speaking/dewatalks-440.webp 440w, /speaking/dewatalks-660.webp 660w",
    aspect: 0.8,
    community: "Dewatalks",
    title: "Building websites with AI",
    date: "October 2026",
    href: "https://www.instagram.com/p/DPgI0cUjh6d/",
  },
  {
    image: "/speaking/artifisial-660.webp",
    srcSet:
      "/speaking/artifisial-220.webp 220w, /speaking/artifisial-440.webp 440w, /speaking/artifisial-660.webp 660w",
    aspect: 0.8,
    community: "Artifisial",
    title: "Community Meet Up #3: AI for Students",
    date: "November 2025",
    href: "https://www.instagram.com/p/DQ8Wrb_kZBj/",
  },
  {
    image: "/speaking/jagoanhosting-660.webp",
    srcSet:
      "/speaking/jagoanhosting-220.webp 220w, /speaking/jagoanhosting-440.webp 440w, /speaking/jagoanhosting-660.webp 660w",
    aspect: 0.8,
    community: "JagoanHosting",
    title: "Tech Corner: AI Agent Harness, Basics to Production",
    date: "November 2026",
    href: "https://www.instagram.com/p/DfTmhWQgivp/",
  },
  {
    image: "/speaking/fydemy-660.webp",
    srcSet:
      "/speaking/fydemy-220.webp 220w, /speaking/fydemy-440.webp 440w, /speaking/fydemy-660.webp 660w",
    aspect: 0.8,
    community: "Fydemy",
    title: "SME Accelerator Hackathon Batch 2",
    date: "June 2026",
    href: "https://www.instagram.com/p/DYoGdGJyLmc/",
  },
  {
    image: "/speaking/temanremote-660.webp",
    srcSet:
      "/speaking/temanremote-220.webp 220w, /speaking/temanremote-440.webp 440w, /speaking/temanremote-660.webp 660w",
    aspect: 1,
    community: "TemanRemote",
    title: "Kerja Remote Jepang",
    date: "May 2025",
    href: "https://goakal.com/temanremote/japan",
  },
  {
    image: "/speaking/gdgoc.pens-660.webp",
    srcSet:
      "/speaking/gdgoc.pens-220.webp 220w, /speaking/gdgoc.pens-440.webp 440w, /speaking/gdgoc.pens-660.webp 660w",
    aspect: 0.8,
    community: "GDGoC PENS",
    title: "Tech Talk 1: Learning Data Science During the Era of AI",
    date: "March 2026",
    href: "https://www.instagram.com/p/DVc-p7qD2p9/",
  },
];

/** Newest talk first everywhere: the poster fan, the mobile carousel and the list. */
export const talks: Talk[] = [...talkEntries].sort(
  (a, b) => monthYearKey(b.date) - monthYearKey(a.date),
);

/** Cover background when an entry defines no tint of its own. */
export const FALLBACK_TINT = "oklch(0.45 0 0)";

export type Credential = {
  title: string;
  /** Organization that issued the certificate. */
  issuer: string;
  /** Certificate artwork; webp rendered inside the carousel card. */
  image: string;
  /** Responsive candidates for the artwork, e.g. "/x-480.webp 480w, /x.webp 1287w". */
  srcSet?: string;
  /** Intrinsic artwork size, used for the image aspect ratio. */
  width: number;
  height: number;
  /** Public verification URL; the card renders as plain text without one. */
  href?: string;
};

export const credentials: Credential[] = [
  {
    title: "Teaching AI Fluency",
    issuer: "Claude Academy",
    image: "/certificate/claude-academy-badge.webp",
    srcSet:
      "/certificate/claude-academy-badge-480.webp 480w, /certificate/claude-academy-badge-960.webp 960w, /certificate/claude-academy-badge.webp 1600w",
    width: 1600,
    height: 1172,
    href: "https://academy.claude.com/verify/d2b7008b412d0009e1d46f32e952a816",
  },
  {
    title: "Implementing AI in Business",
    issuer: "DataCamp",
    image: "/certificate/ai-business.webp",
    srcSet:
      "/certificate/ai-business-480.webp 480w, /certificate/ai-business-960.webp 960w, /certificate/ai-business.webp 1287w",
    width: 1287,
    height: 742,
    href: "https://www.datacamp.com/completed/statement-of-accomplishment/course/d758f80231e5e3ac72b943281964f337666126da",
  },
  {
    title: "AI Engineer for Data Scientists Associate",
    issuer: "DataCamp",
    image: "/certificate/ai-engineer.webp",
    srcSet:
      "/certificate/ai-engineer-480.webp 480w, /certificate/ai-engineer-960.webp 960w, /certificate/ai-engineer.webp 1283w",
    width: 1283,
    height: 737,
    href: "https://www.datacamp.com/certificate/AEDS0010393718964",
  },
];
