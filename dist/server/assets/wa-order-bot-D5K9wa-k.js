import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { t as asMarkdown } from "./server-B9kIvMjn.js";
// content/docs/wa-order-bot.mdx?macro_id=src%2Flib%2Fsource%2Ets%23docs
var import_jsx_runtime = require_jsx_runtime();
var frontmatter = {
	"title": "WhatsApp Order Bot",
	"description": "Takes orders and answers customer questions directly inside WhatsApp.",
	"company": "80& Company",
	"image": "/work/wa-order-bot.svg",
	"tags": [
		"Automation",
		"WhatsApp API",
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

//# sourceMappingURL=wa-order-bot-D5K9wa-k.js.map