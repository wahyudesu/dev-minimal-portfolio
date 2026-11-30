import { t as createServerRpc } from "./createServerRpc-CR-4d27k.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
import { n as docsRoute } from "./shared-53YxOvGP.js";
import { r as source } from "./source-Wu8zvb6M.js";
// src/server/work.ts?tss-serverfn-split
/** Slugs in the order defined by content/docs/meta.json. */
function pageOrder() {
	const slugs = [];
	const visit = (nodes) => {
		for (const node of nodes) if (node.type === "page") slugs.push(node.url.replace(`${docsRoute}/`, ""));
		else if (node.type === "folder") {
			if (node.index) slugs.push(node.index.url.replace(`${docsRoute}/`, ""));
			visit(node.children);
		}
	};
	visit(source.getPageTree().children);
	return slugs;
}
/** Work entries straight from the MDX collection, ordered by meta.json. */
var loadWorkItems_createServerFn_handler = createServerRpc({
	id: "dc4a29257994364d2115ed3d880cd8859b04892dd6ae11920be362b800ad7e6b",
	name: "loadWorkItems",
	filename: "src/server/work.ts"
}, (opts) => loadWorkItems.__executeServer(opts));
var loadWorkItems = createServerFn({ method: "GET" }).handler(loadWorkItems_createServerFn_handler, () => {
	const pages = new Map(source.getPages().flatMap((page) => {
		const slug = page.slugs[0];
		return slug ? [[slug, page]] : [];
	}));
	const seen = /* @__PURE__ */ new Set();
	const items = [];
	const push = (slug) => {
		const page = pages.get(slug);
		if (!page || seen.has(slug)) return;
		seen.add(slug);
		items.push({
			slug,
			title: page.data.title,
			description: page.data.description ?? "",
			company: page.data.company,
			image: page.data.image,
			tags: page.data.tags
		});
	};
	for (const slug of pageOrder()) push(slug);
	for (const slug of pages.keys()) push(slug);
	return items;
});
export { loadWorkItems_createServerFn_handler };

//# sourceMappingURL=work-DEQDRr5w.js.map