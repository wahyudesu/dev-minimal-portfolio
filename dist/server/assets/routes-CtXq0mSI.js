import { n as lazyRouteComponent, r as createFileRoute, t as createSsrRpc } from "./createSsrRpc-CDy2rhwY.js";
import { t as createServerFn } from "./createServerFn-BRF51SdD.js";
// src/server/portfolio.ts
/** Single cached fetch for every remote source the home page renders. */
var loadHomeData = createServerFn({ method: "GET" }).handler(createSsrRpc("04bcb29f32489dcd4fd02377e19d35030aaf84e9b9749037ac96696dca5dda29"));
// src/routes/index.tsx
var $$splitComponentImporter = () => import("./routes-Dt6yp-DA.js");
var Route = createFileRoute("/")({
	loader: () => loadHomeData(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
export { Route as t };

//# sourceMappingURL=routes-CtXq0mSI.js.map