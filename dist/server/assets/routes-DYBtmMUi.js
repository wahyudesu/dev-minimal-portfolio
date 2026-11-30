import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { t as ArrowRight } from "./arrow-right-CcaeCopi.js";
import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { mt as cn } from "./useOpenChangeComplete-jjSXL1-C.js";
import { t as require_react } from "./react-D_cYyMSg.js";
import { i as ArrowLeft, n as Mail, r as ArrowUpRight, t as Star } from "./star-lo_XgvA2.js";
import { a as profile, c as socials, i as previousCompanies, n as currentCompany, o as quickSuggestions, r as featuredRepos, s as sections, t as collaborations, u as talks } from "./portfolio-Bv0C2Nt_.js";
import { i as HelpPopover, r as useSidebar } from "./side-panels-D0D-pYgR.js";
import { t as Button } from "./button-DatgJXbx.js";
import { c as CornerDownRight } from "./x-CABebGeE.js";
import { a as Link } from "./createSsrRpc-D9Af9F70.js";
import { n as SiteHeader, r as Component, t as SiteFooter } from "./site-chrome-Chzgtrgn.js";
import { t as Route } from "./routes-LAPJLohd.js";
// src/components/blocks.tsx
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ title, description, cta, badge }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: description ? "mb-6 grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-end sm:gap-10" : "mb-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "flex items-center gap-3 font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl",
			children: [title, badge]
		}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-md text-[15px] leading-relaxed text-muted-foreground",
			children: description
		}), cta && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: cta.href,
			className: "mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85",
			children: [cta.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
		})] })]
	});
}
// src/components/brand-mark.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var sizes = {
	xs: {
		box: "size-4 rounded",
		text: "text-[9px]",
		logo: "size-3"
	},
	sm: {
		box: "size-5 rounded-md",
		text: "text-[10px]",
		logo: "size-4"
	},
	md: {
		box: "size-7 rounded-lg",
		text: "text-xs",
		logo: "size-5"
	},
	lg: {
		box: "size-10 rounded-xl",
		text: "text-sm",
		logo: "size-7"
	}
};
/** Brand name with its mark, as one link to the brand's site. */
function BrandLink({ brand, size = "sm", className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "url" in brand ? brand.url : brand.href,
		target: "_blank",
		rel: "noreferrer",
		className: cn("inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:opacity-80", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {
			brand,
			size
		}), brand.name]
	});
}
/** Real logo when the brand publishes one; a lettermark otherwise. */
function BrandMark({ brand, size = "md" }) {
	const sizeClass = sizes[size];
	const initial = "initial" in brand ? brand.initial : brand.name.slice(0, 1);
	const tint = "tint" in brand ? brand.tint : "oklch(0.55 0.02 255)";
	const [failed, setFailed] = (0, import_react.useState)(false);
	const showLogo = Boolean(brand.logo) && !failed;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex shrink-0 items-center justify-center overflow-hidden", sizeClass.box, showLogo ? "bg-card ring-1 ring-border" : "font-semibold text-white/95"),
		style: showLogo ? void 0 : { backgroundColor: tint },
		"aria-hidden": true,
		children: showLogo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: brand.logo,
			alt: "",
			loading: "lazy",
			className: cn("object-contain", sizeClass.logo),
			onError: () => setFailed(true)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: sizeClass.text,
			children: initial
		})
	});
}
// src/components/section/article-list/index.tsx
function ArticleList({ articles }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "articles",
		"aria-label": sections.articles.title,
		className: "py-12 sm:py-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, { title: sections.articles.title }), articles.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "divide-y divide-border border-t border-border",
			children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: article.url,
				target: "_blank",
				rel: "noreferrer",
				className: "group relative -mx-3 flex flex-col gap-2 px-3 py-5 transition-colors hover:bg-muted/60 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-start sm:gap-10 sm:py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "order-2 text-xs tabular-nums text-muted-foreground sm:order-1",
						children: [
							article.date,
							" · ",
							article.readingTime
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "order-1 min-w-0 sm:order-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base leading-snug font-semibold sm:text-lg",
							children: article.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground",
							children: article.excerpt
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "order-3 absolute right-3 top-5 size-4 shrink-0 text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground sm:static sm:mt-0 sm:size-5" })
				]
			}, article.slug))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 flex justify-end",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: sections.articles.mediumUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
				children: [
					"Read more on ",
					sections.articles.sourceLabel,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
				]
			})
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-4 bg-paper-soft px-5 py-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: sections.articles.emptyLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: sections.articles.mediumUrl,
				target: "_blank",
				rel: "noreferrer",
				className: "text-xs font-medium text-muted-foreground hover:text-foreground",
				children: sections.articles.sourceLabel
			})]
		})]
	});
}
// src/components/heatmap-chrome.tsx
/** Fade used when the grid reveals; removed by the global reduced-motion rule. */
function Keyframes() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `@keyframes heatmap-fade { from { opacity: 0 } to { opacity: 1 } }` });
}
/** Placeholder for non-ready states; the grid only renders when ready. */
function ChartState({ status, height, empty, children }) {
	if (status === "empty" || status === "error") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center rounded-xl bg-muted/50 px-4 text-center",
		style: { height },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-medium text-foreground",
			children: empty.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-muted-foreground",
			children: empty.description
		})]
	});
	if (status === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "animate-pulse rounded-xl bg-muted/60",
		style: { height },
		"aria-hidden": true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
// src/lib/heatmap.ts
var DAY_MS = 864e5;
/** Shared easing for the heatmap's SVG reveals. */
var EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
/** Empty-cell fill; matches the muted track used across the UI. */
var TRACK = "color-mix(in oklch, var(--color-muted), transparent 40%)";
/** Deterministic PRNG so the sample series is identical on server and client. */
function mulberry32(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 1831565813 >>> 0;
		let t = a;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var SERIES_END = Date.UTC(2026, 7, 21);
function generateSeries(seed, days = 183) {
	const rand = mulberry32(seed);
	const out = [];
	let momentum = 0;
	for (let i = days - 1; i >= 0; i -= 1) {
		const t = SERIES_END - i * DAY_MS;
		const weekday = new Date(t).getUTCDay();
		const weekend = weekday === 0 || weekday === 6;
		momentum += (rand() - .5) * .9;
		momentum = Math.max(-1.4, Math.min(1.8, momentum));
		const base = (weekend ? .9 : 3.4) + momentum * (weekend ? .7 : 2.1);
		const value = rand() > (weekend ? .45 : .86) ? 0 : Math.max(0, Math.round(base + rand() * 5));
		out.push({
			t,
			value
		});
	}
	return out;
}
/** Deterministic sample series shown when live GitHub data is unavailable. */
var CONTRIBUTIONS = generateSeries(20260823);
/** Step 0–1 of the intensity scale as a colour on `hue`. */
function intensityColor(level, hue) {
	const alpha = .15 + Math.max(0, Math.min(1, level)) * .85;
	return `color-mix(in oklch, ${hue}, transparent ${Math.round((1 - alpha) * 100)}%)`;
}
function usePrefersReducedMotion() {
	const [reduce, setReduce] = import_react.useState(false);
	import_react.useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReduce(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	return reduce;
}
/** Tracks the content width of a wrapper element; `0` until measured. */
function useElementWidth() {
	const ref = import_react.useRef(null);
	const [width, setWidth] = import_react.useState(0);
	import_react.useEffect(() => {
		const element = ref.current;
		if (!element) return;
		setWidth(element.getBoundingClientRect().width);
		const observer = new ResizeObserver(([entry]) => {
			if (entry) setWidth(entry.contentRect.width);
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, []);
	return [ref, width];
}
// src/components/calendar-heatmap.tsx
var WEEKDAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var MONTH_FMT = new Intl.DateTimeFormat("en-US", {
	month: "short",
	timeZone: "UTC"
});
var DAY_FMT = new Intl.DateTimeFormat("en-US", {
	weekday: "short",
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC"
});
function weekStart(t) {
	return t - new Date(t).getUTCDay() * DAY_MS;
}
function CalendarHeatmap({ className, fullData = CONTRIBUTIONS, cell = 26, label = "contributions", hue = "var(--success)", status = "ready", onRetry }) {
	const reduce = usePrefersReducedMotion();
	const [wrapRef, width] = useElementWidth();
	const [hovered, setHovered] = import_react.useState(null);
	const data = import_react.useMemo(() => fullData.slice(-183), [fullData]);
	const byDay = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		for (const day of data) map.set(day.t, day);
		return map;
	}, [data]);
	const weeks = import_react.useMemo(() => {
		const start = data.at(0);
		const end = data.at(-1);
		if (!start || !end) return [];
		const first = weekStart(start.t);
		const last = weekStart(end.t);
		const columns = [];
		for (let w = first; w <= last; w += 7 * DAY_MS) {
			const column = [];
			for (let d = 0; d < 7; d += 1) {
				const t = w + d * DAY_MS;
				column.push(byDay.get(t) ?? (t >= start.t && t <= end.t ? {
					t,
					value: 0
				} : null));
			}
			columns.push(column);
		}
		return columns;
	}, [data, byDay]);
	const max = import_react.useMemo(() => Math.max(1, ...data.map((d) => d.value)), [data]);
	const streaks = import_react.useMemo(() => {
		let longest = 0;
		let run = 0;
		for (const day of data) {
			run = day.value > 0 ? run + 1 : 0;
			longest = Math.max(longest, run);
		}
		let current = 0;
		for (let i = data.length - 1; i >= 0; i -= 1) {
			const day = data[i];
			if (!day || day.value <= 0) break;
			current += 1;
		}
		return {
			longest,
			current
		};
	}, [data]);
	const LABEL_W = 30;
	const MONTH_H = 16;
	const CELL_GAP = 2;
	const available = Math.max(120, width - LABEL_W - 8);
	const columns = Math.max(weeks.length, 1);
	const fitted = Math.max(8, available / columns);
	const size = Math.max(6, Math.min(cell, fitted - CELL_GAP));
	const step = size + CELL_GAP;
	const gridW = weeks.length * step;
	const gridH = 7 * step;
	const w = LABEL_W + gridW;
	const h = MONTH_H + gridH;
	const bucket = import_react.useCallback((value) => value <= 0 ? 0 : Math.min(4, Math.ceil(value / max * 4)), [max]);
	const monthMarks = import_react.useMemo(() => {
		const marks = [];
		let lastMonth = -1;
		weeks.forEach((column, index) => {
			const day = column.find(Boolean);
			if (!day) return;
			const month = new Date(day.t).getUTCMonth();
			if (month === lastMonth) return;
			lastMonth = month;
			const x = LABEL_W + index * step;
			const previous = marks.at(-1);
			if (previous && x - previous.x < 28) return;
			marks.push({
				x,
				label: MONTH_FMT.format(day.t)
			});
		});
		return marks;
	}, [weeks, step]);
	const ready = width > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: wrapRef,
		className: cn("flex w-full flex-col text-muted-foreground", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keyframes, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartState, {
				status,
				height: h,
				empty: {
					title: "No activity yet",
					description: "The grid fills in as daily events are recorded."
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative w-full overflow-x-auto",
					children: !ready ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						width: w,
						height: h,
						viewBox: `0 0 ${w} ${h}`,
						className: "mx-auto block select-none",
						role: "img",
						"aria-label": `${label} over the last 6 months. Longest streak ${streaks.longest} days.`,
						onPointerLeave: () => setHovered(null),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [monthMarks.map((mark) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: mark.x,
							y: 11,
							fontSize: 9.5,
							fill: "currentColor",
							children: mark.label
						}, `${mark.x}-${mark.label}`)), [
							1,
							3,
							5
						].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: 0,
							y: MONTH_H + row * step + size / 2,
							dominantBaseline: "middle",
							fontSize: 9.5,
							fill: "currentColor",
							children: WEEKDAYS[row]
						}, row))] }), weeks.map((column, col) => column.map((day, row) => {
							if (!day) return null;
							const level = bucket(day.value);
							const active = hovered?.t === day.t;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: LABEL_W + col * step,
								y: MONTH_H + row * step,
								width: size,
								height: size,
								rx: Math.max(1.5, size * .22),
								fill: level === 0 ? TRACK : intensityColor(level / 4, hue),
								stroke: active ? "currentColor" : "transparent",
								strokeWidth: 1.25,
								className: "text-foreground",
								onPointerEnter: () => setHovered(day),
								style: {
									animation: reduce ? void 0 : `heatmap-fade 320ms ease-out ${Math.min((col * 7 + row) * 1.4, 520)}ms both`,
									transition: reduce ? void 0 : `stroke 120ms ${EASE}`
								}
							}, day.t);
						}))]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 h-4 text-[11px] tabular-nums text-muted-foreground transition-opacity duration-150",
				style: { opacity: hovered ? 1 : 0 },
				"aria-live": "polite",
				children: hovered ? `${hovered.value === 0 ? "No" : hovered.value} ${label} on ${DAY_FMT.format(hovered.t)}` : " "
			})
		]
	});
}
// src/components/section/contribution-graph/index.tsx
/** Contribution grid fed by real GitHub data, falling back to the sample series. */
function ContributionGraph({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarHeatmap, {
		fullData: data ?? CONTRIBUTIONS,
		label: "contributions",
		hue: "var(--success)",
		cell: 16
	});
}
/** Featured repositories below the contribution graph. */
function FeaturedRepos() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-semibold text-foreground",
				children: "Open Source Contributions"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "https://github.com/wahyudesu",
				target: "_blank",
				rel: "noreferrer",
				className: "inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
				children: ["More on GitHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-3",
			children: featuredRepos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: repo.url,
				target: "_blank",
				rel: "noreferrer",
				className: "group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "min-w-0 truncate text-sm font-semibold text-foreground group-hover:underline",
					children: repo.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3.5" }), repo.stars]
				})]
			}, repo.name))
		})]
	});
}
// src/components/bounce-cards.tsx
var PATTERN = [
	1,
	.5,
	-.3,
	-1,
	.2,
	.75,
	-.6,
	.35,
	-.85,
	.1
];
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var parseTransform = (value) => {
	const rotate = value.match(/rotate\(\s*(-?[\d.]+)deg\s*\)/);
	const translate = value.match(/translate\(\s*(-?[\d.]+)px(?:\s*,\s*(-?[\d.]+)px)?\s*\)/);
	return {
		x: translate ? Number(translate[1]) : 0,
		y: translate && translate[2] ? Number(translate[2]) : 0,
		rotate: rotate ? Number(rotate[1]) : 0
	};
};
var toCard = (item) => typeof item === "string" ? {
	src: item,
	srcSet: "",
	alt: "",
	aspect: 1
} : {
	src: item.src,
	srcSet: item.srcSet ?? "",
	alt: item.alt ?? "",
	aspect: item.aspect ?? 1
};
var deriveCards = (images) => {
	const seen = /* @__PURE__ */ new Map();
	return images.map((item) => {
		const card = toCard(item);
		const identity = JSON.stringify([
			card.src,
			card.srcSet,
			card.alt,
			card.aspect
		]);
		const nth = seen.get(identity) ?? 0;
		seen.set(identity, nth + 1);
		return {
			...card,
			id: nth === 0 ? identity : `${identity}#${nth}`
		};
	});
};
var useBounceEngine = ({ settings, onCardClick }) => {
	const rootRef = (0, import_react.useRef)(null);
	const cardRefs = (0, import_react.useRef)([]);
	const settingsRef = (0, import_react.useRef)(settings);
	const clickRef = (0, import_react.useRef)(onCardClick);
	const wakeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		settingsRef.current = settings;
		clickRef.current = onCardClick;
		wakeRef.current?.();
	});
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		if (!root) return void 0;
		const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
		const bodies = [];
		const state = {
			hovered: -1,
			time: 0,
			layer: -1
		};
		let raf = 0;
		let last = performance.now();
		let alive = true;
		const body = (i) => {
			if (!bodies[i]) {
				const slot = settingsRef.current.slots[i] ?? {
					x: 0,
					y: 0,
					rotate: 0
				};
				bodies[i] = {
					x: slot.x,
					y: slot.y,
					rotate: slot.rotate,
					scale: reduce ? 1 : 0,
					vx: 0,
					vy: 0,
					vr: 0,
					vs: 0,
					born: state.time
				};
			}
			return bodies[i];
		};
		const step = (value, velocity, target, stiffness, damping, dt) => {
			const next = velocity + ((target - value) * stiffness - velocity * damping) * dt;
			return [value + next * dt, next];
		};
		const frame = (now) => {
			raf = 0;
			if (!alive) return;
			const s = settingsRef.current;
			const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1e3));
			last = now;
			state.time += dt;
			const hovered = s.enableHover ? state.hovered : -1;
			const popStiffness = 170;
			const popDamping = 2 * (1 - .85 * s.bounciness) * Math.sqrt(popStiffness);
			const moveStiffness = 210;
			const moveDamping = 2 * (reduce ? 1 : .72) * Math.sqrt(moveStiffness);
			const substeps = Math.ceil(dt / (1 / 240));
			const h = dt / substeps;
			let moving = 0;
			for (let i = 0; i < s.slots.length; i++) {
				const el = cardRefs.current[i];
				if (!el) continue;
				const card = body(i);
				const slot = s.slots[i];
				const appeared = reduce || state.time - card.born >= s.delay + i * s.stagger;
				let targetX = slot.x;
				let targetY = slot.y;
				let targetRotate = slot.rotate;
				let targetScale = appeared ? 1 : 0;
				if (hovered >= 0 && appeared) {
					if (i === hovered) {
						targetY = slot.y - s.cardSize * .04;
						targetRotate = 0;
						targetScale = s.hoverScale;
					} else targetX = slot.x + Math.sign(i - hovered) * s.pushDistance;
				}
				for (let k = 0; k < substeps; k++) {
					[card.x, card.vx] = step(card.x, card.vx, targetX, moveStiffness, moveDamping, h);
					[card.y, card.vy] = step(card.y, card.vy, targetY, moveStiffness, moveDamping, h);
					[card.rotate, card.vr] = step(card.rotate, card.vr, targetRotate, moveStiffness, moveDamping, h);
					if (reduce) {
						card.scale = targetScale;
						card.vs = 0;
					} else [card.scale, card.vs] = step(card.scale, card.vs, targetScale, popStiffness, popDamping, h);
				}
				moving += Math.abs(card.vx) + Math.abs(card.vy) + Math.abs(card.vr) + Math.abs(card.vs) * 100 + Math.abs(targetX - card.x) + Math.abs(targetY - card.y) + Math.abs(targetRotate - card.rotate) + Math.abs(targetScale - card.scale) * 100 + (appeared ? 0 : 1);
				el.style.transform = `translate(-50%, -50%) translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, 0) rotate(${card.rotate.toFixed(3)}deg) scale(${Math.max(0, card.scale).toFixed(4)})`;
			}
			if (state.layer !== hovered) {
				state.layer = hovered;
				cardRefs.current.forEach((el, i) => {
					if (!el) return;
					el.style.zIndex = i === hovered ? String(s.slots.length + 1) : String(i + 1);
					el.toggleAttribute("data-active", i === hovered);
				});
			}
			if (moving > .02) raf = requestAnimationFrame(frame);
		};
		const wake = () => {
			if (raf || !alive) return;
			last = performance.now();
			raf = requestAnimationFrame(frame);
		};
		wakeRef.current = wake;
		const pick = (event) => {
			const s = settingsRef.current;
			const rect = root.getBoundingClientRect();
			const px = event.clientX - rect.left - rect.width / 2;
			const py = event.clientY - rect.top - rect.height / 2;
			let best = -1;
			let distance = Infinity;
			s.slots.forEach((slot, i) => {
				const gap = Math.abs(px - slot.x);
				if (gap < distance) {
					distance = gap;
					best = i;
				}
			});
			if (best < 0) return -1;
			const slot = s.slots[best];
			const half = s.cardSize / 2;
			if (Math.abs(py - slot.y) > half + 12 || distance > half + 12) return -1;
			if (state.hovered >= 0 && state.hovered !== best) {
				const current = s.slots[state.hovered];
				if (current && Math.abs(px - current.x) - distance < 6) return state.hovered;
			}
			return best;
		};
		const onMove = (event) => {
			const next = pick(event);
			if (next !== state.hovered) {
				state.hovered = next;
				wake();
			}
		};
		const onLeave = () => {
			if (state.hovered !== -1) {
				state.hovered = -1;
				wake();
			}
		};
		const onClick = (event) => {
			const index = pick(event);
			if (index < 0) return;
			const card = bodies[index];
			if (card && !reduce) card.vs -= 2.2;
			wake();
			clickRef.current?.(index);
		};
		const onFocus = (event) => {
			const index = cardRefs.current.indexOf(event.target);
			if (index >= 0) {
				state.hovered = index;
				wake();
			}
		};
		const onKey = (event) => {
			if (event.key !== "Enter" && event.key !== " ") return;
			const index = cardRefs.current.indexOf(event.target);
			if (index < 0 || !settingsRef.current.clickable) return;
			event.preventDefault();
			if (bodies[index] && !reduce) bodies[index].vs -= 2.2;
			wake();
			clickRef.current?.(index);
		};
		root.addEventListener("pointermove", onMove);
		root.addEventListener("pointerdown", onMove);
		root.addEventListener("pointerleave", onLeave);
		root.addEventListener("click", onClick);
		root.addEventListener("focusin", onFocus);
		root.addEventListener("focusout", onLeave);
		root.addEventListener("keydown", onKey);
		wake();
		return () => {
			alive = false;
			cancelAnimationFrame(raf);
			wakeRef.current = null;
			root.removeEventListener("pointermove", onMove);
			root.removeEventListener("pointerdown", onMove);
			root.removeEventListener("pointerleave", onLeave);
			root.removeEventListener("click", onClick);
			root.removeEventListener("focusin", onFocus);
			root.removeEventListener("focusout", onLeave);
			root.removeEventListener("keydown", onKey);
		};
	}, []);
	return {
		rootRef,
		cardRefs
	};
};
function BounceCardItem({ card, index, clickable, sizes, cardRef }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: cardRef,
		className: `bounce-cards__card${clickable ? " bounce-cards__card--clickable" : ""}`,
		style: {
			zIndex: index + 1,
			"--bounce-cards-aspect": card.aspect
		},
		...clickable ? {
			role: "button",
			tabIndex: 0,
			"aria-label": card.alt || `Card ${index + 1}`
		} : null,
		children: card.src && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: card.src,
			srcSet: card.srcSet || void 0,
			sizes: card.srcSet ? sizes : void 0,
			alt: card.alt,
			loading: "lazy",
			decoding: "async",
			draggable: false
		})
	});
}
function BounceCards({ images = [], className = "", style, sizes, containerWidth = 400, containerHeight = 400, cardSize = 200, spread = 85, rotation = 10, arc = 0, animationDelay = .5, animationStagger = .06, bounciness = .6, enableHover = true, pushDistance = 160, hoverScale = 1.06, borderWidth = 5, borderColor, radius = 25, shadow = true, transformStyles, onCardClick }) {
	const cards = deriveCards(images);
	const middle = (cards.length - 1) / 2;
	const reach = Math.max(1, middle);
	const settings = {
		slots: cards.map((_, i) => {
			const custom = transformStyles ? parseTransform(transformStyles[i]) : null;
			if (custom) return custom;
			const offset = i - middle;
			return {
				x: offset * spread,
				y: arc * (offset / reach) ** 2,
				rotate: rotation * PATTERN[i % PATTERN.length]
			};
		}),
		cardSize: Math.max(10, cardSize),
		delay: Math.max(0, animationDelay),
		stagger: Math.max(0, animationStagger),
		bounciness: clamp(bounciness, 0, 1),
		enableHover,
		pushDistance,
		hoverScale: clamp(hoverScale, .5, 2),
		clickable: typeof onCardClick === "function"
	};
	const { rootRef, cardRefs } = useBounceEngine({
		settings,
		onCardClick
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: rootRef,
		className: `bounce-cards${className ? ` ${className}` : ""}`,
		style: {
			width: containerWidth,
			height: containerHeight,
			"--bounce-cards-size": `${settings.cardSize}px`,
			"--bounce-cards-border": `${Math.max(0, borderWidth)}px`,
			...borderColor ? { "--bounce-cards-border-color": borderColor } : null,
			"--bounce-cards-radius": `${Math.max(0, radius)}px`,
			"--bounce-cards-shadow": shadow ? "0 1px 2px rgba(0, 0, 0, 0.12), 0 10px 28px -6px rgba(0, 0, 0, 0.32)" : "none",
			"--bounce-cards-shadow-active": shadow ? "0 2px 4px rgba(0, 0, 0, 0.14), 0 22px 44px -10px rgba(0, 0, 0, 0.42)" : "none",
			...style
		},
		children: cards.map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BounceCardItem, {
			card,
			index: i,
			clickable: settings.clickable,
			sizes,
			cardRef: (el) => {
				cardRefs.current[i] = el;
			}
		}, card.id))
	});
}
// src/components/section/experience-fan/index.tsx
/** Mobile swaps the fan for a one-poster-per-swipe carousel; the fan spread won't fit 360px. */
function useCompact() {
	const [compact, setCompact] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const query = window.matchMedia("(max-width: 40rem)");
		const update = () => setCompact(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);
	return compact;
}
function ExperienceFan() {
	const compact = useCompact();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "experience",
		"aria-label": sections.experience.title,
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, { title: sections.experience.title })
			}),
			compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex snap-x snap-mandatory overflow-x-auto pb-14",
				children: talks.map((talk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: talk.href,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "flex w-[55%] shrink-0 snap-center items-center justify-center px-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: talk.image,
						srcSet: talk.srcSet,
						sizes: "(max-width: 400px) 55vw, 220px",
						alt: talk.title,
						loading: "lazy",
						style: { aspectRatio: talk.aspect },
						className: "h-auto w-full max-w-[220px] rounded-2xl border-[3px] border-(--speaking-card-border) object-cover shadow-[0_1px_2px_rgba(0,0,0,0.12),0_10px_28px_-6px_rgba(0,0,0,0.32)]"
					})
				}, talk.image))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-8 flex touch-pan-y justify-center pb-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BounceCards, {
					images: talks.map((talk) => ({
						src: talk.image,
						srcSet: talk.srcSet,
						alt: talk.title,
						aspect: talk.aspect
					})),
					sizes: "195px",
					containerWidth: 500,
					containerHeight: 320,
					cardSize: 195,
					spread: 78,
					rotation: 15,
					arc: 60,
					pushDistance: 0,
					hoverScale: 1,
					bounciness: 0,
					animationDelay: .2,
					animationStagger: .28,
					borderWidth: 4,
					radius: 25,
					shadow: true,
					enableHover: true,
					onCardClick: (i) => window.open(talks[i].href, "_blank", "noopener")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "absolute bottom-1.5 left-1/2 z-10 -translate-x-1/2 rounded-full border border-border bg-background/85 px-4 py-1.5 text-sm backdrop-blur-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold tabular-nums",
						children: [talks.length, "+"]
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "speaking events"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				children: talks.map((talk) => talk.title).join(". ")
			})
		]
	});
}
// src/lib/social-icons.tsx
var socialIcons = {
	linkedin: { path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
	instagram: { path: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" },
	github: { path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
	youtube: { path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
	medium: { path: "M4.21 0A4.201 4.201 0 0 0 0 4.21v15.58A4.201 4.201 0 0 0 4.21 24h15.58A4.201 4.201 0 0 0 24 19.79v-1.093c-.137.013-.278.02-.422.02-2.577 0-4.027-2.146-4.09-4.832a7.592 7.592 0 0 1 .022-.708c.093-1.186.475-2.241 1.105-3.022a3.885 3.885 0 0 1 1.395-1.1c.468-.237 1.127-.367 1.664-.367h.023c.101 0 .202.004.303.01V4.211A4.201 4.201 0 0 0 19.79 0Zm.198 5.583h4.165l3.588 8.435 3.59-8.435h3.864v.146l-.019.004c-.705.16-1.063.397-1.063 1.254h-.003l.003 10.274c.06.676.424.885 1.063 1.03l.02.004v.145h-4.923v-.145l.019-.005c.639-.144.994-.353 1.054-1.03V7.267l-4.745 11.15h-.261L6.15 7.569v9.445c0 .857.358 1.094 1.063 1.253l.02.004v.147H4.405v-.147l.019-.004c.705-.16 1.065-.397 1.065-1.253V6.987c0-.857-.358-1.094-1.064-1.254l-.018-.004zm19.25 3.668c-1.086.023-1.733 1.323-1.813 3.124H24V9.298a1.378 1.378 0 0 0-.342-.047Zm-1.862 3.632c-.1 1.756.86 3.239 2.204 3.634v-3.634z" },
	threads: { path: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" },
	mail: { Icon: Mail }
};
// src/components/social-icons.tsx
/** Renders one platform's brand mark in the current text colour. */
function SocialGlyph({ name, className }) {
	const icon = socialIcons[name];
	const classes = cn("size-[18px] shrink-0", className);
	if ("path" in icon) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": true,
		focusable: "false",
		className: classes,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: icon.path })
	});
	const Icon = icon.Icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className: classes,
		strokeWidth: 1.8,
		"aria-hidden": true
	});
}
// src/components/section/profile-connections/index.tsx
/** One channel: a small badge with icon + follower count. */
function SocialButton({ social, followers }) {
	const label = `${social.label} · ${followers} followers`;
	const badge = "inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground";
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialGlyph, {
		name: social.icon,
		className: "size-3"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "tabular-nums",
		children: followers
	})] });
	const badgeElement = social.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: social.href,
		target: "_blank",
		rel: "noreferrer",
		className: badge,
		"aria-label": label,
		children: content
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `${badge} opacity-60`,
		children: content
	});
	if (!social.username) return badgeElement;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HelpPopover, {
		title: social.label,
		description: social.username,
		align: "start",
		children: badgeElement
	});
}
/** Socials on the left, featured brands on the right. */
function ProfileConnections({ counts }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[19rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-medium text-muted-foreground",
				children: "Connect with me"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: socials.map((social) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialButton, {
					social,
					followers: counts[social.label] ?? social.followers
				}, social.label))
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sm:max-w-[45%] sm:text-right",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: profile.collaborationLabel
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:justify-end",
				children: collaborations.map((collaboration) => collaboration.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLink, {
					brand: collaboration,
					size: "xs",
					className: "gap-1 text-xs text-muted-foreground"
				}, collaboration.name) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground/60",
					title: `${collaboration.name}: link coming soon`,
					children: collaboration.name
				}, collaboration.name))
			})]
		})]
	});
}
// src/components/section/suggestion-bar/index.tsx
function SuggestionBar() {
	const { ask } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-label": "Suggestions",
		className: "scrollbar-none mt-6 flex gap-2 overflow-x-auto overscroll-x-contain pb-1",
		children: quickSuggestions.map((suggestion) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			size: "sm",
			className: "shrink-0",
			onClick: () => ask(suggestion),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerDownRight, { className: "size-3 text-muted-foreground" }), suggestion]
		}, suggestion))
	});
}
// node_modules/.pnpm/embla-carousel-reactive-utils@8.6.0_embla-carousel@8.6.0/node_modules/embla-carousel-reactive-utils/esm/embla-carousel-reactive-utils.esm.js
function isObject$1(subject) {
	return Object.prototype.toString.call(subject) === "[object Object]";
}
function isRecord(subject) {
	return isObject$1(subject) || Array.isArray(subject);
}
function canUseDOM() {
	return !!(typeof window !== "undefined" && window.document && window.document.createElement);
}
function areOptionsEqual(optionsA, optionsB) {
	const optionsAKeys = Object.keys(optionsA);
	const optionsBKeys = Object.keys(optionsB);
	if (optionsAKeys.length !== optionsBKeys.length) return false;
	if (JSON.stringify(Object.keys(optionsA.breakpoints || {})) !== JSON.stringify(Object.keys(optionsB.breakpoints || {}))) return false;
	return optionsAKeys.every((key) => {
		const valueA = optionsA[key];
		const valueB = optionsB[key];
		if (typeof valueA === "function") return `${valueA}` === `${valueB}`;
		if (!isRecord(valueA) || !isRecord(valueB)) return valueA === valueB;
		return areOptionsEqual(valueA, valueB);
	});
}
function sortAndMapPluginToOptions(plugins) {
	return plugins.concat().sort((a, b) => a.name > b.name ? 1 : -1).map((plugin) => plugin.options);
}
function arePluginsEqual(pluginsA, pluginsB) {
	if (pluginsA.length !== pluginsB.length) return false;
	const optionsA = sortAndMapPluginToOptions(pluginsA);
	const optionsB = sortAndMapPluginToOptions(pluginsB);
	return optionsA.every((optionA, index) => {
		const optionB = optionsB[index];
		return areOptionsEqual(optionA, optionB);
	});
}
// node_modules/.pnpm/embla-carousel@8.6.0/node_modules/embla-carousel/esm/embla-carousel.esm.js
function isNumber(subject) {
	return typeof subject === "number";
}
function isString(subject) {
	return typeof subject === "string";
}
function isBoolean(subject) {
	return typeof subject === "boolean";
}
function isObject(subject) {
	return Object.prototype.toString.call(subject) === "[object Object]";
}
function mathAbs(n) {
	return Math.abs(n);
}
function mathSign(n) {
	return Math.sign(n);
}
function deltaAbs(valueB, valueA) {
	return mathAbs(valueB - valueA);
}
function factorAbs(valueB, valueA) {
	if (valueB === 0 || valueA === 0) return 0;
	if (mathAbs(valueB) <= mathAbs(valueA)) return 0;
	return mathAbs(deltaAbs(mathAbs(valueB), mathAbs(valueA)) / valueB);
}
function roundToTwoDecimals(num) {
	return Math.round(num * 100) / 100;
}
function arrayKeys(array) {
	return objectKeys(array).map(Number);
}
function arrayLast(array) {
	return array[arrayLastIndex(array)];
}
function arrayLastIndex(array) {
	return Math.max(0, array.length - 1);
}
function arrayIsLastIndex(array, index) {
	return index === arrayLastIndex(array);
}
function arrayFromNumber(n, startAt = 0) {
	return Array.from(Array(n), (_, i) => startAt + i);
}
function objectKeys(object) {
	return Object.keys(object);
}
function objectsMergeDeep(objectA, objectB) {
	return [objectA, objectB].reduce((mergedObjects, currentObject) => {
		objectKeys(currentObject).forEach((key) => {
			const valueA = mergedObjects[key];
			const valueB = currentObject[key];
			mergedObjects[key] = isObject(valueA) && isObject(valueB) ? objectsMergeDeep(valueA, valueB) : valueB;
		});
		return mergedObjects;
	}, {});
}
function isMouseEvent(evt, ownerWindow) {
	return typeof ownerWindow.MouseEvent !== "undefined" && evt instanceof ownerWindow.MouseEvent;
}
function Alignment(align, viewSize) {
	const predefined = {
		start,
		center,
		end
	};
	function start() {
		return 0;
	}
	function center(n) {
		return end(n) / 2;
	}
	function end(n) {
		return viewSize - n;
	}
	function measure(n, index) {
		if (isString(align)) return predefined[align](n);
		return align(viewSize, n, index);
	}
	return { measure };
}
function EventStore() {
	let listeners = [];
	function add(node, type, handler, options = { passive: true }) {
		let removeListener;
		if ("addEventListener" in node) {
			node.addEventListener(type, handler, options);
			removeListener = () => node.removeEventListener(type, handler, options);
		} else {
			const legacyMediaQueryList = node;
			legacyMediaQueryList.addListener(handler);
			removeListener = () => legacyMediaQueryList.removeListener(handler);
		}
		listeners.push(removeListener);
		return self;
	}
	function clear() {
		listeners = listeners.filter((remove) => remove());
	}
	const self = {
		add,
		clear
	};
	return self;
}
function Animations(ownerDocument, ownerWindow, update, render) {
	const documentVisibleHandler = EventStore();
	const fixedTimeStep = 1e3 / 60;
	let lastTimeStamp = null;
	let accumulatedTime = 0;
	let animationId = 0;
	function init() {
		documentVisibleHandler.add(ownerDocument, "visibilitychange", () => {
			if (ownerDocument.hidden) reset();
		});
	}
	function destroy() {
		stop();
		documentVisibleHandler.clear();
	}
	function animate(timeStamp) {
		if (!animationId) return;
		if (!lastTimeStamp) {
			lastTimeStamp = timeStamp;
			update();
			update();
		}
		const timeElapsed = timeStamp - lastTimeStamp;
		lastTimeStamp = timeStamp;
		accumulatedTime += timeElapsed;
		while (accumulatedTime >= fixedTimeStep) {
			update();
			accumulatedTime -= fixedTimeStep;
		}
		render(accumulatedTime / fixedTimeStep);
		if (animationId) animationId = ownerWindow.requestAnimationFrame(animate);
	}
	function start() {
		if (animationId) return;
		animationId = ownerWindow.requestAnimationFrame(animate);
	}
	function stop() {
		ownerWindow.cancelAnimationFrame(animationId);
		lastTimeStamp = null;
		accumulatedTime = 0;
		animationId = 0;
	}
	function reset() {
		lastTimeStamp = null;
		accumulatedTime = 0;
	}
	return {
		init,
		destroy,
		start,
		stop,
		update,
		render
	};
}
function Axis(axis, contentDirection) {
	const isRightToLeft = contentDirection === "rtl";
	const isVertical = axis === "y";
	const scroll = isVertical ? "y" : "x";
	const cross = isVertical ? "x" : "y";
	const sign = !isVertical && isRightToLeft ? -1 : 1;
	const startEdge = getStartEdge();
	const endEdge = getEndEdge();
	function measureSize(nodeRect) {
		const { height, width } = nodeRect;
		return isVertical ? height : width;
	}
	function getStartEdge() {
		if (isVertical) return "top";
		return isRightToLeft ? "right" : "left";
	}
	function getEndEdge() {
		if (isVertical) return "bottom";
		return isRightToLeft ? "left" : "right";
	}
	function direction(n) {
		return n * sign;
	}
	return {
		scroll,
		cross,
		startEdge,
		endEdge,
		measureSize,
		direction
	};
}
function Limit(min = 0, max = 0) {
	const length = mathAbs(min - max);
	function reachedMin(n) {
		return n < min;
	}
	function reachedMax(n) {
		return n > max;
	}
	function reachedAny(n) {
		return reachedMin(n) || reachedMax(n);
	}
	function constrain(n) {
		if (!reachedAny(n)) return n;
		return reachedMin(n) ? min : max;
	}
	function removeOffset(n) {
		if (!length) return n;
		return n - length * Math.ceil((n - max) / length);
	}
	return {
		length,
		max,
		min,
		constrain,
		reachedAny,
		reachedMax,
		reachedMin,
		removeOffset
	};
}
function Counter(max, start, loop) {
	const { constrain } = Limit(0, max);
	const loopEnd = max + 1;
	let counter = withinLimit(start);
	function withinLimit(n) {
		return !loop ? constrain(n) : mathAbs((loopEnd + n) % loopEnd);
	}
	function get() {
		return counter;
	}
	function set(n) {
		counter = withinLimit(n);
		return self;
	}
	function add(n) {
		return clone().set(get() + n);
	}
	function clone() {
		return Counter(max, get(), loop);
	}
	const self = {
		get,
		set,
		add,
		clone
	};
	return self;
}
function DragHandler(axis, rootNode, ownerDocument, ownerWindow, target, dragTracker, location, animation, scrollTo, scrollBody, scrollTarget, index, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, baseFriction, watchDrag) {
	const { cross: crossAxis, direction } = axis;
	const focusNodes = [
		"INPUT",
		"SELECT",
		"TEXTAREA"
	];
	const nonPassiveEvent = { passive: false };
	const initEvents = EventStore();
	const dragEvents = EventStore();
	const goToNextThreshold = Limit(50, 225).constrain(percentOfView.measure(20));
	const snapForceBoost = {
		mouse: 300,
		touch: 400
	};
	const freeForceBoost = {
		mouse: 500,
		touch: 600
	};
	const baseSpeed = dragFree ? 43 : 25;
	let isMoving = false;
	let startScroll = 0;
	let startCross = 0;
	let pointerIsDown = false;
	let preventScroll = false;
	let preventClick = false;
	let isMouse = false;
	function init(emblaApi) {
		if (!watchDrag) return;
		function downIfAllowed(evt) {
			if (isBoolean(watchDrag) || watchDrag(emblaApi, evt)) down(evt);
		}
		const node = rootNode;
		initEvents.add(node, "dragstart", (evt) => evt.preventDefault(), nonPassiveEvent).add(node, "touchmove", () => void 0, nonPassiveEvent).add(node, "touchend", () => void 0).add(node, "touchstart", downIfAllowed).add(node, "mousedown", downIfAllowed).add(node, "touchcancel", up).add(node, "contextmenu", up).add(node, "click", click, true);
	}
	function destroy() {
		initEvents.clear();
		dragEvents.clear();
	}
	function addDragEvents() {
		const node = isMouse ? ownerDocument : rootNode;
		dragEvents.add(node, "touchmove", move, nonPassiveEvent).add(node, "touchend", up).add(node, "mousemove", move, nonPassiveEvent).add(node, "mouseup", up);
	}
	function isFocusNode(node) {
		const nodeName = node.nodeName || "";
		return focusNodes.includes(nodeName);
	}
	function forceBoost() {
		return (dragFree ? freeForceBoost : snapForceBoost)[isMouse ? "mouse" : "touch"];
	}
	function allowedForce(force, targetChanged) {
		const next = index.add(mathSign(force) * -1);
		const baseForce = scrollTarget.byDistance(force, !dragFree).distance;
		if (dragFree || mathAbs(force) < goToNextThreshold) return baseForce;
		if (skipSnaps && targetChanged) return baseForce * .5;
		return scrollTarget.byIndex(next.get(), 0).distance;
	}
	function down(evt) {
		const isMouseEvt = isMouseEvent(evt, ownerWindow);
		isMouse = isMouseEvt;
		preventClick = dragFree && isMouseEvt && !evt.buttons && isMoving;
		isMoving = deltaAbs(target.get(), location.get()) >= 2;
		if (isMouseEvt && evt.button !== 0) return;
		if (isFocusNode(evt.target)) return;
		pointerIsDown = true;
		dragTracker.pointerDown(evt);
		scrollBody.useFriction(0).useDuration(0);
		target.set(location);
		addDragEvents();
		startScroll = dragTracker.readPoint(evt);
		startCross = dragTracker.readPoint(evt, crossAxis);
		eventHandler.emit("pointerDown");
	}
	function move(evt) {
		if (!isMouseEvent(evt, ownerWindow) && evt.touches.length >= 2) return up(evt);
		const lastScroll = dragTracker.readPoint(evt);
		const lastCross = dragTracker.readPoint(evt, crossAxis);
		const diffScroll = deltaAbs(lastScroll, startScroll);
		const diffCross = deltaAbs(lastCross, startCross);
		if (!preventScroll && !isMouse) {
			if (!evt.cancelable) return up(evt);
			preventScroll = diffScroll > diffCross;
			if (!preventScroll) return up(evt);
		}
		const diff = dragTracker.pointerMove(evt);
		if (diffScroll > dragThreshold) preventClick = true;
		scrollBody.useFriction(.3).useDuration(.75);
		animation.start();
		target.add(direction(diff));
		evt.preventDefault();
	}
	function up(evt) {
		const targetChanged = scrollTarget.byDistance(0, false).index !== index.get();
		const rawForce = dragTracker.pointerUp(evt) * forceBoost();
		const force = allowedForce(direction(rawForce), targetChanged);
		const forceFactor = factorAbs(rawForce, force);
		const speed = baseSpeed - 10 * forceFactor;
		const friction = baseFriction + forceFactor / 50;
		preventScroll = false;
		pointerIsDown = false;
		dragEvents.clear();
		scrollBody.useDuration(speed).useFriction(friction);
		scrollTo.distance(force, !dragFree);
		isMouse = false;
		eventHandler.emit("pointerUp");
	}
	function click(evt) {
		if (preventClick) {
			evt.stopPropagation();
			evt.preventDefault();
			preventClick = false;
		}
	}
	function pointerDown() {
		return pointerIsDown;
	}
	return {
		init,
		destroy,
		pointerDown
	};
}
function DragTracker(axis, ownerWindow) {
	const logInterval = 170;
	let startEvent;
	let lastEvent;
	function readTime(evt) {
		return evt.timeStamp;
	}
	function readPoint(evt, evtAxis) {
		const coord = `client${(evtAxis || axis.scroll) === "x" ? "X" : "Y"}`;
		return (isMouseEvent(evt, ownerWindow) ? evt : evt.touches[0])[coord];
	}
	function pointerDown(evt) {
		startEvent = evt;
		lastEvent = evt;
		return readPoint(evt);
	}
	function pointerMove(evt) {
		const diff = readPoint(evt) - readPoint(lastEvent);
		const expired = readTime(evt) - readTime(startEvent) > logInterval;
		lastEvent = evt;
		if (expired) startEvent = evt;
		return diff;
	}
	function pointerUp(evt) {
		if (!startEvent || !lastEvent) return 0;
		const diffDrag = readPoint(lastEvent) - readPoint(startEvent);
		const diffTime = readTime(evt) - readTime(startEvent);
		const expired = readTime(evt) - readTime(lastEvent) > logInterval;
		const force = diffDrag / diffTime;
		return diffTime && !expired && mathAbs(force) > .1 ? force : 0;
	}
	return {
		pointerDown,
		pointerMove,
		pointerUp,
		readPoint
	};
}
function NodeRects() {
	function measure(node) {
		const { offsetTop, offsetLeft, offsetWidth, offsetHeight } = node;
		return {
			top: offsetTop,
			right: offsetLeft + offsetWidth,
			bottom: offsetTop + offsetHeight,
			left: offsetLeft,
			width: offsetWidth,
			height: offsetHeight
		};
	}
	return { measure };
}
function PercentOfView(viewSize) {
	function measure(n) {
		return viewSize * (n / 100);
	}
	return { measure };
}
function ResizeHandler(container, eventHandler, ownerWindow, slides, axis, watchResize, nodeRects) {
	const observeNodes = [container].concat(slides);
	let resizeObserver;
	let containerSize;
	let slideSizes = [];
	let destroyed = false;
	function readSize(node) {
		return axis.measureSize(nodeRects.measure(node));
	}
	function init(emblaApi) {
		if (!watchResize) return;
		containerSize = readSize(container);
		slideSizes = slides.map(readSize);
		function defaultCallback(entries) {
			for (const entry of entries) {
				if (destroyed) return;
				const isContainer = entry.target === container;
				const slideIndex = slides.indexOf(entry.target);
				const lastSize = isContainer ? containerSize : slideSizes[slideIndex];
				if (mathAbs(readSize(isContainer ? container : slides[slideIndex]) - lastSize) >= .5) {
					emblaApi.reInit();
					eventHandler.emit("resize");
					break;
				}
			}
		}
		resizeObserver = new ResizeObserver((entries) => {
			if (isBoolean(watchResize) || watchResize(emblaApi, entries)) defaultCallback(entries);
		});
		ownerWindow.requestAnimationFrame(() => {
			observeNodes.forEach((node) => resizeObserver.observe(node));
		});
	}
	function destroy() {
		destroyed = true;
		if (resizeObserver) resizeObserver.disconnect();
	}
	return {
		init,
		destroy
	};
}
function ScrollBody(location, offsetLocation, previousLocation, target, baseDuration, baseFriction) {
	let scrollVelocity = 0;
	let scrollDirection = 0;
	let scrollDuration = baseDuration;
	let scrollFriction = baseFriction;
	let rawLocation = location.get();
	let rawLocationPrevious = 0;
	function seek() {
		const displacement = target.get() - location.get();
		const isInstant = !scrollDuration;
		let scrollDistance = 0;
		if (isInstant) {
			scrollVelocity = 0;
			previousLocation.set(target);
			location.set(target);
			scrollDistance = displacement;
		} else {
			previousLocation.set(location);
			scrollVelocity += displacement / scrollDuration;
			scrollVelocity *= scrollFriction;
			rawLocation += scrollVelocity;
			location.add(scrollVelocity);
			scrollDistance = rawLocation - rawLocationPrevious;
		}
		scrollDirection = mathSign(scrollDistance);
		rawLocationPrevious = rawLocation;
		return self;
	}
	function settled() {
		return mathAbs(target.get() - offsetLocation.get()) < .001;
	}
	function duration() {
		return scrollDuration;
	}
	function direction() {
		return scrollDirection;
	}
	function velocity() {
		return scrollVelocity;
	}
	function useBaseDuration() {
		return useDuration(baseDuration);
	}
	function useBaseFriction() {
		return useFriction(baseFriction);
	}
	function useDuration(n) {
		scrollDuration = n;
		return self;
	}
	function useFriction(n) {
		scrollFriction = n;
		return self;
	}
	const self = {
		direction,
		duration,
		velocity,
		seek,
		settled,
		useBaseFriction,
		useBaseDuration,
		useFriction,
		useDuration
	};
	return self;
}
function ScrollBounds(limit, location, target, scrollBody, percentOfView) {
	const pullBackThreshold = percentOfView.measure(10);
	const edgeOffsetTolerance = percentOfView.measure(50);
	const frictionLimit = Limit(.1, .99);
	let disabled = false;
	function shouldConstrain() {
		if (disabled) return false;
		if (!limit.reachedAny(target.get())) return false;
		if (!limit.reachedAny(location.get())) return false;
		return true;
	}
	function constrain(pointerDown) {
		if (!shouldConstrain()) return;
		const diffToEdge = mathAbs(limit[limit.reachedMin(location.get()) ? "min" : "max"] - location.get());
		const diffToTarget = target.get() - location.get();
		const friction = frictionLimit.constrain(diffToEdge / edgeOffsetTolerance);
		target.subtract(diffToTarget * friction);
		if (!pointerDown && mathAbs(diffToTarget) < pullBackThreshold) {
			target.set(limit.constrain(target.get()));
			scrollBody.useDuration(25).useBaseFriction();
		}
	}
	function toggleActive(active) {
		disabled = !active;
	}
	return {
		shouldConstrain,
		constrain,
		toggleActive
	};
}
function ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance) {
	const scrollBounds = Limit(-contentSize + viewSize, 0);
	const snapsBounded = measureBounded();
	const scrollContainLimit = findScrollContainLimit();
	const snapsContained = measureContained();
	function usePixelTolerance(bound, snap) {
		return deltaAbs(bound, snap) <= 1;
	}
	function findScrollContainLimit() {
		const startSnap = snapsBounded[0];
		const endSnap = arrayLast(snapsBounded);
		return Limit(snapsBounded.lastIndexOf(startSnap), snapsBounded.indexOf(endSnap) + 1);
	}
	function measureBounded() {
		return snapsAligned.map((snapAligned, index) => {
			const { min, max } = scrollBounds;
			const snap = scrollBounds.constrain(snapAligned);
			const isFirst = !index;
			const isLast = arrayIsLastIndex(snapsAligned, index);
			if (isFirst) return max;
			if (isLast) return min;
			if (usePixelTolerance(min, snap)) return min;
			if (usePixelTolerance(max, snap)) return max;
			return snap;
		}).map((scrollBound) => parseFloat(scrollBound.toFixed(3)));
	}
	function measureContained() {
		if (contentSize <= viewSize + pixelTolerance) return [scrollBounds.max];
		if (containScroll === "keepSnaps") return snapsBounded;
		const { min, max } = scrollContainLimit;
		return snapsBounded.slice(min, max);
	}
	return {
		snapsContained,
		scrollContainLimit
	};
}
function ScrollLimit(contentSize, scrollSnaps, loop) {
	const max = scrollSnaps[0];
	return { limit: Limit(loop ? max - contentSize : arrayLast(scrollSnaps), max) };
}
function ScrollLooper(contentSize, limit, location, vectors) {
	const jointSafety = .1;
	const { reachedMin, reachedMax } = Limit(limit.min + jointSafety, limit.max + jointSafety);
	function shouldLoop(direction) {
		if (direction === 1) return reachedMax(location.get());
		if (direction === -1) return reachedMin(location.get());
		return false;
	}
	function loop(direction) {
		if (!shouldLoop(direction)) return;
		const loopDistance = contentSize * (direction * -1);
		vectors.forEach((v) => v.add(loopDistance));
	}
	return { loop };
}
function ScrollProgress(limit) {
	const { max, length } = limit;
	function get(n) {
		const currentLocation = n - max;
		return length ? currentLocation / -length : 0;
	}
	return { get };
}
function ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll) {
	const { startEdge, endEdge } = axis;
	const { groupSlides } = slidesToScroll;
	const alignments = measureSizes().map(alignment.measure);
	const snaps = measureUnaligned();
	const snapsAligned = measureAligned();
	function measureSizes() {
		return groupSlides(slideRects).map((rects) => arrayLast(rects)[endEdge] - rects[0][startEdge]).map(mathAbs);
	}
	function measureUnaligned() {
		return slideRects.map((rect) => containerRect[startEdge] - rect[startEdge]).map((snap) => -mathAbs(snap));
	}
	function measureAligned() {
		return groupSlides(snaps).map((g) => g[0]).map((snap, index) => snap + alignments[index]);
	}
	return {
		snaps,
		snapsAligned
	};
}
function SlideRegistry(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes) {
	const { groupSlides } = slidesToScroll;
	const { min, max } = scrollContainLimit;
	const slideRegistry = createSlideRegistry();
	function createSlideRegistry() {
		const groupedSlideIndexes = groupSlides(slideIndexes);
		const doNotContain = !containSnaps || containScroll === "keepSnaps";
		if (scrollSnaps.length === 1) return [slideIndexes];
		if (doNotContain) return groupedSlideIndexes;
		return groupedSlideIndexes.slice(min, max).map((group, index, groups) => {
			const isFirst = !index;
			const isLast = arrayIsLastIndex(groups, index);
			if (isFirst) return arrayFromNumber(arrayLast(groups[0]) + 1);
			if (isLast) return arrayFromNumber(arrayLastIndex(slideIndexes) - arrayLast(groups)[0] + 1, arrayLast(groups)[0]);
			return group;
		});
	}
	return { slideRegistry };
}
function ScrollTarget(loop, scrollSnaps, contentSize, limit, targetVector) {
	const { reachedAny, removeOffset, constrain } = limit;
	function minDistance(distances) {
		return distances.concat().sort((a, b) => mathAbs(a) - mathAbs(b))[0];
	}
	function findTargetSnap(target) {
		const distance = loop ? removeOffset(target) : constrain(target);
		const { index } = scrollSnaps.map((snap, index) => ({
			diff: shortcut(snap - distance, 0),
			index
		})).sort((d1, d2) => mathAbs(d1.diff) - mathAbs(d2.diff))[0];
		return {
			index,
			distance
		};
	}
	function shortcut(target, direction) {
		const targets = [
			target,
			target + contentSize,
			target - contentSize
		];
		if (!loop) return target;
		if (!direction) return minDistance(targets);
		const matchingTargets = targets.filter((t) => mathSign(t) === direction);
		if (matchingTargets.length) return minDistance(matchingTargets);
		return arrayLast(targets) - contentSize;
	}
	function byIndex(index, direction) {
		return {
			index,
			distance: shortcut(scrollSnaps[index] - targetVector.get(), direction)
		};
	}
	function byDistance(distance, snap) {
		const target = targetVector.get() + distance;
		const { index, distance: targetSnapDistance } = findTargetSnap(target);
		const reachedBound = !loop && reachedAny(target);
		if (!snap || reachedBound) return {
			index,
			distance
		};
		return {
			index,
			distance: distance + shortcut(scrollSnaps[index] - targetSnapDistance, 0)
		};
	}
	return {
		byDistance,
		byIndex,
		shortcut
	};
}
function ScrollTo(animation, indexCurrent, indexPrevious, scrollBody, scrollTarget, targetVector, eventHandler) {
	function scrollTo(target) {
		const distanceDiff = target.distance;
		const indexDiff = target.index !== indexCurrent.get();
		targetVector.add(distanceDiff);
		if (distanceDiff) {
			if (scrollBody.duration()) animation.start();
			else {
				animation.update();
				animation.render(1);
				animation.update();
			}
		}
		if (indexDiff) {
			indexPrevious.set(indexCurrent.get());
			indexCurrent.set(target.index);
			eventHandler.emit("select");
		}
	}
	function distance(n, snap) {
		scrollTo(scrollTarget.byDistance(n, snap));
	}
	function index(n, direction) {
		const targetIndex = indexCurrent.clone().set(n);
		scrollTo(scrollTarget.byIndex(targetIndex.get(), direction));
	}
	return {
		distance,
		index
	};
}
function SlideFocus(root, slides, slideRegistry, scrollTo, scrollBody, eventStore, eventHandler, watchFocus) {
	const focusListenerOptions = {
		passive: true,
		capture: true
	};
	let lastTabPressTime = 0;
	function init(emblaApi) {
		if (!watchFocus) return;
		function defaultCallback(index) {
			if ((/* @__PURE__ */ new Date()).getTime() - lastTabPressTime > 10) return;
			eventHandler.emit("slideFocusStart");
			root.scrollLeft = 0;
			const group = slideRegistry.findIndex((group) => group.includes(index));
			if (!isNumber(group)) return;
			scrollBody.useDuration(0);
			scrollTo.index(group, 0);
			eventHandler.emit("slideFocus");
		}
		eventStore.add(document, "keydown", registerTabPress, false);
		slides.forEach((slide, slideIndex) => {
			eventStore.add(slide, "focus", (evt) => {
				if (isBoolean(watchFocus) || watchFocus(emblaApi, evt)) defaultCallback(slideIndex);
			}, focusListenerOptions);
		});
	}
	function registerTabPress(event) {
		if (event.code === "Tab") lastTabPressTime = (/* @__PURE__ */ new Date()).getTime();
	}
	return { init };
}
function Vector1D(initialValue) {
	let value = initialValue;
	function get() {
		return value;
	}
	function set(n) {
		value = normalizeInput(n);
	}
	function add(n) {
		value += normalizeInput(n);
	}
	function subtract(n) {
		value -= normalizeInput(n);
	}
	function normalizeInput(n) {
		return isNumber(n) ? n : n.get();
	}
	return {
		get,
		set,
		add,
		subtract
	};
}
function Translate(axis, container) {
	const translate = axis.scroll === "x" ? x : y;
	const containerStyle = container.style;
	let previousTarget = null;
	let disabled = false;
	function x(n) {
		return `translate3d(${n}px,0px,0px)`;
	}
	function y(n) {
		return `translate3d(0px,${n}px,0px)`;
	}
	function to(target) {
		if (disabled) return;
		const newTarget = roundToTwoDecimals(axis.direction(target));
		if (newTarget === previousTarget) return;
		containerStyle.transform = translate(newTarget);
		previousTarget = newTarget;
	}
	function toggleActive(active) {
		disabled = !active;
	}
	function clear() {
		if (disabled) return;
		containerStyle.transform = "";
		if (!container.getAttribute("style")) container.removeAttribute("style");
	}
	return {
		clear,
		to,
		toggleActive
	};
}
function SlideLooper(axis, viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, location, slides) {
	const roundingSafety = .5;
	const ascItems = arrayKeys(slideSizesWithGaps);
	const descItems = arrayKeys(slideSizesWithGaps).reverse();
	const loopPoints = startPoints().concat(endPoints());
	function removeSlideSizes(indexes, from) {
		return indexes.reduce((a, i) => {
			return a - slideSizesWithGaps[i];
		}, from);
	}
	function slidesInGap(indexes, gap) {
		return indexes.reduce((a, i) => {
			return removeSlideSizes(a, gap) > 0 ? a.concat([i]) : a;
		}, []);
	}
	function findSlideBounds(offset) {
		return snaps.map((snap, index) => ({
			start: snap - slideSizes[index] + roundingSafety + offset,
			end: snap + viewSize - roundingSafety + offset
		}));
	}
	function findLoopPoints(indexes, offset, isEndEdge) {
		const slideBounds = findSlideBounds(offset);
		return indexes.map((index) => {
			const initial = isEndEdge ? 0 : -contentSize;
			const altered = isEndEdge ? contentSize : 0;
			const boundEdge = isEndEdge ? "end" : "start";
			const loopPoint = slideBounds[index][boundEdge];
			return {
				index,
				loopPoint,
				slideLocation: Vector1D(-1),
				translate: Translate(axis, slides[index]),
				target: () => location.get() > loopPoint ? initial : altered
			};
		});
	}
	function startPoints() {
		const gap = scrollSnaps[0];
		return findLoopPoints(slidesInGap(descItems, gap), contentSize, false);
	}
	function endPoints() {
		const gap = viewSize - scrollSnaps[0] - 1;
		return findLoopPoints(slidesInGap(ascItems, gap), -contentSize, true);
	}
	function canLoop() {
		return loopPoints.every(({ index }) => {
			return removeSlideSizes(ascItems.filter((i) => i !== index), viewSize) <= .1;
		});
	}
	function loop() {
		loopPoints.forEach((loopPoint) => {
			const { target, translate, slideLocation } = loopPoint;
			const shiftLocation = target();
			if (shiftLocation === slideLocation.get()) return;
			translate.to(shiftLocation);
			slideLocation.set(shiftLocation);
		});
	}
	function clear() {
		loopPoints.forEach((loopPoint) => loopPoint.translate.clear());
	}
	return {
		canLoop,
		clear,
		loop,
		loopPoints
	};
}
function SlidesHandler(container, eventHandler, watchSlides) {
	let mutationObserver;
	let destroyed = false;
	function init(emblaApi) {
		if (!watchSlides) return;
		function defaultCallback(mutations) {
			for (const mutation of mutations) if (mutation.type === "childList") {
				emblaApi.reInit();
				eventHandler.emit("slidesChanged");
				break;
			}
		}
		mutationObserver = new MutationObserver((mutations) => {
			if (destroyed) return;
			if (isBoolean(watchSlides) || watchSlides(emblaApi, mutations)) defaultCallback(mutations);
		});
		mutationObserver.observe(container, { childList: true });
	}
	function destroy() {
		if (mutationObserver) mutationObserver.disconnect();
		destroyed = true;
	}
	return {
		init,
		destroy
	};
}
function SlidesInView(container, slides, eventHandler, threshold) {
	const intersectionEntryMap = {};
	let inViewCache = null;
	let notInViewCache = null;
	let intersectionObserver;
	let destroyed = false;
	function init() {
		intersectionObserver = new IntersectionObserver((entries) => {
			if (destroyed) return;
			entries.forEach((entry) => {
				const index = slides.indexOf(entry.target);
				intersectionEntryMap[index] = entry;
			});
			inViewCache = null;
			notInViewCache = null;
			eventHandler.emit("slidesInView");
		}, {
			root: container.parentElement,
			threshold
		});
		slides.forEach((slide) => intersectionObserver.observe(slide));
	}
	function destroy() {
		if (intersectionObserver) intersectionObserver.disconnect();
		destroyed = true;
	}
	function createInViewList(inView) {
		return objectKeys(intersectionEntryMap).reduce((list, slideIndex) => {
			const index = parseInt(slideIndex);
			const { isIntersecting } = intersectionEntryMap[index];
			if (inView && isIntersecting || !inView && !isIntersecting) list.push(index);
			return list;
		}, []);
	}
	function get(inView = true) {
		if (inView && inViewCache) return inViewCache;
		if (!inView && notInViewCache) return notInViewCache;
		const slideIndexes = createInViewList(inView);
		if (inView) inViewCache = slideIndexes;
		if (!inView) notInViewCache = slideIndexes;
		return slideIndexes;
	}
	return {
		init,
		destroy,
		get
	};
}
function SlideSizes(axis, containerRect, slideRects, slides, readEdgeGap, ownerWindow) {
	const { measureSize, startEdge, endEdge } = axis;
	const withEdgeGap = slideRects[0] && readEdgeGap;
	const startGap = measureStartGap();
	const endGap = measureEndGap();
	const slideSizes = slideRects.map(measureSize);
	const slideSizesWithGaps = measureWithGaps();
	function measureStartGap() {
		if (!withEdgeGap) return 0;
		const slideRect = slideRects[0];
		return mathAbs(containerRect[startEdge] - slideRect[startEdge]);
	}
	function measureEndGap() {
		if (!withEdgeGap) return 0;
		const style = ownerWindow.getComputedStyle(arrayLast(slides));
		return parseFloat(style.getPropertyValue(`margin-${endEdge}`));
	}
	function measureWithGaps() {
		return slideRects.map((rect, index, rects) => {
			const isFirst = !index;
			const isLast = arrayIsLastIndex(rects, index);
			if (isFirst) return slideSizes[index] + startGap;
			if (isLast) return slideSizes[index] + endGap;
			return rects[index + 1][startEdge] - rect[startEdge];
		}).map(mathAbs);
	}
	return {
		slideSizes,
		slideSizesWithGaps,
		startGap,
		endGap
	};
}
function SlidesToScroll(axis, viewSize, slidesToScroll, loop, containerRect, slideRects, startGap, endGap, pixelTolerance) {
	const { startEdge, endEdge, direction } = axis;
	const groupByNumber = isNumber(slidesToScroll);
	function byNumber(array, groupSize) {
		return arrayKeys(array).filter((i) => i % groupSize === 0).map((i) => array.slice(i, i + groupSize));
	}
	function bySize(array) {
		if (!array.length) return [];
		return arrayKeys(array).reduce((groups, rectB, index) => {
			const rectA = arrayLast(groups) || 0;
			const isFirst = rectA === 0;
			const isLast = rectB === arrayLastIndex(array);
			const edgeA = containerRect[startEdge] - slideRects[rectA][startEdge];
			const edgeB = containerRect[startEdge] - slideRects[rectB][endEdge];
			const gapA = !loop && isFirst ? direction(startGap) : 0;
			const chunkSize = mathAbs(edgeB - (!loop && isLast ? direction(endGap) : 0) - (edgeA + gapA));
			if (index && chunkSize > viewSize + pixelTolerance) groups.push(rectB);
			if (isLast) groups.push(array.length);
			return groups;
		}, []).map((currentSize, index, groups) => {
			const previousSize = Math.max(groups[index - 1] || 0);
			return array.slice(previousSize, currentSize);
		});
	}
	function groupSlides(array) {
		return groupByNumber ? byNumber(array, slidesToScroll) : bySize(array);
	}
	return { groupSlides };
}
function Engine(root, container, slides, ownerDocument, ownerWindow, options, eventHandler) {
	const { align, axis: scrollAxis, direction, startIndex, loop, duration, dragFree, dragThreshold, inViewThreshold, slidesToScroll: groupSlides, skipSnaps, containScroll, watchResize, watchSlides, watchDrag, watchFocus } = options;
	const pixelTolerance = 2;
	const nodeRects = NodeRects();
	const containerRect = nodeRects.measure(container);
	const slideRects = slides.map(nodeRects.measure);
	const axis = Axis(scrollAxis, direction);
	const viewSize = axis.measureSize(containerRect);
	const percentOfView = PercentOfView(viewSize);
	const alignment = Alignment(align, viewSize);
	const containSnaps = !loop && !!containScroll;
	const { slideSizes, slideSizesWithGaps, startGap, endGap } = SlideSizes(axis, containerRect, slideRects, slides, loop || !!containScroll, ownerWindow);
	const slidesToScroll = SlidesToScroll(axis, viewSize, groupSlides, loop, containerRect, slideRects, startGap, endGap, pixelTolerance);
	const { snaps, snapsAligned } = ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll);
	const contentSize = -arrayLast(snaps) + arrayLast(slideSizesWithGaps);
	const { snapsContained, scrollContainLimit } = ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance);
	const scrollSnaps = containSnaps ? snapsContained : snapsAligned;
	const { limit } = ScrollLimit(contentSize, scrollSnaps, loop);
	const index = Counter(arrayLastIndex(scrollSnaps), startIndex, loop);
	const indexPrevious = index.clone();
	const slideIndexes = arrayKeys(slides);
	const update = ({ dragHandler, scrollBody, scrollBounds, options: { loop } }) => {
		if (!loop) scrollBounds.constrain(dragHandler.pointerDown());
		scrollBody.seek();
	};
	const render = ({ scrollBody, translate, location, offsetLocation, previousLocation, scrollLooper, slideLooper, dragHandler, animation, eventHandler, scrollBounds, options: { loop } }, alpha) => {
		const shouldSettle = scrollBody.settled();
		const withinBounds = !scrollBounds.shouldConstrain();
		const hasSettled = loop ? shouldSettle : shouldSettle && withinBounds;
		const hasSettledAndIdle = hasSettled && !dragHandler.pointerDown();
		if (hasSettledAndIdle) animation.stop();
		const interpolatedLocation = location.get() * alpha + previousLocation.get() * (1 - alpha);
		offsetLocation.set(interpolatedLocation);
		if (loop) {
			scrollLooper.loop(scrollBody.direction());
			slideLooper.loop();
		}
		translate.to(offsetLocation.get());
		if (hasSettledAndIdle) eventHandler.emit("settle");
		if (!hasSettled) eventHandler.emit("scroll");
	};
	const animation = Animations(ownerDocument, ownerWindow, () => update(engine), (alpha) => render(engine, alpha));
	const friction = .68;
	const startLocation = scrollSnaps[index.get()];
	const location = Vector1D(startLocation);
	const previousLocation = Vector1D(startLocation);
	const offsetLocation = Vector1D(startLocation);
	const target = Vector1D(startLocation);
	const scrollBody = ScrollBody(location, offsetLocation, previousLocation, target, duration, friction);
	const scrollTarget = ScrollTarget(loop, scrollSnaps, contentSize, limit, target);
	const scrollTo = ScrollTo(animation, index, indexPrevious, scrollBody, scrollTarget, target, eventHandler);
	const scrollProgress = ScrollProgress(limit);
	const eventStore = EventStore();
	const slidesInView = SlidesInView(container, slides, eventHandler, inViewThreshold);
	const { slideRegistry } = SlideRegistry(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes);
	const slideFocus = SlideFocus(root, slides, slideRegistry, scrollTo, scrollBody, eventStore, eventHandler, watchFocus);
	const engine = {
		ownerDocument,
		ownerWindow,
		eventHandler,
		containerRect,
		slideRects,
		animation,
		axis,
		dragHandler: DragHandler(axis, root, ownerDocument, ownerWindow, target, DragTracker(axis, ownerWindow), location, animation, scrollTo, scrollBody, scrollTarget, index, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, friction, watchDrag),
		eventStore,
		percentOfView,
		index,
		indexPrevious,
		limit,
		location,
		offsetLocation,
		previousLocation,
		options,
		resizeHandler: ResizeHandler(container, eventHandler, ownerWindow, slides, axis, watchResize, nodeRects),
		scrollBody,
		scrollBounds: ScrollBounds(limit, offsetLocation, target, scrollBody, percentOfView),
		scrollLooper: ScrollLooper(contentSize, limit, offsetLocation, [
			location,
			offsetLocation,
			previousLocation,
			target
		]),
		scrollProgress,
		scrollSnapList: scrollSnaps.map(scrollProgress.get),
		scrollSnaps,
		scrollTarget,
		scrollTo,
		slideLooper: SlideLooper(axis, viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, offsetLocation, slides),
		slideFocus,
		slidesHandler: SlidesHandler(container, eventHandler, watchSlides),
		slidesInView,
		slideIndexes,
		slideRegistry,
		slidesToScroll,
		target,
		translate: Translate(axis, container)
	};
	return engine;
}
function EventHandler() {
	let listeners = {};
	let api;
	function init(emblaApi) {
		api = emblaApi;
	}
	function getListeners(evt) {
		return listeners[evt] || [];
	}
	function emit(evt) {
		getListeners(evt).forEach((e) => e(api, evt));
		return self;
	}
	function on(evt, cb) {
		listeners[evt] = getListeners(evt).concat([cb]);
		return self;
	}
	function off(evt, cb) {
		listeners[evt] = getListeners(evt).filter((e) => e !== cb);
		return self;
	}
	function clear() {
		listeners = {};
	}
	const self = {
		init,
		emit,
		off,
		on,
		clear
	};
	return self;
}
var defaultOptions = {
	align: "center",
	axis: "x",
	container: null,
	slides: null,
	containScroll: "trimSnaps",
	direction: "ltr",
	slidesToScroll: 1,
	inViewThreshold: 0,
	breakpoints: {},
	dragFree: false,
	dragThreshold: 10,
	loop: false,
	skipSnaps: false,
	duration: 25,
	startIndex: 0,
	active: true,
	watchDrag: true,
	watchResize: true,
	watchSlides: true,
	watchFocus: true
};
function OptionsHandler(ownerWindow) {
	function mergeOptions(optionsA, optionsB) {
		return objectsMergeDeep(optionsA, optionsB || {});
	}
	function optionsAtMedia(options) {
		const optionsAtMedia = options.breakpoints || {};
		return mergeOptions(options, objectKeys(optionsAtMedia).filter((media) => ownerWindow.matchMedia(media).matches).map((media) => optionsAtMedia[media]).reduce((a, mediaOption) => mergeOptions(a, mediaOption), {}));
	}
	function optionsMediaQueries(optionsList) {
		return optionsList.map((options) => objectKeys(options.breakpoints || {})).reduce((acc, mediaQueries) => acc.concat(mediaQueries), []).map(ownerWindow.matchMedia);
	}
	return {
		mergeOptions,
		optionsAtMedia,
		optionsMediaQueries
	};
}
function PluginsHandler(optionsHandler) {
	let activePlugins = [];
	function init(emblaApi, plugins) {
		activePlugins = plugins.filter(({ options }) => optionsHandler.optionsAtMedia(options).active !== false);
		activePlugins.forEach((plugin) => plugin.init(emblaApi, optionsHandler));
		return plugins.reduce((map, plugin) => Object.assign(map, { [plugin.name]: plugin }), {});
	}
	function destroy() {
		activePlugins = activePlugins.filter((plugin) => plugin.destroy());
	}
	return {
		init,
		destroy
	};
}
function EmblaCarousel(root, userOptions, userPlugins) {
	const ownerDocument = root.ownerDocument;
	const ownerWindow = ownerDocument.defaultView;
	const optionsHandler = OptionsHandler(ownerWindow);
	const pluginsHandler = PluginsHandler(optionsHandler);
	const mediaHandlers = EventStore();
	const eventHandler = EventHandler();
	const { mergeOptions, optionsAtMedia, optionsMediaQueries } = optionsHandler;
	const { on, off, emit } = eventHandler;
	const reInit = reActivate;
	let destroyed = false;
	let engine;
	let optionsBase = mergeOptions(defaultOptions, EmblaCarousel.globalOptions);
	let options = mergeOptions(optionsBase);
	let pluginList = [];
	let pluginApis;
	let container;
	let slides;
	function storeElements() {
		const { container: userContainer, slides: userSlides } = options;
		container = (isString(userContainer) ? root.querySelector(userContainer) : userContainer) || root.children[0];
		const customSlides = isString(userSlides) ? container.querySelectorAll(userSlides) : userSlides;
		slides = [].slice.call(customSlides || container.children);
	}
	function createEngine(options) {
		const engine = Engine(root, container, slides, ownerDocument, ownerWindow, options, eventHandler);
		if (options.loop && !engine.slideLooper.canLoop()) return createEngine(Object.assign({}, options, { loop: false }));
		return engine;
	}
	function activate(withOptions, withPlugins) {
		if (destroyed) return;
		optionsBase = mergeOptions(optionsBase, withOptions);
		options = optionsAtMedia(optionsBase);
		pluginList = withPlugins || pluginList;
		storeElements();
		engine = createEngine(options);
		optionsMediaQueries([optionsBase, ...pluginList.map(({ options }) => options)]).forEach((query) => mediaHandlers.add(query, "change", reActivate));
		if (!options.active) return;
		engine.translate.to(engine.location.get());
		engine.animation.init();
		engine.slidesInView.init();
		engine.slideFocus.init(self);
		engine.eventHandler.init(self);
		engine.resizeHandler.init(self);
		engine.slidesHandler.init(self);
		if (engine.options.loop) engine.slideLooper.loop();
		if (container.offsetParent && slides.length) engine.dragHandler.init(self);
		pluginApis = pluginsHandler.init(self, pluginList);
	}
	function reActivate(withOptions, withPlugins) {
		const startIndex = selectedScrollSnap();
		deActivate();
		activate(mergeOptions({ startIndex }, withOptions), withPlugins);
		eventHandler.emit("reInit");
	}
	function deActivate() {
		engine.dragHandler.destroy();
		engine.eventStore.clear();
		engine.translate.clear();
		engine.slideLooper.clear();
		engine.resizeHandler.destroy();
		engine.slidesHandler.destroy();
		engine.slidesInView.destroy();
		engine.animation.destroy();
		pluginsHandler.destroy();
		mediaHandlers.clear();
	}
	function destroy() {
		if (destroyed) return;
		destroyed = true;
		mediaHandlers.clear();
		deActivate();
		eventHandler.emit("destroy");
		eventHandler.clear();
	}
	function scrollTo(index, jump, direction) {
		if (!options.active || destroyed) return;
		engine.scrollBody.useBaseFriction().useDuration(jump === true ? 0 : options.duration);
		engine.scrollTo.index(index, direction || 0);
	}
	function scrollNext(jump) {
		scrollTo(engine.index.add(1).get(), jump, -1);
	}
	function scrollPrev(jump) {
		scrollTo(engine.index.add(-1).get(), jump, 1);
	}
	function canScrollNext() {
		return engine.index.add(1).get() !== selectedScrollSnap();
	}
	function canScrollPrev() {
		return engine.index.add(-1).get() !== selectedScrollSnap();
	}
	function scrollSnapList() {
		return engine.scrollSnapList;
	}
	function scrollProgress() {
		return engine.scrollProgress.get(engine.offsetLocation.get());
	}
	function selectedScrollSnap() {
		return engine.index.get();
	}
	function previousScrollSnap() {
		return engine.indexPrevious.get();
	}
	function slidesInView() {
		return engine.slidesInView.get();
	}
	function slidesNotInView() {
		return engine.slidesInView.get(false);
	}
	function plugins() {
		return pluginApis;
	}
	function internalEngine() {
		return engine;
	}
	function rootNode() {
		return root;
	}
	function containerNode() {
		return container;
	}
	function slideNodes() {
		return slides;
	}
	const self = {
		canScrollNext,
		canScrollPrev,
		containerNode,
		internalEngine,
		destroy,
		off,
		on,
		emit,
		plugins,
		previousScrollSnap,
		reInit,
		rootNode,
		scrollNext,
		scrollPrev,
		scrollProgress,
		scrollSnapList,
		scrollTo,
		selectedScrollSnap,
		slideNodes,
		slidesInView,
		slidesNotInView
	};
	activate(userOptions, userPlugins);
	setTimeout(() => eventHandler.emit("init"), 0);
	return self;
}
EmblaCarousel.globalOptions = void 0;
// node_modules/.pnpm/embla-carousel-react@8.6.0_react@19.3.1/node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js
function useEmblaCarousel(options = {}, plugins = []) {
	const storedOptions = (0, import_react.useRef)(options);
	const storedPlugins = (0, import_react.useRef)(plugins);
	const [emblaApi, setEmblaApi] = (0, import_react.useState)();
	const [viewport, setViewport] = (0, import_react.useState)();
	const reInit = (0, import_react.useCallback)(() => {
		if (emblaApi) emblaApi.reInit(storedOptions.current, storedPlugins.current);
	}, [emblaApi]);
	(0, import_react.useEffect)(() => {
		if (areOptionsEqual(storedOptions.current, options)) return;
		storedOptions.current = options;
		reInit();
	}, [options, reInit]);
	(0, import_react.useEffect)(() => {
		if (arePluginsEqual(storedPlugins.current, plugins)) return;
		storedPlugins.current = plugins;
		reInit();
	}, [plugins, reInit]);
	(0, import_react.useEffect)(() => {
		if (canUseDOM() && viewport) {
			EmblaCarousel.globalOptions = useEmblaCarousel.globalOptions;
			const newEmblaApi = EmblaCarousel(viewport, storedOptions.current, storedPlugins.current);
			setEmblaApi(newEmblaApi);
			return () => newEmblaApi.destroy();
		} else setEmblaApi(void 0);
	}, [viewport, setEmblaApi]);
	return [setViewport, emblaApi];
}
useEmblaCarousel.globalOptions = void 0;
// src/components/ui/carousel.tsx
var CarouselContext = import_react.createContext(null);
function useCarousel() {
	const context = import_react.useContext(CarouselContext);
	if (!context) throw new Error("useCarousel must be used within a <Carousel />");
	return context;
}
function Carousel({ orientation = "horizontal", opts, plugins, className, children, ...props }) {
	const [carouselRef, api] = useEmblaCarousel({
		...opts,
		axis: orientation === "horizontal" ? "x" : "y"
	}, plugins);
	const [canScrollPrev, setCanScrollPrev] = import_react.useState(false);
	const [canScrollNext, setCanScrollNext] = import_react.useState(false);
	const onSelect = import_react.useCallback((api) => {
		if (!api) return;
		setCanScrollPrev(api.canScrollPrev());
		setCanScrollNext(api.canScrollNext());
	}, []);
	const scrollPrev = import_react.useCallback(() => {
		api?.scrollPrev();
	}, [api]);
	const scrollNext = import_react.useCallback(() => {
		api?.scrollNext();
	}, [api]);
	const handleKeyDown = import_react.useCallback((event) => {
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			scrollPrev();
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			scrollNext();
		}
	}, [scrollPrev, scrollNext]);
	import_react.useEffect(() => {
		if (!api) return;
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);
		return () => {
			api.off("select", onSelect);
			api.off("reInit", onSelect);
		};
	}, [api, onSelect]);
	const carousel = import_react.useMemo(() => ({
		carouselRef,
		api,
		opts,
		orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
		scrollPrev,
		scrollNext,
		canScrollPrev,
		canScrollNext
	}), [
		carouselRef,
		api,
		opts,
		orientation,
		scrollPrev,
		scrollNext,
		canScrollPrev,
		canScrollNext
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselContext.Provider, {
		value: carousel,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			onKeyDownCapture: handleKeyDown,
			className: cn("relative", className),
			role: "region",
			"aria-roledescription": "carousel",
			"data-slot": "carousel",
			...props,
			children
		})
	});
}
function CarouselContent({ className, ...props }) {
	const { carouselRef, orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: carouselRef,
		className: "overflow-hidden",
		"data-slot": "carousel-content",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
			...props
		})
	});
}
function CarouselItem({ className, ...props }) {
	const { orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"aria-roledescription": "slide",
		"data-slot": "carousel-item",
		className: cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
		...props
	});
}
// src/components/section/work-carousel/index.tsx
function WorkCarouselControls({ count }) {
	const { api, canScrollPrev, canScrollNext } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5 flex items-center justify-end gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mr-2 text-xs tabular-nums text-muted-foreground",
				children: [String(count).padStart(2, "0"), " projects"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "icon",
				"aria-label": "Previous work",
				title: "Previous work",
				onClick: () => api?.scrollPrev(),
				disabled: !canScrollPrev,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "icon",
				"aria-label": "Next work",
				title: "Next work",
				onClick: () => api?.scrollNext(),
				disabled: !canScrollNext,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
			})
		]
	});
}
function WorkCarousel({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "work",
		"aria-label": sections.work.title,
		className: "pb-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Carousel, {
			opts: {
				align: "start",
				dragFree: true
			},
			className: "w-full",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselContent, {
				className: "-ml-4 py-2 sm:-ml-6",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarouselItem, {
					className: "basis-auto pl-4 sm:pl-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/work/$slug",
						params: { slug: item.slug },
						"aria-label": `Open ${item.title}`,
						draggable: false,
						className: "group relative flex h-[26rem] w-[18rem] flex-col justify-between overflow-hidden rounded-2xl border border-border text-left shadow-sm transition-transform duration-300 select-none hover:-translate-y-1 sm:h-[30rem] sm:w-[21rem]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: "",
								draggable: false,
								className: "absolute inset-0 h-full w-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-black/25" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 p-6 text-white [text-shadow:0_1px_16px_rgba(0,0,0,0.55)] sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold tracking-[0.14em] uppercase opacity-85",
										children: item.company
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 max-w-[15rem] text-2xl font-medium leading-tight tracking-tight sm:text-[1.75rem]",
										children: item.title
									}),
									item.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 line-clamp-3 max-w-[16rem] text-sm leading-relaxed text-white/85 sm:max-w-[18rem]",
										children: item.description
									}) : null,
									item.tags.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-4 flex flex-wrap gap-1.5",
										children: item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "rounded-full border border-white/30 px-2.5 py-0.5 text-xs text-white/85",
											children: tag
										}, tag))
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative z-10 flex items-end justify-end p-6 sm:p-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-colors group-hover:bg-primary/90",
									children: ["Read case study", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
								})
							})
						]
					})
				}, item.slug))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkCarouselControls, { count: items.length })]
		})
	});
}
// src/routes/index.tsx?tsr-split=component
function HomePage() {
	const { articles, contributions, socialCounts, workItems } = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "page-width pt-10 sm:pt-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							"aria-label": "Introduction",
							className: "pb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: profile.avatar,
										alt: profile.name,
										width: 32,
										height: 32,
										className: "size-8 shrink-0 rounded-xl object-cover ring-1 ring-border sm:size-12"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "font-heading text-lg tracking-normal text-foreground sm:text-xl",
											children: profile.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium text-muted-foreground",
											children: [
												profile.role,
												" · ",
												profile.location
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-8 max-w-2xl space-y-7 leading-relaxed text-muted-foreground sm:mt-10",
									children: profile.intro.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-base",
										children: paragraph.map((part) => "href" in part ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Component, {
											as: "a",
											href: part.href,
											highlightColor: "var(--background)",
											className: "text-foreground",
											children: part.text
										}, part.text) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part.text }, part.text))
									}, paragraph.map((part) => part.text).join("")))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-col gap-4 text-sm text-muted-foreground sm:mt-10 sm:flex-row sm:items-start sm:justify-between sm:gap-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.currentLabel }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLink, {
											brand: currentCompany,
											size: "xs"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:max-w-[26rem] sm:justify-end",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.previousLabel }), previousCompanies.map((company) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLink, {
											brand: company,
											size: "xs"
										}, company.name))]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "mb-6 border-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileConnections, { counts: socialCounts }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12 sm:mt-20",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
									title: sections.work.title,
									badge: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full border border-border bg-paper-soft px-2.5 py-0.5 text-xs font-medium text-muted-foreground",
										children: "In progress"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkCarousel, { items: workItems }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-16 pb-10 sm:pt-24 sm:pb-12",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedRepos, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContributionGraph, { data: contributions })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "-mx-5 overflow-x-clip pt-16 pb-10 sm:-mx-8 sm:pt-24 sm:pb-12",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExperienceFan, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleList, { articles }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SuggestionBar, {})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { HomePage as component };

//# sourceMappingURL=routes-DYBtmMUi.js.map