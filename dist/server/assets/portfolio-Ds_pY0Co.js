import { t as createServerRpc } from "./createServerRpc-CR-4d27k.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
// src/lib/github-contributions.ts
/**
* Real GitHub contribution data, scraped from the public contributions page
* (no GraphQL token required). Parsed from `data-date` attributes plus the
* per-cell tooltip text, which carries the exact count.
*/
var PAGE_URL = "https://github.com/users/wahyudesu/contributions";
function tooltipCount(text) {
	if (text.startsWith("No contributions")) return 0;
	const match = /^(\d+) contributions? on/.exec(text);
	return match ? Number(match[1]) : 0;
}
function parseContributionsPage(html) {
	const cells = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})" id="(contribution-day-component-[^"]+)"/g)].map(([, date, id]) => ({
		date,
		id
	}));
	const dateById = new Map(cells.map(({ id, date }) => [id, date]));
	const counts = /* @__PURE__ */ new Map();
	for (const [, id, text] of html.matchAll(/for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)</g)) {
		const date = dateById.get(id);
		if (date) counts.set(date, tooltipCount(text));
	}
	return cells.map(({ date }) => ({
		t: Date.parse(`${date}T00:00:00Z`),
		value: counts.get(date) ?? 0
	})).filter((day) => !Number.isNaN(day.t));
}
async function getContributions() {
	try {
		const response = await fetch(PAGE_URL, {
			headers: { "user-agent": "Mozilla/5.0 (compatible; wahyuikbal-portfolio/1.0)" },
			signal: AbortSignal.timeout(1e4)
		});
		if (!response.ok) return null;
		return parseContributionsPage(await response.text());
	} catch {
		return null;
	}
}
// src/lib/medium.ts
var FEED_URL = "https://medium.com/feed/@wahyuikbal";
var dateFormatter = new Intl.DateTimeFormat("en-US", {
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC"
});
function unwrapCdata(value) {
	const trimmed = value.trim();
	if (trimmed.startsWith("<![CDATA[") && trimmed.endsWith("]]>")) return trimmed.slice(9, -3);
	return trimmed;
}
function decodeEntities(value) {
	return value.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16))).replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10))).replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function tag(block, name) {
	const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
	return match ? decodeEntities(unwrapCdata(match[1])) : "";
}
function plainText(html) {
	return decodeEntities(html.replace(/<figure[\s\S]*?<\/figure>/gi, " ").replace(/<pre[\s\S]*?<\/pre>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}
function excerptOf(text, limit = 200) {
	if (text.length <= limit) return text;
	const clipped = text.slice(0, limit);
	const lastSpace = clipped.lastIndexOf(" ");
	return `${clipped.slice(0, lastSpace > 0 ? lastSpace : limit).trim()}…`;
}
function readingTimeOf(text) {
	const words = text.split(/\s+/).filter(Boolean).length;
	return `${Math.max(1, Math.round(words / 200))} min read`;
}
function dateOf(value) {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	return dateFormatter.format(date);
}
function cleanLink(value) {
	return value.split("?")[0];
}
function slugOf(link) {
	return new URL(link).pathname.split("/").filter(Boolean).at(-1) ?? link;
}
function parseMediumFeed(xml) {
	return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 5).map(([, item]) => {
		const link = cleanLink(tag(item, "link"));
		const text = plainText(tag(item, "content:encoded"));
		return {
			slug: slugOf(link),
			title: tag(item, "title"),
			excerpt: excerptOf(text),
			date: dateOf(tag(item, "pubDate")),
			readingTime: readingTimeOf(text),
			url: link
		};
	}).filter((article) => article.title && article.url);
}
async function getMediumArticles() {
	try {
		const response = await fetch(FEED_URL, {
			headers: { "user-agent": "Mozilla/5.0 (compatible; wahyuikbal-portfolio/1.0; +https://wahyuikbal.com)" },
			signal: AbortSignal.timeout(1e4)
		});
		if (!response.ok) return [];
		return parseMediumFeed(await response.text());
	} catch {
		return [];
	}
}
// src/lib/social-data.ts
/**
* Live follower counts for the social row. Scraping every platform is
* brittle (auth walls, markup churn), so only sources with stable
* public endpoints are fetched; the static values in `portfolio.ts`
* remain the fallback for everything else.
*/
var GITHUB_API = "https://api.github.com/users/wahyudesu";
function formatCount(n) {
	if (n >= 1e3) {
		const k = n / 1e3;
		return `${k >= 10 ? Math.round(k) : Math.round(k * 10) / 10}K`;
	}
	return String(n);
}
async function getSocialCounts() {
	try {
		const response = await fetch(GITHUB_API, {
			headers: {
				accept: "application/vnd.github+json",
				...process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
			},
			signal: AbortSignal.timeout(1e4)
		});
		if (!response.ok) return {};
		const data = await response.json();
		return typeof data.followers === "number" ? { GitHub: formatCount(data.followers) } : {};
	} catch {
		return {};
	}
}
// src/server/portfolio.ts?tss-serverfn-split
var TTL = 36e5;
var cached = null;
/** Single cached fetch for every remote source the home page renders. */
var loadHomeData_createServerFn_handler = createServerRpc({
	id: "04bcb29f32489dcd4fd02377e19d35030aaf84e9b9749037ac96696dca5dda29",
	name: "loadHomeData",
	filename: "src/server/portfolio.ts"
}, (opts) => loadHomeData.__executeServer(opts));
var loadHomeData = createServerFn({ method: "GET" }).handler(loadHomeData_createServerFn_handler, async () => {
	if (cached && Date.now() - cached.at < TTL) return cached.data;
	const [articles, contributions, socialCounts] = await Promise.all([
		getMediumArticles(),
		getContributions(),
		getSocialCounts()
	]);
	const data = {
		articles,
		contributions,
		socialCounts
	};
	cached = {
		data,
		at: Date.now()
	};
	return data;
});
export { loadHomeData_createServerFn_handler };

//# sourceMappingURL=portfolio-Ds_pY0Co.js.map