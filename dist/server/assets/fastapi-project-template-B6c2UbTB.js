import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/fastapi-project-template.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "FastAPI Project Template",
	"description": "A production-ready FastAPI starter — structured, tested and deploy-ready for AI and data services.",
	"company": "Open Source",
	"image": "/work/fastapi-project-template.svg",
	"tags": [
		"FastAPI",
		"Python",
		"Coming soon"
	]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "**Status: in progress.**\n\nA FastAPI project template for starting backend and AI services without re-doing the same setup work every time: sane project structure, config management, testing, and deployment baked in.\n\n## What's planned [#whats-planned]\n\n- Layered project structure (routers, services, schemas, repositories)\n- Pydantic settings and environment-based config\n- Database integration with async sessions and migrations\n- Auth, logging, and error handling conventions\n- CI-ready test suite and Docker deployment setup\n\nThe full write-up — design decisions and usage guide — will be published here once the template is released.\n";
}
var structuredData = (props) => [
	{ content: "**Status: in progress.**" },
	{ content: "A FastAPI project template for starting backend and AI services without re-doing the same setup work every time: sane project structure, config management, testing, and deployment baked in." },
	{
		content: "What's planned",
		id: "whats-planned"
	},
	{ content: "Layered project structure (routers, services, schemas, repositories)" },
	{ content: "Pydantic settings and environment-based config" },
	{ content: "Database integration with async sessions and migrations" },
	{ content: "Auth, logging, and error handling conventions" },
	{ content: "CI-ready test suite and Docker deployment setup" },
	{ content: "The full write-up — design decisions and usage guide — will be published here once the template is released." }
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
		(0, import_jsx_runtime.jsx)(_components.p, { children: "A FastAPI project template for starting backend and AI services without re-doing the same setup work every time: sane project structure, config management, testing, and deployment baked in." }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.h2, {
			id: "whats-planned",
			children: "What's planned"
		}),
		"\n",
		(0, import_jsx_runtime.jsxs)(_components.ul, { children: [
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Layered project structure (routers, services, schemas, repositories)" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Pydantic settings and environment-based config" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Database integration with async sessions and migrations" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "Auth, logging, and error handling conventions" }),
			"\n",
			(0, import_jsx_runtime.jsx)(_components.li, { children: "CI-ready test suite and Docker deployment setup" }),
			"\n"
		] }),
		"\n",
		(0, import_jsx_runtime.jsx)(_components.p, { children: "The full write-up — design decisions and usage guide — will be published here once the template is released." })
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

//# sourceMappingURL=fastapi-project-template-B6c2UbTB.js.map