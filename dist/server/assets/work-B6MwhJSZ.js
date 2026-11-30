import { n as lazyRouteComponent, r as createFileRoute } from "./createSsrRpc-D9Af9F70.js";
import { s as sections } from "./portfolio-Bv0C2Nt_.js";
import { t as loadWorkItems } from "./work-DgsIEzeZ.js";
// src/routes/work/index.tsx
var $$splitComponentImporter = () => import("./work-S9c7ebIi.js");
var Route = createFileRoute("/work/")({
	loader: () => loadWorkItems(),
	head: () => ({ meta: [{ title: sections.work.title }, {
		name: "description",
		content: sections.work.description
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
export { Route as t };

//# sourceMappingURL=work-B6MwhJSZ.js.map