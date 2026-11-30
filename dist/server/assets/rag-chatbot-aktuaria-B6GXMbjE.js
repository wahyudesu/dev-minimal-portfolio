import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/rag-chatbot-aktuaria.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "RAG Chatbot Aktuaria",
	"description": "Retrieval-augmented chatbot for actuarial documents — grounded answers with sources.",
	"company": "Aktuaria",
	"image": "/work/rag-chatbot-aktuaria.svg",
	"tags": [
		"RAG",
		"AI",
		"Coming soon"
	]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "**Status: in progress.**\n\nA retrieval-augmented chatbot for actuarial material: regulations, standards of practice, and technical references. Ask a question in plain language and get an answer grounded in the source documents, with citations.\n\n## What's planned [#whats-planned]\n\n- Document ingestion and chunking for long actuarial texts\n- Vector search with domain-aware retrieval\n- Grounded answers with citations to the source passages\n- Evaluation set to measure answer accuracy\n\nThe full case study — retrieval quality, evaluation results, and lessons learned — will be published here once it ships.\n";
}
var structuredData = (props) => [
	{ content: "**Status: in progress.**" },
	{ content: "A retrieval-augmented chatbot for actuarial material: regulations, standards of practice, and technical references. Ask a question in plain language and get an answer grounded in the source documents, with citations." },
	{
		content: "What's planned",
		id: "whats-planned"
	},
	{ content: "Document ingestion and chunking for long actuarial texts" },
	{ content: "Vector search with domain-aware retrieval" },
	{ content: "Grounded answers with citations to the source passages" },
	{ content: "Evaluation set to measure answer accuracy" },
	{ content: "The full case study — retrieval quality, evaluation results, and lessons learned — will be published here once it ships." }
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
		(0, import_jsx_runtime.jsx)(_components.p, { children: "A retrieval-augmented chatbot for actuarial material: regulations, standards of practice, and technical references. Ask a question in plain language and get an answer grounded in the source documents, with citations." }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.h2, {
			id: "whats-planned",
			children: "What's planned"
		}),
		"\n",
		(0, import_jsx_runtime.jsxs)(_components.ul, { children: [
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Document ingestion and chunking for long actuarial texts" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Vector search with domain-aware retrieval" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Grounded answers with citations to the source passages" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Evaluation set to measure answer accuracy" }),
			"\n"
		] }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "The full case study — retrieval quality, evaluation results, and lessons learned — will be published here once it ships." })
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

//# sourceMappingURL=rag-chatbot-aktuaria-B6GXMbjE.js.map