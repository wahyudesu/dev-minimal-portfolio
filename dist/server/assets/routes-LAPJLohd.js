import { n as lazyRouteComponent, r as createFileRoute, t as createSsrRpc } from "./createSsrRpc-D9Af9F70.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
import { t as loadWorkItems } from "./work-DgsIEzeZ.js";
// src/server/portfolio.ts
/** Single cached fetch for every remote source the home page renders. */
var loadHomeData = createServerFn({ method: "GET" }).handler(createSsrRpc("04bcb29f32489dcd4fd02377e19d35030aaf84e9b9749037ac96696dca5dda29"));
// src/routes/index.tsx
var $$splitComponentImporter = () => import("./routes-DYBtmMUi.js");
var Route = createFileRoute("/")({
	loader: async () => {
		const [home, workItems] = await Promise.all([loadHomeData(), loadWorkItems()]);
		return {
			...home,
			workItems
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
export { Route as t };

//# sourceMappingURL=routes-LAPJLohd.js.map