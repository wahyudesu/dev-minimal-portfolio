import { createGetUrl } from "fumadocs-core/source";
import { profile } from "@/data/portfolio";

export const appName = profile.name;
export const docsRoute = "/work";
export const docsImageRoute = "/og/work";

export { workPublished } from "./features";

export const siteUrl = "https://wahyuikbal.com";

export const siteDescription =
  "AI Engineer and AI speaker in Surabaya. Builds production AI systems — RAG chatbots, LLM agents, automation — and trains teams on data science and AI.";

/** Routes served in Bahasa Indonesia; everything else is English. */
export const indonesianRoutes = ["/jasa-ai", "/pembicara-ai"];

export function isIndonesianRoute(pathname: string) {
  return indonesianRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

export const gitConfig = {
  user: "wahyudesu",
  repo: "dev-portfolio",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  // png, not webp: several social and AI scrapers still skip webp og images.
  const segments = [...page.slugs, "image.png"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
