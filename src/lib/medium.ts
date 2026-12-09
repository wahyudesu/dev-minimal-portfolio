import type { Article } from "@/data/portfolio";

const FEED_URL = "https://medium.com/feed/@wahyuikbal";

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

export async function getMediumArticles(): Promise<Article[]> {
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
