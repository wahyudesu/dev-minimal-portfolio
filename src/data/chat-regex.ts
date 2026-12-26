export type RegexReply = {
  pattern: RegExp;
  reply: string;
};

export const regexReplies: RegexReply[] = [
  // Greetings — must be at start
  {
    pattern: /^(hi|hello|hey|halo|hai|p|assalamualaikum|wba\s*alakum)\b/i,
    reply: "Halo! 👋 Ada yang bisa gw bantu?",
  },
  {
    pattern: /^\s*(what'?s\s+up|whats\s+up|apa\s+kabar|gimana\s+kabar)\b.*$/i,
    reply: "Baik nih, thanks nanya! Mau ngomongin apa? 😄",
  },

  // About Wahyu — require full name context
  {
    pattern: /\bwho\s+(is|are)?\s+\bwahyu\b/i,
    reply:
      "Wahyu Ikbal Maulana — AI/ML Engineer di Surabaya. Saat ini ML Engineer di Insignia.ai.",
  },
  {
    pattern: /\b(wahyu\s+(does|do))\b.*\b(work|do)\b/i,
    reply:
      "Wahyu fokus di AI/ML engineering — dari data pipeline sampe production model. Juga aktif ngereview & berkontribusi open source.",
  },
  {
    pattern: /\btell\s+me?\s+(about|more\s+about)\s+\bwahyu\b/i,
    reply:
      "Wahyu adalah AI/ML engineer dengan pengalaman di berbagai industri — dari tech startup sampe enterprise. Dia juga community leader di TechFusion (7k+ followers) dan coding club KaburAjaDulu (26k+ members).",
  },
  {
    pattern: /\bwhere\s+(is|\b)\s*\bwahyu\b/i,
    reply: "Wahyu based di Surabaya, Indonesia 🇮🇩",
  },
  {
    pattern: /\b(currently|right\s+now)\b.*\bwahyu\b/i,
    reply: "Saat ini Wahyu bekerja sebagai ML Engineer di Insignia.ai.",
  },
  {
    pattern: /\b(works?|kerja|office)\b.*\bwahyu\b/i,
    reply: "Wahyu saat ini ML Engineer di Insignia.ai.",
  },
  {
    pattern: /\b(previously|dulu|sebelumnya)\b.*\bwork(?:ed)?\b/i,
    reply:
      "Wahyu sebelumnya kerja di AIWorkerX, PT PAL ID x PENS, Perfect10.ai, dan 80& Company.",
  },

  // Contact
  {
    pattern: /\b(contact|hubungi|email|line|linkedin)\b/i,
    reply:
      "Kamu bisa hubungi Wahyu via:\nEmail: why@wahyuikbal.com\nLinkedIn: linkedin.com/in/wahyuikbalmaulana\nInstagram: @wahyuikbal_m",
  },
  {
    pattern: /\b(kolaborasi|kerja\b.*bareng|collab)\b/i,
    reply:
      "Wahyu open buat kolaborasi! Tinggal email aja ke why@wahyuikbal.com atau DM via Instagram/LinkedIn.",
  },

  // Work / Projects
  {
    pattern: /\b(project|proyek)\b/i,
    reply:
      "Beberapa project Wahyu:\nTax & Legal Document Agent (Dify)\nLLMOps & Guardrails (Langfuse, LiteLLM)\nAI Meeting Assistant (LangGraph, PGVector)\nAI Marketing Intelligence (multi-agent)\nFastAPI Production Template",
  },
  {
    pattern: /\b(fastapi)\b/i,
    reply:
      "FastAPI Project Template — starter kit production-ready buat ML/AI services. GitHub: github.com/wahyudesu/Fastapi-AI-Production-Template (115 stars)",
  },
  {
    pattern: /\b(rag|chatbot|agentic)\b/i,
    reply:
      "Wahyu punya pengalaman RAG chatbot pakai LlamaIndex dan LangChain — termasuk upgrading ke agentic RAG yang naikin akurasi dari 50% ke 80%+.",
  },
  {
    pattern: /\b(langfuse|litellm|guardrail|llmops)\b/i,
    reply:
      "Di Insignia.ai, Wahyu ngembangin LLMOps pakai Langfuse dan empat guardrail LiteLLM — content safety, PII protection, financial safety, dan responsible AI.",
  },
  {
    pattern: /\b(open\s+source)\b|\b(contribution)\b|\b(github)\b/i,
    reply:
      "Wahyu contribute ke beberapa project open source, termasuk nakama (800 stars), quran-api-go, dan FastAPI template. Total contribution: ~940 di 2026.",
  },

  // Skills / Tech
  {
    pattern: /\b(skill|tech\s+stack|tools|teknologi)\b/i,
    reply:
      "Tech stack utama Wahyu: Python, TypeScript, PyTorch, FastAPI, Go, PostgreSQL, Airflow, Docker, AWS/GCP. Plus experience sama LLM tooling (LangChain, Vercel AI SDK, OpenAI Agents).",
  },

  // Social / Community
  {
    pattern: /\b(medium|article|blog|tulisan)\b/i,
    reply:
      "Wahyu sering nulis tentang AI systems di medium.com/@wahyuikbal. Update article terbaru ada di portfolio page.",
  },
  {
    pattern: /\btechfusion\b/i,
    reply:
      "TechFusion — komunitas yang dipimpin Wahyu, sekarang 7k+ followers. Fokus sharing knowledge soal tech & AI.",
  },
  {
    pattern: /\bkaburajadulu\b/i,
    reply:
      "KaburAjaDulu — coding club yang dikelola Wahyu, now 26k+ members. Komunitas programmer Indonesia.",
  },
  {
    pattern: /\b(youtube|tiktok|video)\b/i,
    reply:
      "Konten Wahyu ada di YouTube (@wahyuikbalmaulana) dan Instagram — mostly tutorial & insight soal AI/ML & career.",
  },

  // Speaking
  {
    pattern: /\b(speaker|tedx|talk|presentasi|keynote)\b/i,
    reply:
      "Wahyu sering jadi speaker di berbagai event: Data Sorcerers, JagoanHosting Tech Corner, GDGoC PENS, Fydemy, dan lainnya.",
  },

  // Pricing
  {
    pattern: /\b(harga|price|rate|quote|biaya)\b/i,
    reply:
      "Untuk project inquiry & pricing, silakan email langsung ke why@wahyuikbal.com. Cada project beda scope & budget.",
  },

  // Thanks
  {
    pattern: /^\s*(thanks|thank\s+you|mkaasih|terima\s+kasih|thx)\b/i,
    reply: "Sama-sama! Ada lagi yang mau ditanyain? 😊",
  },
  {
    pattern: /^\s*(bye|see\s+you|dah|ciao)\b/i,
    reply: "Talk to you later! 👋",
  },
];

/** Returns the canned reply if matched, or null if no pattern matches. */
export function matchRegexReply(input: string): string | null {
  for (const { pattern, reply } of regexReplies) {
    if (pattern.test(input)) {
      return reply;
    }
  }
  return null;
}
