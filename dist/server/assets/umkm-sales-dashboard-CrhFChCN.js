import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/umkm-sales-dashboard.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "UMKM Sales Dashboard",
	"description": "Daily sales overview for small businesses — no spreadsheet wrangling required.",
	"company": "AIWorkerX",
	"image": "/work/umkm-sales-dashboard.svg",
	"tags": [
		"Dashboard",
		"Analytics",
		"Coming soon"
	]
};
function _markdown(props) {
	if (!asMarkdown()) return null;
	return "";
}
var structuredData = (props) => [];
var toc = (props) => [];
function _createMdxContent(props) {
	return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, {});
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? (0, import_jsx_runtime.jsx)(MDXLayout, {
		...props,
		children: (0, import_jsx_runtime.jsx)(_createMdxContent, { ...props })
	}) : _createMdxContent(props);
}
export { _markdown, MDXContent as default, frontmatter, structuredData, toc };

//# sourceMappingURL=umkm-sales-dashboard-CrhFChCN.js.map