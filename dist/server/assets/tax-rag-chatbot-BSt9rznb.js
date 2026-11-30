import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/tax-rag-chatbot.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "Tax RAG Chatbot",
	"description": "Retrieval-augmented chatbot for tax regulations — grounded answers with citations from tax rules.",
	"company": "Perfect10.ai",
	"image": "/work/tax-rag-chatbot.svg",
	"tags": [
		"RAG",
		"AI",
		"Coming soon"
	]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "**Status: in progress.**\n\nA retrieval-augmented chatbot for tax regulations. Point it at a question — withholding rules, deadlines, thresholds — and get an answer with the exact regulation passages it came from.\n\n## What's planned [#whats-planned]\n\n- Ingestion of tax regulations and amendments, versioned by effective date\n- Retrieval tuned for legal language and cross-references\n- Answers with direct citations to the relevant articles\n- Guardrails to refuse answering outside the ingested corpus\n\nThe full case study — corpus design, retrieval accuracy, and evaluation — will be published here once it ships.\n";
}
var structuredData = (props) => [
	{ content: "**Status: in progress.**" },
	{ content: "A retrieval-augmented chatbot for tax regulations. Point it at a question — withholding rules, deadlines, thresholds — and get an answer with the exact regulation passages it came from." },
	{
		content: "What's planned",
		id: "whats-planned"
	},
	{ content: "Ingestion of tax regulations and amendments, versioned by effective date" },
	{ content: "Retrieval tuned for legal language and cross-references" },
	{ content: "Answers with direct citations to the relevant articles" },
	{ content: "Guardrails to refuse answering outside the ingested corpus" },
	{ content: "The full case study — corpus design, retrieval accuracy, and evaluation — will be published here once it ships." }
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
		(0, import_jsx_runtime.jsx)(_components.p, { children: "A retrieval-augmented chatbot for tax regulations. Point it at a question — withholding rules, deadlines, thresholds — and get an answer with the exact regulation passages it came from." }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.h2, {
			id: "whats-planned",
			children: "What's planned"
		}),
		"\n",
		(0, import_jsx_runtime.jsxs)(_components.ul, { children: [
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Ingestion of tax regulations and amendments, versioned by effective date" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Retrieval tuned for legal language and cross-references" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Answers with direct citations to the relevant articles" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Guardrails to refuse answering outside the ingested corpus" }),
			"\n"
		] }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "The full case study — corpus design, retrieval accuracy, and evaluation — will be published here once it ships." })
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

//# sourceMappingURL=tax-rag-chatbot-BSt9rznb.js.map