import { type Article, externalArticles } from "@/data/portfolio";

const FEED_URL = "https://medium.com/feed/@wahyuikbal";

// Cache the parsed list at the edge so only one request per TTL reaches Medium,
// regardless of worker isolates or cold starts.
const CACHE_KEY = "https://wahyuikbal.com/.cache/medium-articles";
const CACHE_TTL_SECONDS = 60 * 60 * 6;
const CACHE_TTL_MS = CACHE_TTL_SECONDS * 1000;

function edgeCache(): Cache | null {
  if (typeof caches === "undefined") return null;
  return (caches as unknown as { default?: Cache }).default ?? null;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function unwrapCdata(value: string) {
  const trimmed = value.trim();
  if (trimmed.startsWith("<![CDATA[") && trimmed.endsWith("]]>")) {
    return trimmed.slice(9, -3);
  }
  return trimmed;
}

function decodeEntities(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    )
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function tag(block: string, name: string) {
  const match = block.match(
    new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`),
  );
  return match ? decodeEntities(unwrapCdata(match[1])) : "";
}

function plainText(html: string) {
  return decodeEntities(
    html
      .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
      .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function excerptOf(text: string, limit = 200) {
  if (text.length <= limit) return text;
  const clipped = text.slice(0, limit);
  const lastSpace = clipped.lastIndexOf(" ");
  return `${clipped.slice(0, lastSpace > 0 ? lastSpace : limit).trim()}…`;
}

/** ~200 words per minute, rounded up, never less than a minute. */
function readingTimeOf(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function dateOf(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return dateFormatter.format(date);
}

function cleanLink(value: string) {
  return value.split("?")[0];
}

function slugOf(link: string) {
  const path = new URL(link).pathname;
  return path.split("/").filter(Boolean).at(-1) ?? link;
}

const MAX_ARTICLES = 5;

function byNewest(a: Article, b: Article) {
  return Date.parse(b.date) - Date.parse(a.date);
}

/** Merge the Medium feed with curated external articles, newest first. */
export function mergeArticles(medium: Article[]): Article[] {
  return [...medium, ...externalArticles].sort(byNewest).slice(0, MAX_ARTICLES);
}

export function parseMediumFeed(xml: string): Article[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .slice(0, 5)
    .map(([, item]) => {
      const link = cleanLink(tag(item, "link"));
      const content = tag(item, "content:encoded");
      const text = plainText(content);
      return {
        slug: slugOf(link),
        title: tag(item, "title"),
        excerpt: excerptOf(text),
        date: dateOf(tag(item, "pubDate")),
        readingTime: readingTimeOf(text),
        url: link,
      } satisfies Article;
    })
    .filter((article) => article.title && article.url);
}

async function fetchMediumArticles(): Promise<Article[]> {
  try {
    const response = await fetch(FEED_URL, {
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; wahyuikbal-portfolio/1.0; +https://wahyuikbal.com)",
      },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return [];
    return parseMediumFeed(await response.text());
  } catch {
    return [];
  }
}

export async function getArticles(): Promise<Article[]> {
  const cache = edgeCache();

  if (cache) {
    try {
      const hit = await cache.match(CACHE_KEY);
      if (hit) {
        const cachedAt = Number(hit.headers.get("x-cached-at") ?? 0);
        if (Date.now() - cachedAt < CACHE_TTL_MS) {
          return mergeArticles((await hit.json()) as Article[]);
        }
        await cache.delete(CACHE_KEY);
      }
    } catch {
      // A cache failure should never break the page; fall through to the feed.
    }
  }

  const medium = await fetchMediumArticles();

  if (cache && medium.length > 0) {
    try {
      await cache.put(
        CACHE_KEY,
        new Response(JSON.stringify(medium), {
          headers: {
            "content-type": "application/json",
            "cache-control": `public, max-age=${CACHE_TTL_SECONDS}`,
            "x-cached-at": String(Date.now()),
          },
        }),
      );
    } catch {
      // Ignore cache writes; the next request just fetches again.
    }
  }

  return mergeArticles(medium);
}
