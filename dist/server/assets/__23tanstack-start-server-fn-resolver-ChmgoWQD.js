import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { t as require_react } from "./react-D_cYyMSg.js";
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* React.use if available (React 19+), undefined otherwise.
* Use dynamic lookup to avoid Webpack compilation errors with React 18.
*/
var reactUse = import_react.use;
var useLayoutEffect = import_react.useEffect;
// \0%23tanstack-start-server-fn-resolver
var manifest = {
	"04bcb29f32489dcd4fd02377e19d35030aaf84e9b9749037ac96696dca5dda29": {
		functionName: "loadHomeData_createServerFn_handler",
		importer: () => import("./portfolio-Ds_pY0Co.js")
	},
	"4d76274a4af1329753b6097e7ccc1ddffdbc04186b224d63eb24e74d84aa8f89": {
		functionName: "serverLoader_createServerFn_handler",
		importer: () => import("./_slug-Docr0XEu.js")
	},
	"dc4a29257994364d2115ed3d880cd8859b04892dd6ae11920be362b800ad7e6b": {
		functionName: "loadWorkItems_createServerFn_handler",
		importer: () => import("./work-DEQDRr5w.js")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
export { reactUse as n, useLayoutEffect as r, getServerFnById as t };

//# sourceMappingURL=__23tanstack-start-server-fn-resolver-ChmgoWQD.js.map