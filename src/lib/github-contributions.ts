import type { CalendarDay } from "@/components/calendar-heatmap";

/**
 * Real GitHub contribution data, scraped from the public contributions page
 * (no GraphQL token required). Parsed from `data-date` attributes plus the
 * per-cell tooltip text, which carries the exact count.
 */

const PAGE_URL = "https://github.com/users/wahyudesu/contributions";

// Low-frequency refresh: contributions don't need to be fresh; a few days is fine.
export const CONTRIBUTIONS_REVALIDATE = 60 * 60 * 24 * 3; // 3 days

function tooltipCount(text: string): number {
  if (text.startsWith("No contributions")) return 0;
  const match = /^(\d+) contributions? on/.exec(text);
  return match ? Number(match[1]) : 0;
}

export function parseContributionsPage(html: string): CalendarDay[] {
  // Cells in DOM order, each with its date.
  const cells = [
    ...html.matchAll(
      /data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-[^"]+)"/g,
    ),
  ].map(([, date, id]) => ({ date, id }));
  const dateById = new Map(cells.map(({ id, date }) => [id, date]));

  // Tooltips reference cells by id and carry the human-readable count.
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(
    /for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)</g,
  )) {
    const date = dateById.get(id);
    if (date) counts.set(date, tooltipCount(text));
  }

  return cells
    .map(({ date }) => ({
      t: Date.parse(`${date}T00:00:00Z`),
      value: counts.get(date) ?? 0,
    }))
    .filter((day) => !Number.isNaN(day.t));
}

export async function getContributions(): Promise<CalendarDay[] | null> {
  try {
    const response = await fetch(PAGE_URL, {
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; wahyuikbal-portfolio/1.0)",
      },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return null;
    return parseContributionsPage(await response.text());
  } catch {
    return null;
  }
}
