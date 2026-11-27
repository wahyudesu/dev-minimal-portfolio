import { createGetUrl } from "fumadocs-core/source";
import { profile } from "@/data/portfolio";

export const appName = profile.name;
export const docsRoute = "/work";
export const docsImageRoute = "/og/work";

export const gitConfig = {
  user: "wahyudesu",
  repo: "dev-portfolio",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.webp"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
