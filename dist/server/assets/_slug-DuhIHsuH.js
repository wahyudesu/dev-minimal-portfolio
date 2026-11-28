import { n as lazyRouteComponent, r as createFileRoute, t as createSsrRpc } from "./createSsrRpc-CDy2rhwY.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
import { t as docs } from "./source-COEnioXF.js";
// src/routes/work/$slug.tsx
var $$splitComponentImporter = () => import("./_slug-DlDWtXZk.js");
var Route = createFileRoute("/work/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	loader: async ({ params }) => {
		const data = await serverLoader({ data: params.slug });
		await docs.getPage(data.path)?.preload();
		return data;
	},
	head: ({ loaderData }) => loaderData ? { meta: [{ title: `${loaderData.title} — Wahyu Ikbal Maulana` }, {
		name: "description",
		content: loaderData.description
	}] } : { meta: [] }
});
var serverLoader = createServerFn({ method: "GET" }).validator((slug) => slug).handler(createSsrRpc("4d76274a4af1329753b6097e7ccc1ddffdbc04186b224d63eb24e74d84aa8f89"));
export { Route as t };

//# sourceMappingURL=_slug-DuhIHsuH.js.map