import type { Social } from "@/data/portfolio";

/**
 * Live follower counts for the social row. Scraping every platform is
 * brittle (auth walls, markup churn), so only sources with stable
 * public endpoints are fetched; the static values in `portfolio.ts`
 * remain the fallback for everything else.
 */

const GITHUB_API = "https://api.github.com/users/wahyudesu";

// Generous TTL: follower counts move slowly, and this runs at build/revalidate time.
export const SOCIAL_REVALIDATE = 60 * 60 * 24; // 24h

export type SocialCounts = Partial<Record<Social["label"], string>>;

function formatCount(n: number): string {
  if (n >= 1000) {
    const k = n / 1000;
    return `${k >= 10 ? Math.round(k) : Math.round(k * 10) / 10}K`;
  }
  return String(n);
}

export async function getSocialCounts(): Promise<SocialCounts> {
  try {
    const response = await fetch(GITHUB_API, {
      headers: {
        accept: "application/vnd.github+json",
        // Optional token raises the rate limit when present.
        ...(process.env.GITHUB_TOKEN
          ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return {};
    const data = (await response.json()) as { followers?: number };
    return typeof data.followers === "number"
      ? { GitHub: formatCount(data.followers) }
      : {};
  } catch {
    return {};
  }
}
