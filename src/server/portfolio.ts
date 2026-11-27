import { createServerFn } from "@tanstack/react-start";
import type { CalendarDay } from "@/components/calendar-heatmap";
import type { Article } from "@/data/portfolio";
import { getContributions } from "@/lib/github-contributions";
import { getMediumArticles } from "@/lib/medium";
import { getSocialCounts, type SocialCounts } from "@/lib/social-data";

export type HomeData = {
  articles: Article[];
  contributions: CalendarDay[] | null;
  socialCounts: SocialCounts;
};

const TTL = 60 * 60 * 1000;

let cached: { data: HomeData; at: number } | null = null;

/** Single cached fetch for every remote source the home page renders. */
export const loadHomeData = createServerFn({ method: "GET" }).handler(
  async (): Promise<HomeData> => {
    if (cached && Date.now() - cached.at < TTL) return cached.data;

    const [articles, contributions, socialCounts] = await Promise.all([
      getMediumArticles(),
      getContributions(),
      getSocialCounts(),
    ]);

    const data = { articles, contributions, socialCounts };
    cached = { data, at: Date.now() };
    return data;
  },
);
