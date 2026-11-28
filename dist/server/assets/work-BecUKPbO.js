import { t as Link } from "./link-CERJzZ9w.js";
import { t as ArrowRight } from "./arrow-right-CcaeCopi.js";
import { d as workItems, s as sections } from "./portfolio-BuTchBB0.js";
import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
// src/routes/work/index.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function WorkPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-width py-10 sm:py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl",
				children: sections.work.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground",
				children: sections.work.description
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-paper-soft px-3 py-1 text-xs font-medium text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative flex size-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex size-1.5 rounded-full bg-primary" })]
				}), "In progress"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8",
			children: workItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/work/$slug",
				params: { slug: item.slug },
				className: "group flex flex-col rounded-2xl border border-border bg-paper-soft p-6 transition-colors hover:border-foreground/25 sm:p-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold tracking-tight",
						children: item.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: item.blurb
					}),
					item.tags?.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-wrap gap-1.5",
						children: item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground",
							children: tag
						}, tag))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-foreground",
						children: ["Read case study", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-0.5" })]
					})
				]
			}, item.slug))
		})]
	});
}
export { WorkPage as component };

//# sourceMappingURL=work-BecUKPbO.js.map