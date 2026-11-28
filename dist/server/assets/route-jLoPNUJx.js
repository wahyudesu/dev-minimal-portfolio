import { n as Outlet } from "./Match-BcYq15Pj.js";
import { n as SiteHeader, t as SiteFooter } from "./site-chrome-CN4kO6Uv.js";
import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
// src/routes/work/route.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
function WorkLayout() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
export { WorkLayout as component };

//# sourceMappingURL=route-jLoPNUJx.js.map