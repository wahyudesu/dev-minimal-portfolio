import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/website.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "Bisa Website",
	"description": "Company profile and business websites — fast, responsive and easy to maintain.",
	"company": "TechFusion",
	"image": "/work/website.svg",
	"tags": ["Website", "Coming soon"]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "**Status: in progress.**\n\nBisa Website is a website service for businesses and personal brands — company profiles, landing pages, and portfolios that load fast, look good on any screen, and stay easy to maintain.\n\n## What's planned [#whats-planned]\n\n- Company profile and landing page builds\n- Responsive, performance-first templates\n- Simple content editing so non-technical owners can update their own site\n- SEO basics baked in from the start\n\nThe full case study — requirements, stack choices, and results — will be published here once the first projects ship.\n";
}
var structuredData = (props) => [
	{ content: "**Status: in progress.**" },
	{ content: "Bisa Website is a website service for businesses and personal brands — company profiles, landing pages, and portfolios that load fast, look good on any screen, and stay easy to maintain." },
	{
		content: "What's planned",
		id: "whats-planned"
	},
	{ content: "Company profile and landing page builds" },
	{ content: "Responsive, performance-first templates" },
	{ content: "Simple content editing so non-technical owners can update their own site" },
	{ content: "SEO basics baked in from the start" },
	{ content: "The full case study — requirements, stack choices, and results — will be published here once the first projects ship." }
];
var toc = (props) => [{
	depth: 2,
	url: "#whats-planned",
	title: (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "What's planned" })
}];
function _createMdxContent(props) {
	const _components = {
		h2: "h2",
		li: "li",
		p: "p",
		strong: "strong",
		ul: "ul",
		...props.components
	};
	return (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		(0, import_jsx_runtime.jsx)(_components.p, { children: (0, import_jsx_runtime.jsx)(_components.strong, { children: "Status: in progress." }) }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "Bisa Website is a website service for businesses and personal brands — company profiles, landing pages, and portfolios that load fast, look good on any screen, and stay easy to maintain." }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.h2, {
			id: "whats-planned",
			children: "What's planned"
		}),
		"\n",
		(0, import_jsx_runtime.jsxs)(_components.ul, { children: [
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Company profile and landing page builds" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Responsive, performance-first templates" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Simple content editing so non-technical owners can update their own site" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "SEO basics baked in from the start" }),
			"\n"
		] }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "The full case study — requirements, stack choices, and results — will be published here once the first projects ship." })
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? (0, import_jsx_runtime.jsx)(MDXLayout, {
		...props,
		children: (0, import_jsx_runtime.jsx)(_createMdxContent, { ...props })
	}) : _createMdxContent(props);
}
export { _markdown, MDXContent as default, frontmatter, structuredData, toc };

//# sourceMappingURL=website-CTNJs3w6.js.map