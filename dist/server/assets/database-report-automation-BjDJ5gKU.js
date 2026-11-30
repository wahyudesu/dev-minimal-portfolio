import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/database-report-automation.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "Database Report Automation",
	"description": "Automated reporting pipelines that turn raw database queries into scheduled, shareable reports.",
	"company": "Insignia.ai",
	"image": "/work/database-report-automation.svg",
	"tags": [
		"Data Engineering",
		"Automation",
		"Coming soon"
	]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "**Status: in progress.**\n\nA reporting automation tool that replaces hand-built weekly reports: define queries once, schedule them, and get formatted reports delivered automatically.\n\n## What's planned [#whats-planned]\n\n- SQL query templates with parameters\n- Scheduled runs (daily, weekly, monthly)\n- Output to spreadsheet and PDF formats\n- Delivery via email or chat\n- Run history and failure alerts\n\nThe full case study — pipeline design and real-world results — will be published here once it ships.\n";
}
var structuredData = (props) => [
	{ content: "**Status: in progress.**" },
	{ content: "A reporting automation tool that replaces hand-built weekly reports: define queries once, schedule them, and get formatted reports delivered automatically." },
	{
		content: "What's planned",
		id: "whats-planned"
	},
	{ content: "SQL query templates with parameters" },
	{ content: "Scheduled runs (daily, weekly, monthly)" },
	{ content: "Output to spreadsheet and PDF formats" },
	{ content: "Delivery via email or chat" },
	{ content: "Run history and failure alerts" },
	{ content: "The full case study — pipeline design and real-world results — will be published here once it ships." }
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
		(0, import_jsx_runtime.jsx)(_components.p, { children: "A reporting automation tool that replaces hand-built weekly reports: define queries once, schedule them, and get formatted reports delivered automatically." }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.h2, {
			id: "whats-planned",
			children: "What's planned"
		}),
		"\n",
		(0, import_jsx_runtime.jsxs)(_components.ul, { children: [
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "SQL query templates with parameters" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Scheduled runs (daily, weekly, monthly)" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Output to spreadsheet and PDF formats" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Delivery via email or chat" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Run history and failure alerts" }),
			"\n"
		] }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "The full case study — pipeline design and real-world results — will be published here once it ships." })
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

//# sourceMappingURL=database-report-automation-BjDJ5gKU.js.map