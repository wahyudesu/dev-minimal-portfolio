import { t as createServerRpc } from "./createServerRpc-CR-4d27k.js";
import { n as notFound } from "./not-found-BmcbrLcR.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
import { r as source } from "./source-Wu8zvb6M.js";
// src/routes/work/$slug.tsx?tss-serverfn-split
var serverLoader_createServerFn_handler = createServerRpc({
	id: "4d76274a4af1329753b6097e7ccc1ddffdbc04186b224d63eb24e74d84aa8f89",
	name: "serverLoader",
	filename: "src/routes/work/$slug.tsx"
}, (opts) => serverLoader.__executeServer(opts));
var serverLoader = createServerFn({ method: "GET" }).validator((slug) => slug).handler(serverLoader_createServerFn_handler, async ({ data: slug }) => {
	const page = source.getPage([slug]);
	if (!page) throw notFound();
	return {
		path: page.path,
		slug,
		title: page.data.title,
		description: page.data.description ?? "",
		company: page.data.company,
		image: page.data.image
	};
});
export { serverLoader_createServerFn_handler };

//# sourceMappingURL=_slug-Docr0XEu.js.map