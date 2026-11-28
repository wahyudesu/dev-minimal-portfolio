import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { f as createNonReactiveMutableStore, i as useRouter, l as RouterCore, p as createNonReactiveReadonlyStore, s as _getAssetMatches } from "./matchContext-U3b7rwDo.js";
import { a as useParams, i as createRootRoute, n as lazyRouteComponent, r as createFileRoute } from "./createSsrRpc-CDy2rhwY.js";
import { i as useHydrated, n as Outlet } from "./Match-BcYq15Pj.js";
import { t as require_react } from "./react-D_cYyMSg.js";
import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { a as getScriptPreloadAttrs, c as resolveManifestCssLink, i as getAssetCrossOrigin, t as appendUniqueUserTags } from "./manifest-C_pJKPH_.js";
import { s as escapeHtml } from "./utils-DCkxuH8w.js";
import "./useSelector-COT0VNMs.js";
import { n as createNullDialogStore, r as I18nProvider } from "./DialogStore-CDdIInhh.js";
import { C as z$3, S as J$1, _ as string, a as streamText, b as safeParseAsync, c as any, d as discriminatedUnion, f as lazy$1, g as record, h as object, l as array, m as number, n as PortfolioShell, o as _enum, p as literal, s as _null, u as boolean, v as union, x as toJSONSchema, y as unknown } from "./side-panels-B2Fxg6NE.js";
import { t as require_react_dom } from "./react-dom-CU3b3qZj.js";
import { n as DirectionContext } from "./button-BMx9tk6l.js";
import { i as FrameworkProvider } from "./dist-CuAlpIaY.js";
import { t as Link } from "./link-CERJzZ9w.js";
import { t as Route$11 } from "./routes-CtXq0mSI.js";
import { n as docsLlms, r as source } from "./source-COEnioXF.js";
import { a as profile, d as workItems, n as currentCompany, s as sections } from "./portfolio-BuTchBB0.js";
import { n as defaultReadOptions, t as createEndpoint } from "./endpoint-H7rb4eeq-CGM9DBE_.js";
import { _ as isVectorType, a as create, b as isAsyncFunction, c as getStoredDocument, d as addSearchablePropertyToIndex, f as runMultipleHook, g as isGeoPointType, h as isArrayType, i as save, l as isExcludedFromStore, m as getInternalDocumentId, n as searchSimple, o as trackFreezeChange, p as runSingleHook, s as getStoreLayout, t as searchAdvanced, u as addSortablePropertyToSorter, v as createError, x as yieldToEventLoop, y as getNested } from "./advanced-8SKrWgR9-CAkKXgJ0.js";
import { a as basename, o as extname, t as appName } from "./shared-Dt-6vEKE.js";
import { t as Route$12 } from "./_slug-DuhIHsuH.js";
import { C as imperativeAction, ft as formatErrorMessage, j as createChangeEventDetails } from "./useOpenChangeComplete-jjSXL1-C.js";
import module from "./takumi_wasm_bg-CA2afgT4.wasm";
// node_modules/.pnpm/@tanstack+router-core@1.171.39/node_modules/@tanstack/router-core/dist/esm/ssr/bodyScripts.js
function getSsrBodyScriptParts(matches, manifest, nonce, routeScriptAttrs) {
	const assetMatches = _getAssetMatches(matches);
	const routeScripts = [];
	const manifestScripts = [];
	for (const match of assetMatches) for (const script of Array.isArray(match.scripts) ? match.scripts : []) {
		if (!script) continue;
		const { children, ...attrs } = script;
		routeScripts.push({
			tag: "script",
			attrs: {
				...attrs,
				...routeScriptAttrs,
				nonce
			},
			children
		});
	}
	if (manifest) for (const match of assetMatches) for (const asset of manifest.routes[match.routeId]?.scripts ?? []) manifestScripts.push({
		tag: "script",
		attrs: {
			...asset.attrs,
			nonce
		},
		children: asset.children
	});
	return [routeScripts, manifestScripts];
}
function composeSsrBodyScripts([routeScripts, manifestScripts], initialHydrationScripts) {
	if (!initialHydrationScripts) return [...routeScripts, ...manifestScripts];
	return [
		...initialHydrationScripts.before,
		...routeScripts,
		...manifestScripts,
		initialHydrationScripts.boundary
	];
}
// node_modules/.pnpm/@tanstack+store@0.11.3/node_modules/@tanstack/store/dist/alien.js
/* @__NO_SIDE_EFFECTS__ */
function createReactiveSystem({ update, notify, unwatched }) {
	return {
		link,
		unlink,
		propagate,
		checkDirty,
		shallowPropagate
	};
	function link(dep, sub, version) {
		const prevDep = sub.depsTail;
		if (prevDep !== void 0 && prevDep.dep === dep) return;
		const nextDep = prevDep !== void 0 ? prevDep.nextDep : sub.deps;
		if (nextDep !== void 0 && nextDep.dep === dep) {
			nextDep.version = version;
			sub.depsTail = nextDep;
			return;
		}
		const prevSub = dep.subsTail;
		if (prevSub !== void 0 && prevSub.version === version && prevSub.sub === sub) return;
		const newLink = sub.depsTail = dep.subsTail = {
			version,
			dep,
			sub,
			prevDep,
			nextDep,
			prevSub,
			nextSub: void 0
		};
		if (nextDep !== void 0) nextDep.prevDep = newLink;
		if (prevDep !== void 0) prevDep.nextDep = newLink;
		else sub.deps = newLink;
		if (prevSub !== void 0) prevSub.nextSub = newLink;
		else dep.subs = newLink;
	}
	function unlink(link, sub = link.sub) {
		const dep = link.dep;
		const prevDep = link.prevDep;
		const nextDep = link.nextDep;
		const nextSub = link.nextSub;
		const prevSub = link.prevSub;
		if (nextDep !== void 0) nextDep.prevDep = prevDep;
		else sub.depsTail = prevDep;
		if (prevDep !== void 0) prevDep.nextDep = nextDep;
		else sub.deps = nextDep;
		if (nextSub !== void 0) nextSub.prevSub = prevSub;
		else dep.subsTail = prevSub;
		if (prevSub !== void 0) prevSub.nextSub = nextSub;
		else if ((dep.subs = nextSub) === void 0) unwatched(dep);
		return nextDep;
	}
	function propagate(link) {
		let next = link.nextSub;
		let stack;
		top: do {
			const sub = link.sub;
			let flags = sub.flags;
			if (!(flags & 60)) sub.flags = flags | 32;
			else if (!(flags & 12)) flags = 0;
			else if (!(flags & 4)) sub.flags = flags & -9 | 32;
			else if (!(flags & 48) && isValidLink(link, sub)) {
				sub.flags = flags | 40;
				flags &= 1;
			} else flags = 0;
			if (flags & 2) notify(sub);
			if (flags & 1) {
				const subSubs = sub.subs;
				if (subSubs !== void 0) {
					const nextSub = (link = subSubs).nextSub;
					if (nextSub !== void 0) {
						stack = {
							value: next,
							prev: stack
						};
						next = nextSub;
					}
					continue;
				}
			}
			if ((link = next) !== void 0) {
				next = link.nextSub;
				continue;
			}
			while (stack !== void 0) {
				link = stack.value;
				stack = stack.prev;
				if (link !== void 0) {
					next = link.nextSub;
					continue top;
				}
			}
			break;
		} while (true);
	}
	function checkDirty(link, sub) {
		let stack;
		let checkDepth = 0;
		let dirty = false;
		top: do {
			const dep = link.dep;
			const flags = dep.flags;
			if (sub.flags & 16) dirty = true;
			else if ((flags & 17) === 17) {
				if (update(dep)) {
					const subs = dep.subs;
					if (subs.nextSub !== void 0) shallowPropagate(subs);
					dirty = true;
				}
			} else if ((flags & 33) === 33) {
				if (link.nextSub !== void 0 || link.prevSub !== void 0) stack = {
					value: link,
					prev: stack
				};
				link = dep.deps;
				sub = dep;
				++checkDepth;
				continue;
			}
			if (!dirty) {
				const nextDep = link.nextDep;
				if (nextDep !== void 0) {
					link = nextDep;
					continue;
				}
			}
			while (checkDepth--) {
				const firstSub = sub.subs;
				const hasMultipleSubs = firstSub.nextSub !== void 0;
				if (hasMultipleSubs) {
					link = stack.value;
					stack = stack.prev;
				} else link = firstSub;
				if (dirty) {
					if (update(sub)) {
						if (hasMultipleSubs) shallowPropagate(firstSub);
						sub = link.sub;
						continue;
					}
					dirty = false;
				} else sub.flags &= -33;
				sub = link.sub;
				const nextDep = link.nextDep;
				if (nextDep !== void 0) {
					link = nextDep;
					continue top;
				}
			}
			return dirty;
		} while (true);
	}
	function shallowPropagate(link) {
		do {
			const sub = link.sub;
			const flags = sub.flags;
			if ((flags & 48) === 32) {
				sub.flags = flags | 16;
				if ((flags & 6) === 2) notify(sub);
			}
		} while ((link = link.nextSub) !== void 0);
	}
	function isValidLink(checkLink, sub) {
		let link = sub.depsTail;
		while (link !== void 0) {
			if (link === checkLink) return true;
			link = link.prevDep;
		}
		return false;
	}
}
var queuedEffects = [];
var { link, unlink, propagate, checkDirty, shallowPropagate } = /* @__PURE__ */ createReactiveSystem({
	update(atom) {
		return atom._update();
	},
	notify(effect) {
		queuedEffects[queuedEffectsLength++] = effect;
		effect.flags &= -3;
	},
	unwatched(atom) {
		if (atom.depsTail !== void 0) {
			atom.depsTail = void 0;
			atom.flags = 17;
			purgeDeps(atom);
		}
	}
});
var queuedEffectsLength = 0;
function purgeDeps(sub) {
	const depsTail = sub.depsTail;
	let dep = depsTail !== void 0 ? depsTail.nextDep : sub.deps;
	while (dep !== void 0) dep = unlink(dep, sub);
}
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/routerStores.js
var getStoreFactory = (opts) => {
	return {
		createMutableStore: createNonReactiveMutableStore,
		createReadonlyStore: createNonReactiveReadonlyStore,
		batch: (fn) => fn()
	};
};
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/router.js
/**
* Creates a new Router instance for React.
*
* Pass the returned router to `RouterProvider` to enable routing.
* Notable options: `routeTree` (your route definitions) and `context`
* (required if the root route was created with `createRootRouteWithContext`).
*
* @param options Router options used to configure the router.
* @returns A Router instance to be provided to `RouterProvider`.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/createRouterFunction
*/
var createRouter = (options) => {
	return new Router(options);
};
var Router = class extends RouterCore {
	constructor(options) {
		super(options, getStoreFactory);
	}
};
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/useRouterState.js
/**
* Subscribe to the router's state store with optional selection and
* structural sharing for render optimization.
*
* Options:
* - `select`: Project the full router state to a derived slice
* - `structuralSharing`: Replace-equal semantics for stable references
* - `router`: Read state from a specific router instance instead of context
*
* @returns The selected router state (or the full state by default).
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterStateHook
*/
function useRouterState(opts) {
	const contextRouter = useRouter({ warn: opts?.router === void 0 });
	const router = opts?.router || contextRouter;
	{
		const state = router.stores.__store.get();
		return opts?.select ? opts.select(state) : state;
	}
}
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/Asset.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var noopScriptHandler = () => {};
function setScriptAttrs(script, attrs) {
	if (!attrs) return;
	for (const [key, value] of Object.entries(attrs)) if (key !== "suppressHydrationWarning" && value !== void 0 && value !== false) script.setAttribute(key, typeof value === "boolean" ? "" : String(value));
}
function Asset(asset) {
	const { attrs, children, nonce, preventScriptHoist } = asset;
	const innerHTML = import_react.useMemo(() => children === void 0 ? void 0 : { __html: children }, [children]);
	switch (asset.tag) {
		case "title": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", {
			...attrs,
			suppressHydrationWarning: true,
			children
		});
		case "meta": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
			...attrs,
			suppressHydrationWarning: true
		});
		case "link": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("link", {
			...attrs,
			precedence: attrs?.precedence ?? (attrs?.rel === "stylesheet" ? "default" : void 0),
			nonce,
			suppressHydrationWarning: true
		});
		case "style":
			if (asset.inlineCss && false);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", {
				...attrs,
				dangerouslySetInnerHTML: innerHTML,
				nonce
			});
		case "script": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Script, {
			attrs,
			preventScriptHoist,
			children
		});
		default: return null;
	}
}
function Script({ attrs, children, preventScriptHoist }) {
	useRouter();
	useHydrated();
	const innerHTML = import_react.useMemo(() => children === void 0 ? void 0 : { __html: children }, [children]);
	const dataScript = typeof attrs?.type === "string" && attrs.type !== "" && attrs.type !== "text/javascript" && attrs.type !== "module";
	import_react.useEffect(() => {
		if (dataScript) return;
		if (attrs?.src) {
			const link = document.createElement("a");
			link.href = attrs.src;
			const normSrc = link.href;
			for (const el of document.scripts) if (el.src === normSrc) return;
			const script = document.createElement("script");
			setScriptAttrs(script, attrs);
			document.head.appendChild(script);
			return () => script.remove();
		}
		if (typeof children === "string") {
			const typeAttr = typeof attrs?.type === "string" ? attrs.type : "text/javascript";
			const nonceAttr = typeof attrs?.nonce === "string" ? attrs.nonce : void 0;
			for (const el of document.scripts) {
				if (el.hasAttribute("src")) continue;
				const sType = el.getAttribute("type") ?? "text/javascript";
				const sNonce = el.getAttribute("nonce") ?? void 0;
				if (el.textContent === children && sType === typeAttr && sNonce === nonceAttr) return;
			}
			const script = document.createElement("script");
			script.textContent = children;
			setScriptAttrs(script, attrs);
			document.head.appendChild(script);
			return () => script.remove();
		}
	}, [
		attrs,
		children,
		dataScript
	]);
	if (attrs?.src) {
		if (!preventScriptHoist) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			...attrs,
			suppressHydrationWarning: true
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			...attrs,
			onLoad: noopScriptHandler,
			suppressHydrationWarning: true
		});
	}
	if (typeof children === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		...attrs,
		dangerouslySetInnerHTML: innerHTML,
		suppressHydrationWarning: true
	});
	return null;
}
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/headContentUtils.js
function buildTagsFromMatches(router, nonce, matches, assetCrossOrigin) {
	matches = _getAssetMatches(matches);
	const routeMeta = matches.map((match) => match.meta).filter((meta) => meta !== void 0);
	const resultMeta = [];
	const metaByAttribute = {};
	let title;
	for (let i = routeMeta.length - 1; i >= 0; i--) {
		const metas = routeMeta[i];
		for (let j = metas.length - 1; j >= 0; j--) {
			const m = metas[j];
			if (!m) continue;
			if (m.title) {
				if (!title) title = {
					tag: "title",
					children: m.title
				};
			} else if ("script:ld+json" in m) try {
				const json = JSON.stringify(m["script:ld+json"]);
				resultMeta.push({
					tag: "script",
					attrs: { type: "application/ld+json" },
					children: escapeHtml(json)
				});
			} catch {}
			else {
				const attribute = m.name ?? m.property;
				if (attribute) {
					if (metaByAttribute[attribute]) continue;
					else metaByAttribute[attribute] = true;
				}
				resultMeta.push({
					tag: "meta",
					attrs: {
						...m,
						nonce
					}
				});
			}
		}
	}
	if (title) resultMeta.push(title);
	if (nonce) resultMeta.push({
		tag: "meta",
		attrs: {
			property: "csp-nonce",
			content: nonce
		}
	});
	resultMeta.reverse();
	const constructedLinks = matches.flatMap((match) => match.links ?? []).filter((link) => link !== void 0).map((link) => ({
		tag: "link",
		attrs: {
			...link,
			nonce
		}
	}));
	const manifest = router.ssr?.manifest;
	const manifestCssTags = [];
	if (manifest) {
		matches.forEach((match) => {
			(manifest.routes[match.routeId]?.css)?.forEach((link) => {
				const resolvedLink = resolveManifestCssLink(link);
				manifestCssTags.push({
					tag: "link",
					attrs: {
						rel: "stylesheet",
						...resolvedLink,
						crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "stylesheet") ?? resolvedLink.crossOrigin,
						suppressHydrationWarning: true,
						nonce
					}
				});
			});
		});
		if (manifest.inlineStyle) manifestCssTags.push({
			tag: "style",
			attrs: {
				...manifest.inlineStyle.attrs,
				nonce
			},
			children: manifest.inlineStyle.children,
			inlineCss: true
		});
	}
	const preloadLinks = [];
	if (manifest) matches.forEach((match) => {
		manifest.routes[match.routeId]?.preloads?.forEach((preload) => {
			preloadLinks.push({
				tag: "link",
				attrs: {
					...getScriptPreloadAttrs(manifest, preload, assetCrossOrigin),
					nonce
				}
			});
		});
	});
	const styles = matches.flatMap((match) => match.styles ?? []).filter((style) => style !== void 0).map(({ children, ...attrs }) => ({
		tag: "style",
		attrs: {
			...attrs,
			nonce
		},
		children
	}));
	const headScripts = matches.flatMap((match) => match.headScripts ?? []).filter((script) => script !== void 0).map(({ children, ...script }) => ({
		tag: "script",
		attrs: {
			...script,
			nonce
		},
		children
	}));
	const tags = [];
	appendUniqueUserTags(tags, resultMeta);
	tags.push(...preloadLinks);
	appendUniqueUserTags(tags, constructedLinks);
	tags.push(...manifestCssTags);
	appendUniqueUserTags(tags, styles);
	appendUniqueUserTags(tags, headScripts);
	return tags;
}
/**
* Build the head/link/meta/script tags from the renderable presented prefix.
* Used internally by `HeadContent`.
*/
var useTags = (assetCrossOrigin) => {
	const router = useRouter();
	const nonce = router.options.ssr?.nonce;
	return buildTagsFromMatches(router, nonce, router.stores.matches.get(), assetCrossOrigin);
};
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/HeadContent.js
/**
* Render route-managed head tags (title, meta, links, styles, head scripts).
* Place inside the document head of your app shell.
* @link https://tanstack.com/router/latest/docs/framework/react/guide/document-head-management
*/
function HeadContent(props) {
	const tags = useTags(props.assetCrossOrigin);
	const nonce = useRouter().options.ssr?.nonce;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: tags.map((tag) => /* @__PURE__ */ (0, import_react.createElement)(Asset, {
		...tag,
		key: `tsr-meta-${JSON.stringify(tag)}`,
		nonce
	})) });
}
// node_modules/.pnpm/@tanstack+react-router@1.170.46_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@tanstack/react-router/dist/esm/Scripts.js
var routeScriptAttrs = { suppressHydrationWarning: true };
/**
* Render body script tags collected from route matches and SSR manifests.
* During streaming SSR, `<Scripts>` marks where late hydration scripts may
* begin to be inserted.
*/
var Scripts = () => {
	const router = useRouter();
	const nonce = router.options.ssr?.nonce;
	const getParts = (matches) => {
		const parts = getSsrBodyScriptParts(matches, router.ssr?.manifest, nonce, routeScriptAttrs);
		for (const script of parts[1]) if (typeof script.attrs?.src === "string") {
			const scriptWithHoist = script;
			scriptWithHoist.preventScriptHoist = true;
		}
		return parts;
	};
	return renderScripts(composeSsrBodyScripts(getParts(router.stores.matches.get()), router.serverSsr?.takeInitialHydrationScriptTags()));
};
function renderScripts(scripts) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: scripts.map((asset, i) => /* @__PURE__ */ (0, import_react.createElement)(Asset, {
		...asset,
		key: `tsr-scripts-${asset.tag}-${i}`
	})) });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/popups/popupHandle.mjs
/**
* Minimal store contract exposed by popup handles to detached triggers.
*
* Detached triggers read `store` during render and subscribe to be notified when the handle switches
* between its fallback store and a root's live store.
*
* @template HandleStore Store shape exposed to detached triggers.
*/
/**
* Store shape holding a trigger registry, required by `BasePopupHandle.openByTrigger` to resolve a
* trigger element by id on both the attached root's store and the fallback store.
*/
/**
* Store shape required by `BasePopupHandle.openByTrigger`/`closePopup` to drive open/close state.
* Only the root-owned `Store` needs this — the `HandleStore` view exposed to detached triggers may
* omit `setOpen` entirely (as Dialog and PreviewCard's do) since it is never called while detached.
*/
/**
* Shared implementation for popup handles that coordinate detached triggers with a mounted root.
*
* Subclasses provide the component-specific imperative methods, while this base class owns the
* fallback store, root store attachment stack, subscriber notifications, and development warning for
* overlapping roots.
*
* @template HandleStore Store shape exposed to detached triggers.
* @template Store Root-owned store attached by the component root.
*/
var BasePopupHandle = class {
	/**
	* Stores of every root currently using this handle, in attach order. A handle is meant to be used
	* by a single mounted root, but roots can transiently overlap (e.g. during an animated route
	* transition), so this stack lets `attachStore`'s cleanup restore the previous root instead of
	* leaving a still-mounted root uncontrollable when a newer overlapping root detaches first.
	*/
	attachedStores = [];
	/**
	* Store of the root that currently controls the handle: the most recently attached one still
	* mounted, or `null` when no root is attached. Imperative methods are no-ops while this is `null`.
	*/
	attachedStoreValue = null;
	/**
	* Listeners notified when `attachedStore` changes, so detached triggers can follow the store pointer.
	*/
	storeListeners = /* @__PURE__ */ new Set();
	/**
	* Creates a handle backed by the store used while no root is attached.
	*
	* @param fallbackStore Inert, closed store handed to detached triggers while no root is attached,
	* so they can render and register without a mounted root. Triggers register into whichever store
	* `store` currently resolves to, so while detached they live in this store's trigger map and
	* migrate themselves to the root's store (and back) as it attaches/detaches.
	* @param componentName Component name used to prefix dev warnings, e.g. `'Menu'` produces
	* `MenuHandle.open()` in warning text.
	* @param throwOnMissingTrigger Whether `open(triggerId)` throws when no trigger with that id is
	* registered. Anchored popups (Menu, Popover, Tooltip, PreviewCard) need a trigger to anchor to,
	* so they throw; Dialog is not anchored and instead opens unassociated with a dev warning.
	*/
	constructor(fallbackStore, componentName, throwOnMissingTrigger = true) {
		this.fallbackStore = fallbackStore;
		this.componentName = componentName;
		this.throwOnMissingTrigger = throwOnMissingTrigger;
	}
	get attachedStore() {
		return this.attachedStoreValue;
	}
	/**
	* Store that detached triggers read from: the attached root's store, or an inert fallback store
	* used while no root is attached.
	* @internal
	*/
	get store() {
		return this.attachedStoreValue ?? this.fallbackStore;
	}
	/**
	* Stable fallback store used for server rendering and hydration. Root stores cannot be recorded on
	* the handle during render because a handle can be shared by concurrent server-rendered requests.
	* @internal
	*/
	get serverStore() {
		return this.fallbackStore;
	}
	/**
	* Subscribes to changes of the attached store pointer so detached triggers re-render and re-bind
	* when a root attaches or detaches. Returns a function that removes the listener.
	* @internal
	*/
	subscribeStore(listener) {
		this.storeListeners.add(listener);
		return () => {
			this.storeListeners.delete(listener);
		};
	}
	/**
	* Points the handle at a root's store and notifies subscribers so detached triggers re-render and
	* re-register into it (their registration effect migrates them when the store pointer changes).
	* Returns a cleanup function that detaches the store again.
	* @internal
	*/
	attachStore(newStore) {
		this.attachedStores.push(newStore);
		this.setActiveStore(newStore);
		return () => {
			const index = this.attachedStores.lastIndexOf(newStore);
			if (index !== -1) this.attachedStores.splice(index, 1);
			this.setActiveStore(this.attachedStores[this.attachedStores.length - 1] ?? null);
		};
	}
	/**
	* Sets the store that currently controls the handle and notifies subscribers when it changes, so
	* detached triggers re-render and migrate their registration to the new store.
	*/
	setActiveStore(store) {
		if (this.attachedStoreValue !== store) {
			this.attachedStoreValue = store;
			this.storeListeners.forEach((listener) => {
				listener();
			});
		}
	}
	/**
	* Opens the attached root's store and associates it with the trigger with the given id, or a
	* no-op (with a dev warning) while no root is attached. Shared by every concrete handle's public
	* `open()` method, which only narrows the parameter type.
	*
	* When a trigger id is given but no matching trigger is registered, anchored popups throw (see
	* `throwOnMissingTrigger`); Dialog opens unassociated with a dev warning instead.
	*
	* This method should only be called in an event handler or an effect (not during rendering).
	*
	* @param triggerId ID of the trigger to associate with the popup, or `null`/`undefined` to open
	* without associating any trigger.
	*/
	openByTrigger(triggerId) {
		const attachedStore = this.attachedStore;
		if (attachedStore === null) return;
		let triggerElement;
		if (triggerId) {
			for (let i = this.attachedStores.length - 1; i >= 0 && !triggerElement; i -= 1) triggerElement = this.attachedStores[i].context.triggerElements.getById(triggerId);
			triggerElement ??= this.fallbackStore.context.triggerElements.getById(triggerId);
		}
		if (triggerId && !triggerElement) {
			if (this.throwOnMissingTrigger) throw new Error(formatErrorMessage(99, this.componentName, triggerId, this.componentName));
		}
		attachedStore.setOpen(true, createChangeEventDetails(imperativeAction, void 0, triggerElement));
	}
	/**
	* Closes the popup by setting the attached root's store to closed, or a no-op (with a dev warning)
	* while no root is attached. Shared by every concrete handle's public `close()` method.
	*
	* This method should only be called in an event handler or an effect (not during rendering).
	*/
	closePopup() {
		const attachedStore = this.attachedStore;
		if (attachedStore === null) return;
		attachedStore.setOpen(false, createChangeEventDetails(imperativeAction));
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/store/DialogHandle.mjs
/**
* Controls a Dialog imperatively and associates detached `Dialog.Trigger` components with a
* `Dialog.Root`. Create one with `Dialog.createHandle()` and pass it to the `handle` prop of the
* root and of any triggers rendered outside of it.
*
* The imperative methods take effect only while a root using this handle is mounted; calls made
* before a root attaches (or after it unmounts) are ignored.
*/
var DialogHandle = class extends BasePopupHandle {
	constructor() {
		super(createNullDialogStore(), "Dialog", false);
	}
	/**
	* Opens the dialog, optionally associating it with a trigger.
	*
	* This method should only be called in an event handler or an effect (not during rendering).
	*
	* @param triggerId ID of the trigger to associate with the dialog. The trigger must be a matching
	* `Dialog.Trigger` with this handle passed as a prop. Pass `null` to open without associating any trigger.
	*/
	open(triggerId) {
		this.openByTrigger(triggerId);
	}
	/**
	* Opens the dialog with the given payload, without associating it with any trigger.
	*
	* This method should only be called in an event handler or an effect (not during rendering).
	*
	* @param payload Payload to set when opening the dialog. It is exposed to the root's render-prop children.
	*/
	openWithPayload(payload) {
		const attachedStore = this.attachedStore;
		if (attachedStore === null) return;
		attachedStore.set("payload", payload);
		attachedStore.setOpen(true, createChangeEventDetails(imperativeAction));
	}
	/**
	* Closes the dialog.
	*
	* This method should only be called in an event handler or an effect (not during rendering).
	*/
	close() {
		this.closePopup();
	}
	/**
	* Whether the dialog is currently open. Returns `false` while no root is attached to the handle.
	*/
	get isOpen() {
		return this.attachedStore?.select("open") ?? false;
	}
};
/**
* Creates a new handle to connect a Dialog.Root with detached Dialog.Trigger components.
*/
function createDialogHandle() {
	return new DialogHandle();
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/inference.js
function inferTypeFromValue(value) {
	switch (typeof value) {
		case "string": return "string";
		case "number": return "number";
		case "boolean": return "boolean";
	}
	if (Array.isArray(value)) {
		if (value.length === 0) return;
		const innerType = inferTypeFromValue(value[0]);
		if (innerType === "string" || innerType === "number" || innerType === "boolean") return `${innerType}[]`;
		return;
	}
	if (typeof value === "object" && value !== null) {
		const point = value;
		if (typeof point.lat === "number" && typeof point.lon === "number") return "geopoint";
	}
}
function flattenDocument(doc, prefix, leaves) {
	for (const [key, value] of Object.entries(doc)) {
		if (key === "id" || key === "__vector" || key === "__proto__") continue;
		if (value === null || typeof value === "undefined") continue;
		const path = prefix ? `${prefix}.${key}` : key;
		if (typeof value === "object" && !Array.isArray(value)) {
			if (typeof value.lat === "number" && typeof value.lon === "number") {
				leaves.push([path, value]);
				continue;
			}
			flattenDocument(value, path, leaves);
			continue;
		}
		leaves.push([path, value]);
	}
}
function hasPathConflict(knownProperties, path) {
	for (const known of Object.keys(knownProperties)) if (path.startsWith(`${known}.`) || known.startsWith(`${path}.`)) return true;
	return false;
}
function setNestedSchemaProperty(schema, path, type) {
	const tokens = path.split(".");
	const lastToken = tokens[tokens.length - 1];
	let current = schema;
	for (let i = 0; i < tokens.length - 1; i++) {
		const token = tokens[i];
		const next = Object.hasOwn(current, token) ? current[token] : void 0;
		if (typeof next !== "object" || next === null || Array.isArray(next)) current[token] = {};
		current = current[token];
	}
	current[lastToken] = type;
}
function inferSchemaFromDocument(zbsearch, doc) {
	if (!zbsearch.inferSchema) return false;
	const leaves = [];
	flattenDocument(doc, "", leaves);
	const index = zbsearch.data.index;
	const sorter = zbsearch.data.sorting;
	const knownProperties = { ...zbsearch.index.getSearchablePropertiesWithTypes(index) };
	const inferred = [];
	for (const [path, value] of leaves) {
		const knownType = knownProperties[path];
		if (knownType) {
			if (getNested(zbsearch.schema, path) !== knownType) setNestedSchemaProperty(zbsearch.schema, path, knownType);
			continue;
		}
		const type = inferTypeFromValue(value);
		if (!type) continue;
		if (hasPathConflict(knownProperties, path)) continue;
		if (!zbsearch.index.removeUnstored && !isVectorType(type) && isExcludedFromStore(zbsearch.store, path)) throw createError("UNSTORED_PROPERTIES_NOT_SUPPORTED", path);
		inferred.push([path, type]);
		knownProperties[path] = type;
	}
	for (const [path, type] of inferred) {
		addSearchablePropertyToIndex(zbsearch, index, path, type);
		if (!(type === "string" && isExcludedFromStore(zbsearch.store, path))) addSortablePropertyToSorter(sorter, path, type);
		setNestedSchemaProperty(zbsearch.schema, path, type);
	}
	if (inferred.length > 0) zbsearch.caches = {};
	return inferred.length > 0;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/insert.js
function insert(zbsearch, doc, language, skipHooks, options) {
	inferSchemaFromDocument(zbsearch, doc);
	const errorProperty = zbsearch.validateSchema(doc, zbsearch.schema);
	if (errorProperty) throw createError("SCHEMA_VALIDATION_FAILURE", errorProperty);
	if (isAsyncFunction(zbsearch.beforeInsert) || isAsyncFunction(zbsearch.afterInsert) || isAsyncFunction(zbsearch.index.beforeInsert) || isAsyncFunction(zbsearch.index.insert) || isAsyncFunction(zbsearch.index.afterInsert)) return innerInsertAsync(zbsearch, doc, language, skipHooks, options);
	return innerInsertSync(zbsearch, doc, language, skipHooks, options);
}
var ENUM_TYPE = /* @__PURE__ */ new Set(["enum", "enum[]"]);
var STRING_NUMBER_TYPE = /* @__PURE__ */ new Set(["string", "number"]);
async function innerInsertAsync(zbsearch, doc, language, skipHooks, options) {
	const { index, docs } = zbsearch.data;
	const id = zbsearch.getDocumentIndexId(doc);
	if (typeof id !== "string") throw createError("DOCUMENT_ID_MUST_BE_STRING", typeof id);
	const internalId = getInternalDocumentId(zbsearch.internalDocumentIDStore, id);
	if (!skipHooks) await runSingleHook(zbsearch.beforeInsert, zbsearch, id, doc);
	if (!zbsearch.documentsStore.store(docs, id, internalId, getStoredDocument(zbsearch, doc))) throw createError("DOCUMENT_ALREADY_EXISTS", id);
	const docsCount = zbsearch.documentsStore.count(docs);
	const indexableProperties = zbsearch.index.getSearchableProperties(index);
	const indexablePropertiesWithTypes = zbsearch.index.getSearchablePropertiesWithTypes(index);
	const indexableValues = zbsearch.getDocumentProperties(doc, indexableProperties);
	for (const [key, value] of Object.entries(indexableValues)) {
		if (typeof value === "undefined") continue;
		const actualType = typeof value;
		const expectedType = indexablePropertiesWithTypes[key];
		validateDocumentProperty(actualType, expectedType, key, value);
	}
	await indexAndSortDocument(zbsearch, id, indexableProperties, indexableValues, docsCount, language, doc, options);
	if (!skipHooks) await runSingleHook(zbsearch.afterInsert, zbsearch, id, doc);
	return id;
}
function getInsertMetadata(zbsearch) {
	let indexableProperties = zbsearch.caches["indexableProperties"];
	let indexablePropertiesWithTypes = zbsearch.caches["indexablePropertiesWithTypes"];
	let sortableProperties = zbsearch.caches["sortableProperties"];
	let sortablePropertiesWithTypes = zbsearch.caches["sortablePropertiesWithTypes"];
	if (!indexableProperties) {
		indexableProperties = zbsearch.index.getSearchableProperties(zbsearch.data.index);
		indexablePropertiesWithTypes = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
		sortableProperties = zbsearch.sorter.getSortableProperties(zbsearch.data.sorting);
		sortablePropertiesWithTypes = zbsearch.sorter.getSortablePropertiesWithTypes(zbsearch.data.sorting);
		zbsearch.caches["indexableProperties"] = indexableProperties;
		zbsearch.caches["indexablePropertiesWithTypes"] = indexablePropertiesWithTypes;
		zbsearch.caches["sortableProperties"] = sortableProperties;
		zbsearch.caches["sortablePropertiesWithTypes"] = sortablePropertiesWithTypes;
	}
	return {
		indexableProperties,
		indexablePropertiesWithTypes,
		sortableProperties,
		sortablePropertiesWithTypes
	};
}
function innerInsertSync(zbsearch, doc, language, skipHooks, options) {
	const { index: _index, docs } = zbsearch.data;
	const id = zbsearch.getDocumentIndexId(doc);
	if (typeof id !== "string") throw createError("DOCUMENT_ID_MUST_BE_STRING", typeof id);
	const internalId = getInternalDocumentId(zbsearch.internalDocumentIDStore, id);
	if (!skipHooks && zbsearch.beforeInsert?.length) runSingleHook(zbsearch.beforeInsert, zbsearch, id, doc);
	if (!zbsearch.documentsStore.store(docs, id, internalId, getStoredDocument(zbsearch, doc))) throw createError("DOCUMENT_ALREADY_EXISTS", id);
	const docsCount = zbsearch.documentsStore.count(docs);
	const { indexableProperties, indexablePropertiesWithTypes, sortableProperties, sortablePropertiesWithTypes } = getInsertMetadata(zbsearch);
	const indexableValues = zbsearch.getDocumentProperties(doc, indexableProperties);
	for (const [key, value] of Object.entries(indexableValues)) {
		if (typeof value === "undefined") continue;
		const actualType = typeof value;
		const expectedType = indexablePropertiesWithTypes[key];
		validateDocumentProperty(actualType, expectedType, key, value);
	}
	indexAndSortDocumentSync(zbsearch, id, indexableProperties, indexableValues, docsCount, language, doc, options, indexablePropertiesWithTypes, sortableProperties, sortablePropertiesWithTypes);
	if (!skipHooks && zbsearch.afterInsert?.length) runSingleHook(zbsearch.afterInsert, zbsearch, id, doc);
	return id;
}
function validateDocumentProperty(actualType, expectedType, key, value) {
	if (isGeoPointType(expectedType) && typeof value === "object" && typeof value.lon === "number" && typeof value.lat === "number") return;
	if (isVectorType(expectedType) && Array.isArray(value)) return;
	if (isArrayType(expectedType) && Array.isArray(value)) return;
	if (ENUM_TYPE.has(expectedType) && STRING_NUMBER_TYPE.has(actualType)) return;
	if (actualType !== expectedType) throw createError("INVALID_DOCUMENT_PROPERTY", key, expectedType, actualType);
}
async function indexAndSortDocument(zbsearch, id, indexableProperties, indexableValues, docsCount, language, doc, options) {
	const { unstored } = getStoreLayout(zbsearch);
	let unstoredOptions;
	for (const prop of indexableProperties) {
		const value = indexableValues[prop];
		if (typeof value === "undefined") continue;
		const expectedType = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index)[prop];
		const propOptions = unstored.has(prop) ? unstoredOptions ??= {
			...options,
			unstored: true
		} : options;
		await zbsearch.index.beforeInsert?.(zbsearch.data.index, prop, id, value, expectedType, language, zbsearch.tokenizer, docsCount);
		const internalId = zbsearch.internalDocumentIDStore.idToInternalId.get(id);
		await zbsearch.index.insert(zbsearch.index, zbsearch.data.index, prop, id, internalId, value, expectedType, language, zbsearch.tokenizer, docsCount, propOptions);
		await zbsearch.index.afterInsert?.(zbsearch.data.index, prop, id, value, expectedType, language, zbsearch.tokenizer, docsCount);
	}
	const sortableProperties = zbsearch.sorter.getSortableProperties(zbsearch.data.sorting);
	const sortableValues = zbsearch.getDocumentProperties(doc, sortableProperties);
	for (const prop of sortableProperties) {
		const value = sortableValues[prop];
		if (typeof value === "undefined") continue;
		const expectedType = zbsearch.sorter.getSortablePropertiesWithTypes(zbsearch.data.sorting)[prop];
		zbsearch.sorter.insert(zbsearch.data.sorting, prop, id, value, expectedType, language);
	}
	trackFreezeChange(zbsearch);
}
function indexAndSortDocumentSync(zbsearch, id, indexableProperties, indexableValues, docsCount, language, doc, options, cachedIndexTypes, cachedSortableProperties, cachedSortableTypes) {
	const indexTypes = cachedIndexTypes ?? zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
	const internalDocumentId = getInternalDocumentId(zbsearch.internalDocumentIDStore, id);
	const { unstored } = getStoreLayout(zbsearch);
	let unstoredOptions;
	for (const prop of indexableProperties) {
		const value = indexableValues[prop];
		if (typeof value === "undefined") continue;
		const expectedType = indexTypes[prop];
		const propOptions = unstored.has(prop) ? unstoredOptions ??= {
			...options,
			unstored: true
		} : options;
		zbsearch.index.beforeInsert?.(zbsearch.data.index, prop, id, value, expectedType, language, zbsearch.tokenizer, docsCount);
		zbsearch.index.insert(zbsearch.index, zbsearch.data.index, prop, id, internalDocumentId, value, expectedType, language, zbsearch.tokenizer, docsCount, propOptions);
		zbsearch.index.afterInsert?.(zbsearch.data.index, prop, id, value, expectedType, language, zbsearch.tokenizer, docsCount);
	}
	const sortableProperties = cachedSortableProperties ?? zbsearch.sorter.getSortableProperties(zbsearch.data.sorting);
	const sortableTypes = cachedSortableTypes ?? zbsearch.sorter.getSortablePropertiesWithTypes(zbsearch.data.sorting);
	const sortableValues = zbsearch.getDocumentProperties(doc, sortableProperties);
	for (const prop of sortableProperties) {
		const value = sortableValues[prop];
		if (typeof value === "undefined") continue;
		const expectedType = sortableTypes[prop];
		zbsearch.sorter.insert(zbsearch.data.sorting, prop, id, value, expectedType, language);
	}
	trackFreezeChange(zbsearch);
}
function insertBatchSync(zbsearch, batch, ids, language, skipHooks) {
	let { indexableProperties, indexablePropertiesWithTypes, sortableProperties, sortablePropertiesWithTypes } = getInsertMetadata(zbsearch);
	const batchOptions = { avlRebalanceThreshold: batch.length };
	const { docs: docsStore } = zbsearch.data;
	for (const doc of batch) {
		if (inferSchemaFromDocument(zbsearch, doc)) ({indexableProperties, indexablePropertiesWithTypes, sortableProperties, sortablePropertiesWithTypes} = getInsertMetadata(zbsearch));
		const errorProperty = zbsearch.validateSchema(doc, zbsearch.schema);
		if (errorProperty) throw createError("SCHEMA_VALIDATION_FAILURE", errorProperty);
		const id = zbsearch.getDocumentIndexId(doc);
		if (typeof id !== "string") throw createError("DOCUMENT_ID_MUST_BE_STRING", typeof id);
		const internalId = getInternalDocumentId(zbsearch.internalDocumentIDStore, id);
		if (!skipHooks && zbsearch.beforeInsert?.length) runSingleHook(zbsearch.beforeInsert, zbsearch, id, doc);
		if (!zbsearch.documentsStore.store(docsStore, id, internalId, getStoredDocument(zbsearch, doc))) throw createError("DOCUMENT_ALREADY_EXISTS", id);
		const docsCount = zbsearch.documentsStore.count(docsStore);
		const indexableValues = zbsearch.getDocumentProperties(doc, indexableProperties);
		indexAndSortDocumentSync(zbsearch, id, indexableProperties, indexableValues, docsCount, language, doc, batchOptions, indexablePropertiesWithTypes, sortableProperties, sortablePropertiesWithTypes);
		if (!skipHooks && zbsearch.afterInsert?.length) runSingleHook(zbsearch.afterInsert, zbsearch, id, doc);
		ids.push(id);
	}
}
function needsAsyncInsert(zbsearch) {
	return isAsyncFunction(zbsearch.beforeInsert) || isAsyncFunction(zbsearch.afterInsert) || isAsyncFunction(zbsearch.index.beforeInsert) || isAsyncFunction(zbsearch.index.insert) || isAsyncFunction(zbsearch.index.afterInsert);
}
async function insertMultipleAsync(zbsearch, docs, options = {}) {
	const { batchSize = 100, language, skipHooks, onProgress } = options;
	if (!Number.isInteger(batchSize) || batchSize < 1) throw createError("INVALID_BATCH_SIZE", batchSize);
	const asyncNeeded = needsAsyncInsert(zbsearch);
	const total = docs.length;
	const ids = [];
	for (let start = 0; start < total; start += batchSize) {
		const batch = docs.slice(start, start + batchSize);
		if (asyncNeeded) {
			const insertOptions = { avlRebalanceThreshold: batch.length };
			for (const doc of batch) ids.push(await insert(zbsearch, doc, language, skipHooks, insertOptions));
		} else insertBatchSync(zbsearch, batch, ids, language, skipHooks);
		onProgress?.({
			processed: ids.length,
			total
		});
		if (start + batchSize < total) await yieldToEventLoop();
	}
	if (!skipHooks && zbsearch.afterInsertMultiple?.length) await runMultipleHook(zbsearch.afterInsertMultiple, zbsearch, docs);
	return ids;
}
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/build-index-8ryBfL45.js
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom(), 1);
async function buildIndexDefault(page) {
	let structuredData;
	if (page.data.structuredData) structuredData = typeof page.data.structuredData === "function" ? await page.data.structuredData() : page.data.structuredData;
	else if ("load" in page.data && typeof page.data.load === "function") structuredData = (await page.data.load()).structuredData;
	if (!structuredData) throw new Error("Cannot find structured data from page, please define the page to index function.");
	return {
		title: page.data.title ?? basename(page.path, extname(page.path)),
		description: page.data.description,
		url: page.url,
		id: page.url,
		structuredData
	};
}
function isBreadcrumbItem(item) {
	return typeof item === "string" && item.length > 0;
}
/**
* Get the breadcrumbs of pages, each page tree is walked once.
*/
function createBreadcrumbs(source) {
	const trees = /* @__PURE__ */ new Map();
	return (page) => {
		const tree = source.getPageTree(page.locale);
		let breadcrumbs = trees.get(tree);
		if (!breadcrumbs) trees.set(tree, breadcrumbs = collectBreadcrumbs(tree, [], /* @__PURE__ */ new Map()));
		return breadcrumbs.get(page.url);
	};
}
/** like `findPath()`, a page takes its first path, with the separator above it */
function collectBreadcrumbs(folder, parents, out) {
	const path = isBreadcrumbItem(folder.name) ? [...parents, folder.name] : parents;
	if (folder.type === "folder" && folder.index && !out.has(folder.index.url)) out.set(folder.index.url, path);
	let current = path;
	for (const node of folder.children) if (node.type === "separator") current = isBreadcrumbItem(node.name) ? [...path, node.name] : path;
	else if (node.type === "folder") collectBreadcrumbs(node, current, out);
	else if (!out.has(node.url)) out.set(node.url, current);
	return out;
}
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/utils/hotkey.js
/**
* Listen to `keydown` on window, skipping keys that are already handled or composing text.
*/
function useHotKey(onKeyDown, { enabled = true, ignoreTyping = false } = {}) {
	const listener = (0, import_react.useEffectEvent)((e) => {
		if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
		if (ignoreTyping && isTypingTarget(e.target)) return;
		onKeyDown(e);
	});
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		window.addEventListener("keydown", listener);
		return () => window.removeEventListener("keydown", listener);
	}, [enabled]);
}
function isTypingTarget(target) {
	if (!(target instanceof HTMLElement)) return false;
	if (target.isContentEditable) return true;
	if ([
		"INPUT",
		"TEXTAREA",
		"SELECT"
	].includes(target.tagName)) return true;
	return target.closest("[role=\"dialog\"]") !== null;
}
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/contexts/search.js
/** built-in Base UI Dialog handle */
var dialogHandle = createDialogHandle();
var SearchContext = (0, import_react.createContext)({
	enabled: false,
	open: false,
	hotKey: [],
	setOpenSearch: () => void 0,
	dialogHandle
});
var noop$1 = () => () => {};
function MetaOrControl() {
	return (0, import_react.useSyncExternalStore)(noop$1, () => true, () => false) && /Windows|Linux/i.test(navigator.userAgent) ? "Ctrl" : "⌘";
}
var DEFAULT_HOT_KEYS = [{
	key: (e) => e.metaKey || e.ctrlKey,
	display: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetaOrControl, {})
}, {
	key: "k",
	display: "K"
}];
var DefaultSearchDialog = (0, import_react.lazy)(() => import("./search-default-Cv6WyGf6.js"));
function SearchProvider({ SearchDialog = DefaultSearchDialog, children, options, hotKey = DEFAULT_HOT_KEYS, links }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	useHotKey((e) => {
		if (hotKey.every((v) => typeof v.key === "string" ? e.key === v.key : v.key(e))) {
			setIsOpen((open) => !open);
			e.preventDefault();
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SearchContext, {
		value: (0, import_react.useMemo)(() => ({
			enabled: true,
			open: isOpen,
			hotKey,
			dialogHandle,
			setOpenSearch: setIsOpen
		}), [isOpen, hotKey]),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchDialog, {
				open: isOpen,
				onOpenChange: setIsOpen,
				links,
				dialogHandle,
				...options
			})
		}), children]
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
/**
* Enables RTL behavior for Base UI components.
*
* Documentation: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider)
*/
var DirectionProvider = function DirectionProvider(props) {
	const { direction = "ltr" } = props;
	const contextValue = import_react.useMemo(() => ({ direction }), [direction]);
	return /*#__PURE__*/ (0, import_jsx_runtime.jsx)(DirectionContext.Provider, {
		value: contextValue,
		children: props.children
	});
};
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/provider/base.js
/**
* Toggle between light/dark mode with a hotkey, must be placed under `next-themes` provider.
*/
function ThemeHotKey({ hotKey }) {
	const { setTheme, resolvedTheme } = z$3();
	useHotKey((e) => {
		if (!(typeof hotKey === "string" ? !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === hotKey.toLowerCase() : hotKey(e))) return;
		e.preventDefault();
		const next = resolvedTheme === "dark" ? "light" : "dark";
		if (document?.startViewTransition) document.startViewTransition(() => (0, import_react_dom.flushSync)(() => setTheme(next)));
		else setTheme(next);
	}, { ignoreTyping: true });
	return null;
}
function RootProvider$1({ children, dir = "ltr", theme = {}, search, i18n }) {
	let body = children;
	if (search?.enabled !== false) body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchProvider, {
		...search,
		children: body
	});
	if (theme?.enabled !== false) {
		const { enabled: _, hotKey = "d", ...themeProps } = theme;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(J$1, {
			attribute: "class",
			defaultTheme: "system",
			enableSystem: true,
			disableTransitionOnChange: true,
			...themeProps,
			children: [hotKey !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeHotKey, { hotKey }), body]
		});
	}
	if (i18n) body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(I18nProvider, {
		...i18n,
		children: body
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectionProvider, {
		direction: dir,
		children: body
	});
}
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/framework/tanstack.js
var framework = {
	Link({ href = "", prefetch = true, ...props }) {
		const router = useRouter();
		if (href.startsWith("#")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href,
			...props
		});
		const hashIdx = href.indexOf("#");
		const path = hashIdx === -1 ? href : href.slice(0, hashIdx);
		const searchIdx = path.indexOf("?");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: searchIdx === -1 ? path : path.slice(0, searchIdx),
			search: searchIdx === -1 ? void 0 : router.options.parseSearch(path.slice(searchIdx)),
			hash: hashIdx === -1 ? void 0 : href.slice(hashIdx + 1),
			preload: prefetch ? "intent" : false,
			...props,
			children: props.children
		});
	},
	usePathname() {
		return useRouterState({ select: (state) => (state.isLoading && state.resolvedLocation || state.location).pathname });
	},
	useRouter() {
		const router = useRouter();
		return (0, import_react.useMemo)(() => ({
			push(url) {
				router.navigate({ href: url });
			},
			refresh() {
				router.invalidate();
			}
		}), [router]);
	},
	useParams() {
		return useParams({ strict: false });
	}
};
/**
* Fumadocs adapter for Tanstack Router/Start
*/
function TanstackProvider({ children, Link: CustomLink, Image: CustomImage }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FrameworkProvider, {
		...framework,
		Link: CustomLink ?? framework.Link,
		Image: CustomImage ?? framework.Image,
		children
	});
}
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/provider/tanstack.js
function RootProvider({ components, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TanstackProvider, {
		Link: components?.Link,
		Image: components?.Image,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RootProvider$1, {
			...props,
			children: props.children
		})
	});
}
// src/components/not-found.tsx
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-width flex min-h-[60vh] flex-col items-center justify-center gap-4 py-20 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
				children: "404"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-heading text-2xl text-foreground sm:text-3xl",
				children: "This page does not exist."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
				children: "Back to home"
			})
		]
	});
}
// src/styles/app.css?url
var app_default = "/assets/app-Bj6oAf2j.css";
// src/routes/__root.tsx
var siteUrl = "https://wahyuikbal.com";
var description = "AI/ML engineer helping growing and enterprise companies build solutions that actually work — from data security to production. Leading TechFusion and a coding club at KaburAjaDulu, creating content, and contributing to open source.";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Wahyu Ikbal Maulana — AI/ML Engineer" },
			{
				name: "description",
				content: description
			},
			{
				name: "theme-color",
				content: "#ffffff"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:url",
				content: siteUrl
			},
			{
				property: "og:title",
				content: "Wahyu Ikbal Maulana — AI/ML Engineer"
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:image",
				content: `${siteUrl}/og`
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:url",
				content: siteUrl
			},
			{
				name: "twitter:title",
				content: "Wahyu Ikbal Maulana — AI/ML Engineer"
			},
			{
				name: "twitter:description",
				content: description
			},
			{
				name: "twitter:image",
				content: `${siteUrl}/og`
			},
			{
				name: "robots",
				content: "index, follow"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: app_default
			},
			{
				rel: "icon",
				href: "/icon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: NotFound
});
function RootComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "flex min-h-screen flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RootProvider, {
				theme: {
					attribute: "class",
					defaultTheme: "light",
					enableSystem: false,
					storageKey: "portfolio-theme",
					disableTransitionOnChange: true,
					hotKey: false
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})]
		})]
	});
}
// src/routes/llms-full[.]txt.ts
var Route$9 = createFileRoute("/llms-full.txt")({ server: { handlers: { GET: async ({ request }) => await docsLlms.serve(new URL(request.url).pathname) ?? new Response(null, { status: 404 }) } } });
// src/routes/llms[.]txt.ts
var Route$8 = createFileRoute("/llms.txt")({ server: { handlers: { GET: async ({ request }) => await docsLlms.serve(new URL(request.url).pathname) ?? new Response(null, { status: 404 }) } } });
// src/routes/work/route.tsx
var $$splitComponentImporter$1 = () => import("./route-jLoPNUJx.js");
var Route$7 = createFileRoute("/work")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
// node_modules/.pnpm/@openrouter+ai-sdk-provider@3.1.0_ai@7.0.183_zod@4.6.7__zod@4.6.7/node_modules/@openrouter/ai-sdk-provider/dist/index.js
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __typeError = (msg) => {
	throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __spreadValues = (a, b) => {
	for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	if (__getOwnPropSymbols) {
		for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	}
	return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
	var target = {};
	for (var prop in source) if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0) target[prop] = source[prop];
	if (source != null && __getOwnPropSymbols) {
		for (var prop of __getOwnPropSymbols(source)) if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop)) target[prop] = source[prop];
	}
	return target;
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var marker = "vercel.ai.error";
var symbol = Symbol.for(marker);
var _a;
var _b;
var AISDKError = class _AISDKError extends (_b = Error, _a = symbol, _b) {
	/**
	* Creates an AI SDK Error.
	*
	* @param {Object} params - The parameters for creating the error.
	* @param {string} params.name - The name of the error.
	* @param {string} params.message - The error message.
	* @param {unknown} [params.cause] - The underlying cause of the error.
	*/
	constructor({ name: name162, message, cause }) {
		super(message);
		this[_a] = true;
		this.name = name162;
		this.cause = cause;
	}
	/**
	* Checks if the given error is an AI SDK Error.
	* @param {unknown} error - The error to check.
	* @returns {boolean} True if the error is an AI SDK Error, false otherwise.
	*/
	static isInstance(error) {
		return _AISDKError.hasMarker(error, marker);
	}
	static hasMarker(error, marker17) {
		const markerSymbol = Symbol.for(marker17);
		return error != null && typeof error === "object" && markerSymbol in error && typeof error[markerSymbol] === "boolean" && error[markerSymbol] === true;
	}
};
var name = "AI_APICallError";
var marker2 = `vercel.ai.error.${name}`;
var symbol2 = Symbol.for(marker2);
var _a2;
var _b2;
var APICallError = class extends (_b2 = AISDKError, _a2 = symbol2, _b2) {
	constructor({ message, url, requestBodyValues, statusCode, responseHeaders, responseBody, cause, isRetryable = statusCode != null && (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500), data }) {
		super({
			name,
			message,
			cause
		});
		this[_a2] = true;
		this.url = url;
		this.requestBodyValues = requestBodyValues;
		this.statusCode = statusCode;
		this.responseHeaders = responseHeaders;
		this.responseBody = responseBody;
		this.isRetryable = isRetryable;
		this.data = data;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker2);
	}
};
var name2 = "AI_EmptyResponseBodyError";
var marker3 = `vercel.ai.error.${name2}`;
var symbol3 = Symbol.for(marker3);
var _a3;
var _b3;
var EmptyResponseBodyError = class extends (_b3 = AISDKError, _a3 = symbol3, _b3) {
	constructor({ message = "Empty response body" } = {}) {
		super({
			name: name2,
			message
		});
		this[_a3] = true;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker3);
	}
};
function getErrorMessage(error) {
	if (error == null) return "unknown error";
	if (typeof error === "string") return error;
	if (error instanceof Error) return error.toString();
	return JSON.stringify(error);
}
var name4 = "AI_InvalidArgumentError";
var marker5 = `vercel.ai.error.${name4}`;
var symbol5 = Symbol.for(marker5);
var _a5;
var _b5;
var InvalidArgumentError = class extends (_b5 = AISDKError, _a5 = symbol5, _b5) {
	constructor({ message, cause, argument }) {
		super({
			name: name4,
			message,
			cause
		});
		this[_a5] = true;
		this.argument = argument;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker5);
	}
};
var name5 = "AI_InvalidPromptError";
var marker6 = `vercel.ai.error.${name5}`;
var symbol6 = Symbol.for(marker6);
var _a6;
var _b6;
var InvalidPromptError = class extends (_b6 = AISDKError, _a6 = symbol6, _b6) {
	constructor({ prompt, message, cause }) {
		super({
			name: name5,
			message: `Invalid prompt: ${message}`,
			cause
		});
		this[_a6] = true;
		this.prompt = prompt;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker6);
	}
};
var name6 = "AI_InvalidResponseDataError";
var marker7 = `vercel.ai.error.${name6}`;
var symbol7 = Symbol.for(marker7);
var _a7;
var _b7;
var InvalidResponseDataError = class extends (_b7 = AISDKError, _a7 = symbol7, _b7) {
	constructor({ data, message = `Invalid response data: ${JSON.stringify(data)}.` }) {
		super({
			name: name6,
			message
		});
		this[_a7] = true;
		this.data = data;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker7);
	}
};
var name7 = "AI_JSONParseError";
var marker8 = `vercel.ai.error.${name7}`;
var symbol8 = Symbol.for(marker8);
var _a8;
var _b8;
var JSONParseError = class extends (_b8 = AISDKError, _a8 = symbol8, _b8) {
	constructor({ text, cause }) {
		super({
			name: name7,
			message: `JSON parsing failed: Text: ${text}.
Error message: ${getErrorMessage(cause)}`,
			cause
		});
		this[_a8] = true;
		this.text = text;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker8);
	}
};
var name8 = "AI_LoadAPIKeyError";
var marker9 = `vercel.ai.error.${name8}`;
var symbol9 = Symbol.for(marker9);
var _a9;
var _b9;
var LoadAPIKeyError = class extends (_b9 = AISDKError, _a9 = symbol9, _b9) {
	constructor({ message }) {
		super({
			name: name8,
			message
		});
		this[_a9] = true;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker9);
	}
};
var name9 = "AI_LoadSettingError";
var marker10 = `vercel.ai.error.${name9}`;
var symbol10 = Symbol.for(marker10);
var _a10;
var _b10;
var LoadSettingError = class extends (_b10 = AISDKError, _a10 = symbol10, _b10) {
	constructor({ message }) {
		super({
			name: name9,
			message
		});
		this[_a10] = true;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker10);
	}
};
var name10 = "AI_NoContentGeneratedError";
var marker11 = `vercel.ai.error.${name10}`;
var symbol11 = Symbol.for(marker11);
var _a11;
var _b11;
var NoContentGeneratedError = class extends (_b11 = AISDKError, _a11 = symbol11, _b11) {
	constructor({ message = "No content generated." } = {}) {
		super({
			name: name10,
			message
		});
		this[_a11] = true;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker11);
	}
};
var name14 = "AI_TypeValidationError";
var marker15 = `vercel.ai.error.${name14}`;
var symbol15 = Symbol.for(marker15);
var _a15;
var _b15;
var TypeValidationError = class _TypeValidationError extends (_b15 = AISDKError, _a15 = symbol15, _b15) {
	constructor({ value, cause, context }) {
		let contextPrefix = "Type validation failed";
		if (context == null ? void 0 : context.field) contextPrefix += ` for ${context.field}`;
		if ((context == null ? void 0 : context.entityName) || (context == null ? void 0 : context.entityId)) {
			contextPrefix += " (";
			const parts = [];
			if (context.entityName) parts.push(context.entityName);
			if (context.entityId) parts.push(`id: "${context.entityId}"`);
			contextPrefix += parts.join(", ");
			contextPrefix += ")";
		}
		super({
			name: name14,
			message: `${contextPrefix}: Value: ${JSON.stringify(value)}.
Error message: ${getErrorMessage(cause)}`,
			cause
		});
		this[_a15] = true;
		this.value = value;
		this.context = context;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker15);
	}
	/**
	* Wraps an error into a TypeValidationError.
	* If the cause is already a TypeValidationError with the same value and context, it returns the cause.
	* Otherwise, it creates a new TypeValidationError.
	*
	* @param {Object} params - The parameters for wrapping the error.
	* @param {unknown} params.value - The value that failed validation.
	* @param {unknown} params.cause - The original error or cause of the validation failure.
	* @param {TypeValidationContext} params.context - Optional context about what is being validated.
	* @returns {TypeValidationError} A TypeValidationError instance.
	*/
	static wrap({ value, cause, context }) {
		var _a172, _b172, _c;
		if (_TypeValidationError.isInstance(cause) && cause.value === value && ((_a172 = cause.context) == null ? void 0 : _a172.field) === (context == null ? void 0 : context.field) && ((_b172 = cause.context) == null ? void 0 : _b172.entityName) === (context == null ? void 0 : context.entityName) && ((_c = cause.context) == null ? void 0 : _c.entityId) === (context == null ? void 0 : context.entityId)) return cause;
		return new _TypeValidationError({
			value,
			cause,
			context
		});
	}
};
var name15 = "AI_UnsupportedFunctionalityError";
var marker16 = `vercel.ai.error.${name15}`;
var symbol16 = Symbol.for(marker16);
var _a16;
var _b16;
var UnsupportedFunctionalityError = class extends (_b16 = AISDKError, _a16 = symbol16, _b16) {
	constructor({ functionality, message = `'${functionality}' functionality not supported.` }) {
		super({
			name: name15,
			message
		});
		this[_a16] = true;
		this.functionality = functionality;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker16);
	}
};
var ParseError = class extends Error {
	constructor(message, options) {
		super(message), this.name = "ParseError", this.type = options.type, this.field = options.field, this.value = options.value, this.line = options.line;
	}
};
var LF = 10;
var CR = 13;
var SPACE = 32;
function noop(_arg) {}
function createParser(config) {
	if (typeof config == "function") throw new TypeError("`config` must be an object, got a function instead. Did you mean `createParser({onEvent: fn})`?");
	const { onEvent = noop, onError = noop, onRetry = noop, onComment, maxBufferSize } = config, pendingFragments = [];
	let pendingFragmentsLength = 0, isFirstChunk = true, id, data = "", dataLines = 0, eventType, terminated = false;
	function feed(chunk) {
		if (terminated) throw new Error("Cannot feed parser: it was terminated after exceeding the configured max buffer size. Call `reset()` to resume parsing.");
		if (isFirstChunk && (isFirstChunk = false, chunk.charCodeAt(0) === 239 && chunk.charCodeAt(1) === 187 && chunk.charCodeAt(2) === 191 && (chunk = chunk.slice(3))), pendingFragments.length === 0) {
			const trailing2 = processLines(chunk);
			trailing2 !== "" && (pendingFragments.push(trailing2), pendingFragmentsLength = trailing2.length), checkBufferSize();
			return;
		}
		if (chunk.indexOf(`
`) === -1 && chunk.indexOf("\r") === -1) {
			pendingFragments.push(chunk), pendingFragmentsLength += chunk.length, checkBufferSize();
			return;
		}
		pendingFragments.push(chunk);
		const input = pendingFragments.join("");
		pendingFragments.length = 0, pendingFragmentsLength = 0;
		const trailing = processLines(input);
		trailing !== "" && (pendingFragments.push(trailing), pendingFragmentsLength = trailing.length), checkBufferSize();
	}
	function checkBufferSize() {
		maxBufferSize !== void 0 && (pendingFragmentsLength + data.length <= maxBufferSize || (terminated = true, pendingFragments.length = 0, pendingFragmentsLength = 0, id = void 0, data = "", dataLines = 0, eventType = void 0, onError(new ParseError(`Buffered data exceeded max buffer size of ${maxBufferSize} characters`, { type: "max-buffer-size-exceeded" }))));
	}
	function processLines(chunk) {
		let searchIndex = 0;
		if (chunk.indexOf("\r") === -1) {
			let lfIndex = chunk.indexOf(`
`, searchIndex);
			for (; lfIndex !== -1;) {
				if (searchIndex === lfIndex) {
					dataLines > 0 && onEvent({
						id,
						event: eventType,
						data
					}), id = void 0, data = "", dataLines = 0, eventType = void 0, searchIndex = lfIndex + 1, lfIndex = chunk.indexOf(`
`, searchIndex);
					continue;
				}
				const firstCharCode = chunk.charCodeAt(searchIndex);
				if (isDataPrefix(chunk, searchIndex, firstCharCode)) {
					const valueStart = chunk.charCodeAt(searchIndex + 5) === SPACE ? searchIndex + 6 : searchIndex + 5, value = chunk.slice(valueStart, lfIndex);
					if (dataLines === 0 && chunk.charCodeAt(lfIndex + 1) === LF) {
						onEvent({
							id,
							event: eventType,
							data: value
						}), id = void 0, data = "", eventType = void 0, searchIndex = lfIndex + 2, lfIndex = chunk.indexOf(`
`, searchIndex);
						continue;
					}
					data = dataLines === 0 ? value : `${data}
${value}`, dataLines++;
				} else isEventPrefix(chunk, searchIndex, firstCharCode) ? eventType = chunk.slice(chunk.charCodeAt(searchIndex + 6) === SPACE ? searchIndex + 7 : searchIndex + 6, lfIndex) || void 0 : parseLine(chunk, searchIndex, lfIndex);
				searchIndex = lfIndex + 1, lfIndex = chunk.indexOf(`
`, searchIndex);
			}
			return chunk.slice(searchIndex);
		}
		for (; searchIndex < chunk.length;) {
			const crIndex = chunk.indexOf("\r", searchIndex), lfIndex = chunk.indexOf(`
`, searchIndex);
			let lineEnd = -1;
			if (crIndex !== -1 && lfIndex !== -1 ? lineEnd = crIndex < lfIndex ? crIndex : lfIndex : crIndex !== -1 ? crIndex === chunk.length - 1 ? lineEnd = -1 : lineEnd = crIndex : lfIndex !== -1 && (lineEnd = lfIndex), lineEnd === -1) break;
			parseLine(chunk, searchIndex, lineEnd), searchIndex = lineEnd + 1, chunk.charCodeAt(searchIndex - 1) === CR && chunk.charCodeAt(searchIndex) === LF && searchIndex++;
		}
		return chunk.slice(searchIndex);
	}
	function parseLine(chunk, start, end) {
		if (start === end) {
			dispatchEvent();
			return;
		}
		const firstCharCode = chunk.charCodeAt(start);
		if (isDataPrefix(chunk, start, firstCharCode)) {
			const valueStart = chunk.charCodeAt(start + 5) === SPACE ? start + 6 : start + 5, value2 = chunk.slice(valueStart, end);
			data = dataLines === 0 ? value2 : `${data}
${value2}`, dataLines++;
			return;
		}
		if (isEventPrefix(chunk, start, firstCharCode)) {
			eventType = chunk.slice(chunk.charCodeAt(start + 6) === SPACE ? start + 7 : start + 6, end) || void 0;
			return;
		}
		if (firstCharCode === 105 && chunk.charCodeAt(start + 1) === 100 && chunk.charCodeAt(start + 2) === 58) {
			const value2 = chunk.slice(chunk.charCodeAt(start + 3) === SPACE ? start + 4 : start + 3, end);
			id = value2.includes("\0") ? void 0 : value2;
			return;
		}
		if (firstCharCode === 58) {
			if (onComment) {
				const line2 = chunk.slice(start, end);
				onComment(line2.slice(chunk.charCodeAt(start + 1) === SPACE ? 2 : 1));
			}
			return;
		}
		const line = chunk.slice(start, end), fieldSeparatorIndex = line.indexOf(":");
		if (fieldSeparatorIndex === -1) {
			processField(line, "", line);
			return;
		}
		const field = line.slice(0, fieldSeparatorIndex), offset = line.charCodeAt(fieldSeparatorIndex + 1) === SPACE ? 2 : 1;
		processField(field, line.slice(fieldSeparatorIndex + offset), line);
	}
	function processField(field, value, line) {
		switch (field) {
			case "event":
				eventType = value || void 0;
				break;
			case "data":
				data = dataLines === 0 ? value : `${data}
${value}`, dataLines++;
				break;
			case "id":
				id = value.includes("\0") ? void 0 : value;
				break;
			case "retry":
				/^\d+$/.test(value) ? onRetry(parseInt(value, 10)) : onError(new ParseError(`Invalid \`retry\` value: "${value}"`, {
					type: "invalid-retry",
					value,
					line
				}));
				break;
			default: onError(new ParseError(`Unknown field "${field.length > 20 ? `${field.slice(0, 20)}\u2026` : field}"`, {
				type: "unknown-field",
				field,
				value,
				line
			}));
		}
	}
	function dispatchEvent() {
		dataLines > 0 && onEvent({
			id,
			event: eventType,
			data
		}), id = void 0, data = "", dataLines = 0, eventType = void 0;
	}
	function reset(options = {}) {
		if (options.consume && pendingFragments.length > 0) {
			const incompleteLine = pendingFragments.join("");
			parseLine(incompleteLine, 0, incompleteLine.length);
		}
		isFirstChunk = true, id = void 0, data = "", dataLines = 0, eventType = void 0, pendingFragments.length = 0, pendingFragmentsLength = 0, terminated = false;
	}
	return {
		feed,
		reset
	};
}
function isDataPrefix(chunk, i, firstCharCode) {
	return firstCharCode === 100 && chunk.charCodeAt(i + 1) === 97 && chunk.charCodeAt(i + 2) === 116 && chunk.charCodeAt(i + 3) === 97 && chunk.charCodeAt(i + 4) === 58;
}
function isEventPrefix(chunk, i, firstCharCode) {
	return firstCharCode === 101 && chunk.charCodeAt(i + 1) === 118 && chunk.charCodeAt(i + 2) === 101 && chunk.charCodeAt(i + 3) === 110 && chunk.charCodeAt(i + 4) === 116 && chunk.charCodeAt(i + 5) === 58;
}
var EventSourceParserStream = class extends TransformStream {
	constructor({ onError, onRetry, onComment, maxBufferSize } = {}) {
		let parser;
		super({
			start(controller) {
				parser = createParser({
					onEvent: (event) => {
						controller.enqueue(event);
					},
					onError(error) {
						typeof onError == "function" && onError(error), (onError === "terminate" || error.type === "max-buffer-size-exceeded") && controller.error(error);
					},
					onRetry,
					onComment,
					maxBufferSize
				});
			},
			transform(chunk) {
				parser.feed(chunk);
			}
		});
	}
};
function combineHeaders(...headers) {
	return headers.reduce((combinedHeaders, currentHeaders) => __spreadValues(__spreadValues({}, combinedHeaders), currentHeaders != null ? currentHeaders : {}), {});
}
function removeUndefinedEntries(record) {
	return Object.fromEntries(Object.entries(record).filter(([_key, value]) => value != null));
}
async function delay(delayInMs, options) {
	if (delayInMs == null) return Promise.resolve();
	const signal = options == null ? void 0 : options.abortSignal;
	return new Promise((resolve2, reject) => {
		if (signal == null ? void 0 : signal.aborted) {
			reject(createAbortError());
			return;
		}
		const timeoutId = setTimeout(() => {
			cleanup();
			resolve2();
		}, delayInMs);
		const cleanup = () => {
			clearTimeout(timeoutId);
			signal?.removeEventListener("abort", onAbort);
		};
		const onAbort = () => {
			cleanup();
			reject(createAbortError());
		};
		signal?.addEventListener("abort", onAbort);
	});
}
function createAbortError() {
	return new DOMException("Delay was aborted", "AbortError");
}
new TextDecoder();
var { btoa, atob } = globalThis;
function convertUint8ArrayToBase64(array) {
	const chunks = [];
	const chunkSize = 4096;
	for (let i = 0; i < array.length; i += chunkSize) chunks.push(String.fromCodePoint(...array.subarray(i, i + chunkSize)));
	return btoa(chunks.join(""));
}
function extractResponseHeaders(response) {
	return Object.fromEntries([...response.headers]);
}
function getRuntimeEnvironmentUserAgent(globalThisAny = globalThis) {
	var _a32, _b32, _c;
	if (globalThisAny.window) return `runtime/browser`;
	if ((_a32 = globalThisAny.navigator) == null ? void 0 : _a32.userAgent) return `runtime/${globalThisAny.navigator.userAgent.toLowerCase()}`;
	if ((_c = (_b32 = globalThisAny.process) == null ? void 0 : _b32.versions) == null ? void 0 : _c.node) return `runtime/node.js/${globalThisAny.process.version.substring(0)}`;
	if (globalThisAny.EdgeRuntime) return `runtime/vercel-edge`;
	return "runtime/unknown";
}
function isAbortError(error) {
	return (error instanceof Error || typeof DOMException === "function" && error instanceof DOMException) && (error.name === "AbortError" || error.name === "ResponseAborted" || error.name === "TimeoutError");
}
var FETCH_FAILED_ERROR_MESSAGES = ["fetch failed", "failed to fetch"];
var RETRYABLE_NETWORK_ERROR_CODES = /* @__PURE__ */ new Set([
	"ConnectionRefused",
	"ConnectionClosed",
	"FailedToOpenSocket",
	"ECONNRESET",
	"ECONNREFUSED",
	"ETIMEDOUT",
	"EPIPE",
	"UND_ERR_SOCKET",
	"UND_ERR_HEADERS_TIMEOUT",
	"UND_ERR_BODY_TIMEOUT",
	"UND_ERR_CONNECT_TIMEOUT"
]);
function findNetworkError(error) {
	const visited = /* @__PURE__ */ new Set();
	let current = error;
	while (current instanceof Error && !visited.has(current)) {
		visited.add(current);
		const errorWithCode = current;
		if (typeof errorWithCode.code === "string" && RETRYABLE_NETWORK_ERROR_CODES.has(errorWithCode.code)) return errorWithCode;
		current = current.cause;
	}
}
function handleFetchError({ error, url, requestBodyValues }) {
	if (isAbortError(error)) return error;
	if (error instanceof TypeError && FETCH_FAILED_ERROR_MESSAGES.includes(error.message.toLowerCase())) {
		const cause = error.cause;
		if (cause != null) return new APICallError({
			message: `Cannot connect to API: ${cause.message}`,
			cause,
			url,
			requestBodyValues,
			isRetryable: true
		});
	}
	const networkError = findNetworkError(error);
	if (networkError != null) {
		if (APICallError.isInstance(error)) return new APICallError({
			message: error.message,
			cause: error.cause,
			url: error.url,
			requestBodyValues: error.requestBodyValues,
			statusCode: error.statusCode,
			responseHeaders: error.responseHeaders,
			responseBody: error.responseBody,
			data: error.data,
			isRetryable: true
		});
		return new APICallError({
			message: `Cannot connect to API: ${error instanceof Error ? error.message : networkError.message}`,
			cause: error,
			url,
			requestBodyValues,
			isRetryable: true
		});
	}
	return error;
}
var VERSION = "5.0.42";
function normalizeHeaders(headers) {
	if (headers == null) return {};
	const normalized = {};
	if (headers instanceof Headers) headers.forEach((value, key) => {
		normalized[key.toLowerCase()] = value;
	});
	else {
		if (!Array.isArray(headers)) headers = Object.entries(headers);
		for (const [key, value] of headers) if (value != null) normalized[key.toLowerCase()] = value;
	}
	return normalized;
}
function withUserAgentSuffix(headers, ...userAgentSuffixParts) {
	const normalizedHeaders = new Headers(normalizeHeaders(headers));
	const currentUserAgentHeader = normalizedHeaders.get("user-agent") || "";
	normalizedHeaders.set("user-agent", [currentUserAgentHeader, ...userAgentSuffixParts].filter(Boolean).join(" "));
	return Object.fromEntries(normalizedHeaders.entries());
}
async function cancelResponseBody(response) {
	var _a32;
	try {
		await ((_a32 = response.body) == null ? void 0 : _a32.cancel());
	} catch (e) {}
}
var name16 = "AI_DownloadError";
var marker22 = `vercel.ai.error.${name16}`;
var symbol17 = Symbol.for(marker22);
var _a17;
var _b17;
var DownloadError = class extends (_b17 = AISDKError, _a17 = symbol17, _b17) {
	constructor({ url, statusCode, statusText, cause, message = cause == null ? `Failed to download ${url}: ${statusCode} ${statusText}` : `Failed to download ${url}: ${cause}` }) {
		super({
			name: name16,
			message,
			cause
		});
		this[_a17] = true;
		this.url = url;
		this.statusCode = statusCode;
		this.statusText = statusText;
	}
	static isInstance(error) {
		return AISDKError.hasMarker(error, marker22);
	}
};
function isBrowserRuntime(globalThisAny = globalThis) {
	return globalThisAny.window != null;
}
function isSameOrigin(url, baseUrl) {
	try {
		return new URL(url).origin === new URL(baseUrl).origin;
	} catch (e) {
		return false;
	}
}
function validateDownloadUrl(url) {
	let parsed;
	try {
		parsed = new URL(url);
	} catch (e) {
		throw new DownloadError({
			url,
			message: `Invalid URL: ${url}`
		});
	}
	if (parsed.protocol === "data:") return;
	if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new DownloadError({
		url,
		message: `URL scheme must be http, https, or data, got ${parsed.protocol}`
	});
	const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, "");
	if (!hostname) throw new DownloadError({
		url,
		message: `URL must have a hostname`
	});
	if (hostname === "localhost" || hostname.endsWith(".local") || hostname.endsWith(".localhost")) throw new DownloadError({
		url,
		message: `URL with hostname ${hostname} is not allowed`
	});
	if (hostname.startsWith("[") && hostname.endsWith("]")) {
		if (isPrivateIPv6(hostname.slice(1, -1))) throw new DownloadError({
			url,
			message: `URL with IPv6 address ${hostname} is not allowed`
		});
		return;
	}
	if (isIPv4(hostname)) {
		if (isPrivateIPv4(hostname)) throw new DownloadError({
			url,
			message: `URL with IP address ${hostname} is not allowed`
		});
		return;
	}
}
function validateDownloadAddress({ address, family, hostname }) {
	if (family === 4 ? !isIPv4(address) || isPrivateIPv4(address) : family === 6 ? isPrivateIPv6(address) : true) throw new DownloadError({
		url: hostname,
		message: `Hostname ${hostname} resolved to disallowed IP address ${address}`
	});
}
function isIPv4(hostname) {
	const parts = hostname.split(".");
	if (parts.length !== 4) return false;
	return parts.every((part) => {
		const num = Number(part);
		return Number.isInteger(num) && num >= 0 && num <= 255 && String(num) === part;
	});
}
function isPrivateIPv4(ip) {
	const [a, b, c] = ip.split(".").map(Number);
	if (a === 0) return true;
	if (a === 10) return true;
	if (a === 100 && b >= 64 && b <= 127) return true;
	if (a === 127) return true;
	if (a === 169 && b === 254) return true;
	if (a === 172 && b >= 16 && b <= 31) return true;
	if (a === 192 && b === 0 && c === 0) return true;
	if (a === 192 && b === 0 && c === 2) return true;
	if (a === 192 && b === 168) return true;
	if (a === 198 && (b === 18 || b === 19)) return true;
	if (a === 198 && b === 51 && c === 100) return true;
	if (a === 203 && b === 0 && c === 113) return true;
	if (a >= 224) return true;
	return false;
}
function parseIPv6(ip) {
	let address = ip.toLowerCase();
	const zoneIndex = address.indexOf("%");
	if (zoneIndex !== -1) address = address.slice(0, zoneIndex);
	const halves = address.split("::");
	if (halves.length > 2) return null;
	const toGroups = (segment) => {
		if (segment === "") return [];
		const groups = [];
		const parts = segment.split(":");
		for (let i = 0; i < parts.length; i++) {
			const part = parts[i];
			if (part.includes(".")) {
				if (i !== parts.length - 1 || !isIPv4(part)) return null;
				const [a, b, c, d] = part.split(".").map(Number);
				groups.push(a << 8 | b, c << 8 | d);
				continue;
			}
			if (!/^[0-9a-f]{1,4}$/.test(part)) return null;
			groups.push(parseInt(part, 16));
		}
		return groups;
	};
	const head = toGroups(halves[0]);
	if (head === null) return null;
	if (halves.length === 2) {
		const tail = toGroups(halves[1]);
		if (tail === null) return null;
		const fill = 8 - head.length - tail.length;
		if (fill < 0) return null;
		return [
			...head,
			...new Array(fill).fill(0),
			...tail
		];
	}
	return head.length === 8 ? head : null;
}
function isPrivateIPv6(ip) {
	const groups = parseIPv6(ip);
	if (groups === null) return true;
	const topZero = (count) => groups.slice(0, count).every((group) => group === 0);
	if (topZero(7) && (groups[7] === 0 || groups[7] === 1)) return true;
	if ((groups[0] & 65024) === 64512) return true;
	if ((groups[0] & 65472) === 65152) return true;
	if ((groups[0] & 65472) === 65216) return true;
	if ((groups[0] & 65280) === 65280) return true;
	if (groups[0] === 8193 && groups[1] === 3512) return true;
	if (groups[0] === 16383 && (groups[1] & 61440) === 0) return true;
	if (topZero(6) || topZero(5) && groups[5] === 65535 || topZero(4) && groups[4] === 65535 && groups[5] === 0 || groups[0] === 100 && groups[1] === 65435 && groups[2] === 0 && groups[3] === 0 && groups[4] === 0 && groups[5] === 0 || groups[0] === 100 && groups[1] === 65435 && groups[2] === 1) return isPrivateIPv4(`${groups[6] >> 8 & 255}.${groups[6] & 255}.${groups[7] >> 8 & 255}.${groups[7] & 255}`);
	return false;
}
function createSafeLookup(lookup) {
	return ((hostname, options, callback) => {
		lookup(hostname, __spreadProps(__spreadValues({}, options), { all: true }), (error, addresses) => {
			if (error) {
				callback(error);
				return;
			}
			try {
				const [firstAddress] = addresses;
				if (firstAddress == null) throw new Error(`Hostname ${hostname} did not resolve to an address`);
				for (const { address, family } of addresses) validateDownloadAddress({
					address,
					family,
					hostname
				});
				if (options.all === true) callback(null, addresses);
				else callback(null, firstAddress.address, firstAddress.family);
			} catch (error2) {
				callback(error2 instanceof Error ? error2 : new Error(String(error2)));
			}
		});
	});
}
var safeNodeFetchPromise;
function isNodeRuntime() {
	var _a32, _b32, _c;
	const runtimeProcess = globalThis.process;
	return ((_a32 = runtimeProcess == null ? void 0 : runtimeProcess.release) == null ? void 0 : _a32.name) === "node" && ((_b32 = runtimeProcess.versions) == null ? void 0 : _b32.bun) == null && ((_c = runtimeProcess.versions) == null ? void 0 : _c.deno) == null && runtimeProcess.title !== "workerd" && globalThis.EdgeRuntime == null;
}
async function getDefaultDownloadFetch() {
	if (!isNodeRuntime()) return globalThis.fetch;
	return safeNodeFetchPromise != null ? safeNodeFetchPromise : safeNodeFetchPromise = Promise.resolve().then(createSafeNodeFetch);
}
function createSafeNodeFetch() {
	const { createRequire } = loadBuiltinModule("node:module");
	const { lookup } = loadBuiltinModule("node:dns");
	const { Agent, fetch } = createRequire(getCurrentModulePath())("undici");
	const dispatcher = new Agent({ connect: { lookup: createSafeLookup(lookup) } });
	return ((input, init) => fetch(input, __spreadProps(__spreadValues({}, init), { dispatcher })));
}
function loadBuiltinModule(id) {
	var _a32;
	const processWithBuiltins = globalThis.process;
	const builtinModule = (_a32 = processWithBuiltins == null ? void 0 : processWithBuiltins.getBuiltinModule) == null ? void 0 : _a32.call(processWithBuiltins, id);
	if (builtinModule == null) throw new Error(`Node.js built-in module ${id} is unavailable`);
	return builtinModule;
}
function getCurrentModulePath() {
	const originalPrepareStackTrace = Error.prepareStackTrace;
	try {
		Error.prepareStackTrace = (_error, callSites) => callSites;
		const error = /* @__PURE__ */ new Error("Capture current module path");
		Error.captureStackTrace(error, getCurrentModulePath);
		const [caller] = error.stack;
		const fileName = caller == null ? void 0 : caller.getFileName();
		if (fileName == null) throw new Error("Unable to determine the current module path");
		return fileName;
	} finally {
		Error.prepareStackTrace = originalPrepareStackTrace;
	}
}
var BLOCKED_REQUEST_HEADERS = [
	"connection",
	"keep-alive",
	"te",
	"trailer",
	"transfer-encoding",
	"upgrade",
	"host",
	"forwarded",
	"proxy-authorization",
	"via",
	"x-forwarded-for",
	"x-forwarded-host",
	"x-forwarded-proto",
	"x-real-ip",
	"metadata",
	"metadata-flavor",
	"x-aws-ec2-metadata-token",
	"x-metadata-token",
	"cookie",
	"set-cookie"
];
function sanitizeRequestHeaders(input) {
	const headers = new Headers(input);
	for (const name32 of BLOCKED_REQUEST_HEADERS) headers.delete(name32);
	return headers;
}
var MAX_DOWNLOAD_REDIRECTS = 10;
var REDIRECT_STATUS_CODES = /* @__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
async function getValidatedFetch(customFetch) {
	return customFetch == null || customFetch === globalThis.fetch ? await getDefaultDownloadFetch() : customFetch;
}
async function fetchWithValidatedRedirects({ url, headers, abortSignal, maxRedirects = MAX_DOWNLOAD_REDIRECTS, fetch: customFetch, trustedOrigin }) {
	var _a32;
	let currentHeaders = headers === void 0 ? void 0 : sanitizeRequestHeaders(headers);
	const perHopInit = (redirect) => {
		const init = {
			signal: abortSignal,
			redirect
		};
		if (currentHeaders !== void 0) init.headers = new Headers(currentHeaders);
		return init;
	};
	let currentUrl = url;
	for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount++) {
		const isTrustedHop = trustedOrigin !== void 0 && isSameOrigin(currentUrl, trustedOrigin);
		if (!isTrustedHop) validateDownloadUrl(currentUrl);
		const fetch = isTrustedHop && customFetch != null ? customFetch : isTrustedHop ? globalThis.fetch : await getValidatedFetch(customFetch);
		const response = await fetch(currentUrl, perHopInit("manual"));
		if (response.type === "opaqueredirect") {
			if (!isBrowserRuntime()) throw new DownloadError({
				url,
				message: `Redirect from ${currentUrl} could not be validated and was blocked`
			});
			return await fetch(currentUrl, perHopInit("follow"));
		}
		const location = (_a32 = response.headers) == null ? void 0 : _a32.get("location");
		if (REDIRECT_STATUS_CODES.has(response.status) && location) {
			await cancelResponseBody(response);
			const nextUrl = new URL(location, currentUrl).toString();
			if (currentHeaders !== void 0 && !isSameOrigin(nextUrl, currentUrl)) {
				const userAgent = currentHeaders.get("user-agent");
				currentHeaders = new Headers(userAgent == null ? void 0 : { "user-agent": userAgent });
			}
			currentUrl = nextUrl;
			continue;
		}
		return response;
	}
	throw new DownloadError({
		url,
		message: `Too many redirects (max ${maxRedirects})`
	});
}
var DEFAULT_MAX_DOWNLOAD_SIZE = 2147483648;
async function readResponseWithSizeLimit({ response, url, maxBytes = DEFAULT_MAX_DOWNLOAD_SIZE }) {
	const contentLength = response.headers.get("content-length");
	if (contentLength != null) {
		const length = parseInt(contentLength, 10);
		if (!isNaN(length) && length > maxBytes) {
			await cancelResponseBody(response);
			throw new DownloadError({
				url,
				message: `Download of ${url} exceeded maximum size of ${maxBytes} bytes (Content-Length: ${length}).`
			});
		}
	}
	const body = response.body;
	if (body == null) return /* @__PURE__ */ new Uint8Array(0);
	const reader = body.getReader();
	const chunks = [];
	let totalBytes = 0;
	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			totalBytes += value.length;
			if (totalBytes > maxBytes) throw new DownloadError({
				url,
				message: `Download of ${url} exceeded maximum size of ${maxBytes} bytes.`
			});
			chunks.push(value);
		}
	} finally {
		try {
			await reader.cancel();
		} catch (e) {} finally {
			reader.releaseLock();
		}
	}
	const result = new Uint8Array(totalBytes);
	let offset = 0;
	for (const chunk of chunks) {
		result.set(chunk, offset);
		offset += chunk.length;
	}
	return result;
}
var createIdGenerator = ({ prefix, size = 16, alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", separator = "-" } = {}) => {
	const generator = () => {
		const alphabetLength = alphabet.length;
		const chars = new Array(size);
		for (let i = 0; i < size; i++) chars[i] = alphabet[Math.random() * alphabetLength | 0];
		return chars.join("");
	};
	if (prefix == null) return generator;
	if (alphabet.includes(separator)) throw new InvalidArgumentError({
		argument: "separator",
		message: `The separator "${separator}" must not be part of the alphabet "${alphabet}".`
	});
	return () => `${prefix}${separator}${generator()}`;
};
var generateId = createIdGenerator();
var getOriginalFetch2 = () => globalThis.fetch;
var getFromApi = async ({ url, headers = {}, successfulResponseHandler, failedResponseHandler, abortSignal, fetch, validateUrl, credentialedOrigin, trustedOrigin }) => {
	try {
		const requestFetch = fetch != null ? fetch : getOriginalFetch2();
		const requestHeaders = withUserAgentSuffix(credentialedOrigin !== void 0 && !isSameOrigin(url, credentialedOrigin) ? {} : headers, `ai-sdk/provider-utils/${VERSION}`, getRuntimeEnvironmentUserAgent());
		const response = validateUrl ? await fetchWithValidatedRedirects({
			url,
			headers: requestHeaders,
			abortSignal,
			fetch,
			trustedOrigin
		}) : await requestFetch(url, {
			method: "GET",
			headers: requestHeaders,
			signal: abortSignal
		});
		const responseHeaders = extractResponseHeaders(response);
		if (!response.ok) {
			let errorInformation;
			try {
				errorInformation = await failedResponseHandler({
					response,
					url,
					requestBodyValues: {}
				});
			} catch (error) {
				if (isAbortError(error) || APICallError.isInstance(error)) throw error;
				throw new APICallError({
					message: "Failed to process error response",
					cause: error,
					statusCode: response.status,
					url,
					responseHeaders,
					requestBodyValues: {}
				});
			}
			throw errorInformation.value;
		}
		try {
			return await successfulResponseHandler({
				response,
				url,
				requestBodyValues: {}
			});
		} catch (error) {
			if (error instanceof Error) {
				if (isAbortError(error) || APICallError.isInstance(error)) throw error;
			}
			throw new APICallError({
				message: "Failed to process successful response",
				cause: error,
				statusCode: response.status,
				url,
				responseHeaders,
				requestBodyValues: {}
			});
		}
	} catch (error) {
		throw handleFetchError({
			error,
			url,
			requestBodyValues: {}
		});
	}
};
function loadApiKey({ apiKey, environmentVariableName, apiKeyParameterName = "apiKey", description }) {
	if (typeof apiKey === "string") return apiKey;
	if (apiKey != null) throw new LoadAPIKeyError({ message: `${description} API key must be a string.` });
	if (typeof process === "undefined") throw new LoadAPIKeyError({ message: `${description} API key is missing. Pass it using the '${apiKeyParameterName}' parameter. Environment variables are not supported in this environment.` });
	apiKey = process.env[environmentVariableName];
	if (apiKey == null) throw new LoadAPIKeyError({ message: `${description} API key is missing. Pass it using the '${apiKeyParameterName}' parameter or the ${environmentVariableName} environment variable.` });
	if (typeof apiKey !== "string") throw new LoadAPIKeyError({ message: `${description} API key must be a string. The value of the ${environmentVariableName} environment variable is not a string.` });
	return apiKey;
}
var suspectProtoRx = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
function _parse(text) {
	const obj = JSON.parse(text);
	if (obj === null || typeof obj !== "object") return obj;
	if (suspectProtoRx.test(text) === false && suspectConstructorRx.test(text) === false) return obj;
	return filter(obj);
}
function filter(obj) {
	let next = [obj];
	while (next.length) {
		const nodes = next;
		next = [];
		for (const node of nodes) {
			if (Object.prototype.hasOwnProperty.call(node, "__proto__")) throw new SyntaxError("Object contains forbidden prototype property");
			if (Object.prototype.hasOwnProperty.call(node, "constructor") && node.constructor !== null && typeof node.constructor === "object" && Object.prototype.hasOwnProperty.call(node.constructor, "prototype")) throw new SyntaxError("Object contains forbidden prototype property");
			for (const key in node) {
				const value = node[key];
				if (value && typeof value === "object") next.push(value);
			}
		}
	}
	return obj;
}
function secureJsonParse(text) {
	const { stackTraceLimit } = Error;
	try {
		Error.stackTraceLimit = 0;
	} catch (e) {
		return _parse(text);
	}
	try {
		return _parse(text);
	} finally {
		Error.stackTraceLimit = stackTraceLimit;
	}
}
function addAdditionalPropertiesToJsonSchema(jsonSchema2) {
	if (jsonSchema2.type === "object" || Array.isArray(jsonSchema2.type) && jsonSchema2.type.includes("object")) {
		const { additionalProperties } = jsonSchema2;
		jsonSchema2.additionalProperties = additionalProperties != null && typeof additionalProperties !== "boolean" ? visit(additionalProperties) : false;
		const { properties } = jsonSchema2;
		if (properties != null) for (const key of Object.keys(properties)) properties[key] = visit(properties[key]);
	}
	if (jsonSchema2.items != null) jsonSchema2.items = Array.isArray(jsonSchema2.items) ? jsonSchema2.items.map(visit) : visit(jsonSchema2.items);
	if (jsonSchema2.anyOf != null) jsonSchema2.anyOf = jsonSchema2.anyOf.map(visit);
	if (jsonSchema2.allOf != null) jsonSchema2.allOf = jsonSchema2.allOf.map(visit);
	if (jsonSchema2.oneOf != null) jsonSchema2.oneOf = jsonSchema2.oneOf.map(visit);
	const { definitions } = jsonSchema2;
	if (definitions != null) for (const key of Object.keys(definitions)) definitions[key] = visit(definitions[key]);
	return jsonSchema2;
}
function visit(def) {
	if (typeof def === "boolean") return def;
	return addAdditionalPropertiesToJsonSchema(def);
}
var ignoreOverride = /* @__PURE__ */ Symbol("Let zodToJsonSchema decide on which parser to use");
var defaultOptions = {
	name: void 0,
	$refStrategy: "root",
	basePath: ["#"],
	effectStrategy: "input",
	pipeStrategy: "all",
	dateStrategy: "format:date-time",
	mapStrategy: "entries",
	removeAdditionalStrategy: "passthrough",
	allowedAdditionalProperties: true,
	rejectedAdditionalProperties: false,
	definitionPath: "definitions",
	strictUnions: false,
	definitions: {},
	errorMessages: false,
	patternStrategy: "escape",
	applyRegexFlags: false,
	emailStrategy: "format:email",
	base64Strategy: "contentEncoding:base64",
	nameStrategy: "ref"
};
var getDefaultOptions = (options) => typeof options === "string" ? __spreadProps(__spreadValues({}, defaultOptions), { name: options }) : __spreadValues(__spreadValues({}, defaultOptions), options);
function parseAnyDef() {
	return {};
}
function parseArrayDef(def, refs) {
	var _a32, _b32, _c;
	const res = { type: "array" };
	if (((_a32 = def.type) == null ? void 0 : _a32._def) && ((_c = (_b32 = def.type) == null ? void 0 : _b32._def) == null ? void 0 : _c.typeName) !== "ZodAny") res.items = parseDef(def.type._def, __spreadProps(__spreadValues({}, refs), { currentPath: [...refs.currentPath, "items"] }));
	if (def.minLength) res.minItems = def.minLength.value;
	if (def.maxLength) res.maxItems = def.maxLength.value;
	if (def.exactLength) {
		res.minItems = def.exactLength.value;
		res.maxItems = def.exactLength.value;
	}
	return res;
}
function parseBigintDef(def) {
	const res = {
		type: "integer",
		format: "int64"
	};
	if (!def.checks) return res;
	for (const check of def.checks) switch (check.kind) {
		case "min":
			if (check.inclusive) res.minimum = check.value;
			else res.exclusiveMinimum = check.value;
			break;
		case "max":
			if (check.inclusive) res.maximum = check.value;
			else res.exclusiveMaximum = check.value;
			break;
		case "multipleOf": res.multipleOf = check.value;
	}
	return res;
}
function parseBooleanDef() {
	return { type: "boolean" };
}
function parseBrandedDef(_def, refs) {
	return parseDef(_def.type._def, refs);
}
var parseCatchDef = (def, refs) => {
	return parseDef(def.innerType._def, refs);
};
function parseDateDef(def, refs, overrideDateStrategy) {
	const strategy = overrideDateStrategy != null ? overrideDateStrategy : refs.dateStrategy;
	if (Array.isArray(strategy)) return { anyOf: strategy.map((item) => parseDateDef(def, refs, item)) };
	switch (strategy) {
		case "string":
		case "format:date-time": return {
			type: "string",
			format: "date-time"
		};
		case "format:date": return {
			type: "string",
			format: "date"
		};
		case "integer": return integerDateParser(def);
	}
}
var integerDateParser = (def) => {
	const res = {
		type: "integer",
		format: "unix-time"
	};
	for (const check of def.checks) switch (check.kind) {
		case "min":
			res.minimum = check.value;
			break;
		case "max": res.maximum = check.value;
	}
	return res;
};
function parseDefaultDef(_def, refs) {
	return __spreadProps(__spreadValues({}, parseDef(_def.innerType._def, refs)), { default: _def.defaultValue() });
}
function parseEffectsDef(_def, refs) {
	return refs.effectStrategy === "input" ? parseDef(_def.schema._def, refs) : parseAnyDef();
}
function parseEnumDef(def) {
	return {
		type: "string",
		enum: Array.from(def.values)
	};
}
var isJsonSchema7AllOfType = (type) => {
	if ("type" in type && type.type === "string") return false;
	return "allOf" in type;
};
function parseIntersectionDef(def, refs) {
	const allOf = [parseDef(def.left._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"allOf",
		"0"
	] })), parseDef(def.right._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"allOf",
		"1"
	] }))].filter((x) => !!x);
	const mergedAllOf = [];
	allOf.forEach((schema) => {
		if (isJsonSchema7AllOfType(schema)) mergedAllOf.push(...schema.allOf);
		else {
			let nestedSchema = schema;
			if ("additionalProperties" in schema && schema.additionalProperties === false) {
				const _a18 = schema, { additionalProperties: _additionalProperties } = _a18;
				nestedSchema = __objRest(_a18, ["additionalProperties"]);
			}
			mergedAllOf.push(nestedSchema);
		}
	});
	return mergedAllOf.length ? { allOf: mergedAllOf } : void 0;
}
function parseLiteralDef(def) {
	const parsedType = typeof def.value;
	if (parsedType !== "bigint" && parsedType !== "number" && parsedType !== "boolean" && parsedType !== "string") return { type: Array.isArray(def.value) ? "array" : "object" };
	return {
		type: parsedType === "bigint" ? "integer" : parsedType,
		const: def.value
	};
}
var emojiRegex = void 0;
var zodPatterns = {
	/**
	* `c` was changed to `[cC]` to replicate /i flag
	*/
	cuid: /^[cC][^\s-]{8,}$/,
	cuid2: /^[0-9a-z]+$/,
	ulid: /^[0-9A-HJKMNP-TV-Z]{26}$/,
	/**
	* `a-z` was added to replicate /i flag
	*/
	email: /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
	/**
	* Constructed a valid Unicode RegExp
	*
	* Lazily instantiate since this type of regex isn't supported
	* in all envs (e.g. React Native).
	*
	* See:
	* https://github.com/colinhacks/zod/issues/2433
	* Fix in Zod:
	* https://github.com/colinhacks/zod/commit/9340fd51e48576a75adc919bff65dbc4a5d4c99b
	*/
	emoji: () => {
		if (emojiRegex === void 0) emojiRegex = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
		return emojiRegex;
	},
	/**
	* Unused
	*/
	uuid: /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/,
	/**
	* Unused
	*/
	ipv4: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
	ipv4Cidr: /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
	/**
	* Unused
	*/
	ipv6: /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1,4}|(((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2}))\.){3}((25[0-5])|(2[0-4][0-9])|(1[0-9]{2})|([0-9]{1,2})))$/,
	ipv6Cidr: /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
	base64: /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
	base64url: /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
	nanoid: /^[a-zA-Z0-9_-]{21}$/,
	jwt: /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/
};
function parseStringDef(def, refs) {
	const res = { type: "string" };
	if (def.checks) for (const check of def.checks) switch (check.kind) {
		case "min":
			res.minLength = typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value;
			break;
		case "max":
			res.maxLength = typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value;
			break;
		case "email":
			switch (refs.emailStrategy) {
				case "format:email":
					addFormat(res, "email", check.message, refs);
					break;
				case "format:idn-email":
					addFormat(res, "idn-email", check.message, refs);
					break;
				case "pattern:zod": addPattern(res, zodPatterns.email, check.message, refs);
			}
			break;
		case "url":
			addFormat(res, "uri", check.message, refs);
			break;
		case "uuid":
			addFormat(res, "uuid", check.message, refs);
			break;
		case "regex":
			addPattern(res, check.regex, check.message, refs);
			break;
		case "cuid":
			addPattern(res, zodPatterns.cuid, check.message, refs);
			break;
		case "cuid2":
			addPattern(res, zodPatterns.cuid2, check.message, refs);
			break;
		case "startsWith":
			addPattern(res, RegExp(`^${escapeLiteralCheckValue(check.value, refs)}`), check.message, refs);
			break;
		case "endsWith":
			addPattern(res, RegExp(`${escapeLiteralCheckValue(check.value, refs)}$`), check.message, refs);
			break;
		case "datetime":
			addFormat(res, "date-time", check.message, refs);
			break;
		case "date":
			addFormat(res, "date", check.message, refs);
			break;
		case "time":
			addFormat(res, "time", check.message, refs);
			break;
		case "duration":
			addFormat(res, "duration", check.message, refs);
			break;
		case "length":
			res.minLength = typeof res.minLength === "number" ? Math.max(res.minLength, check.value) : check.value;
			res.maxLength = typeof res.maxLength === "number" ? Math.min(res.maxLength, check.value) : check.value;
			break;
		case "includes":
			addPattern(res, RegExp(escapeLiteralCheckValue(check.value, refs)), check.message, refs);
			break;
		case "ip":
			if (check.version !== "v6") addFormat(res, "ipv4", check.message, refs);
			if (check.version !== "v4") addFormat(res, "ipv6", check.message, refs);
			break;
		case "base64url":
			addPattern(res, zodPatterns.base64url, check.message, refs);
			break;
		case "jwt":
			addPattern(res, zodPatterns.jwt, check.message, refs);
			break;
		case "cidr":
			if (check.version !== "v6") addPattern(res, zodPatterns.ipv4Cidr, check.message, refs);
			if (check.version !== "v4") addPattern(res, zodPatterns.ipv6Cidr, check.message, refs);
			break;
		case "emoji":
			addPattern(res, zodPatterns.emoji(), check.message, refs);
			break;
		case "ulid":
			addPattern(res, zodPatterns.ulid, check.message, refs);
			break;
		case "base64":
			switch (refs.base64Strategy) {
				case "format:binary":
					addFormat(res, "binary", check.message, refs);
					break;
				case "contentEncoding:base64":
					res.contentEncoding = "base64";
					break;
				case "pattern:zod": addPattern(res, zodPatterns.base64, check.message, refs);
			}
			break;
		case "nanoid": addPattern(res, zodPatterns.nanoid, check.message, refs);
	}
	return res;
}
function escapeLiteralCheckValue(literal, refs) {
	return refs.patternStrategy === "escape" ? escapeNonAlphaNumeric(literal) : literal;
}
var ALPHA_NUMERIC = /* @__PURE__ */ new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function escapeNonAlphaNumeric(source) {
	let result = "";
	for (let i = 0; i < source.length; i++) {
		if (!ALPHA_NUMERIC.has(source[i])) result += "\\";
		result += source[i];
	}
	return result;
}
function addFormat(schema, value, message, refs) {
	var _a32;
	if (schema.format || ((_a32 = schema.anyOf) == null ? void 0 : _a32.some((x) => x.format))) {
		if (!schema.anyOf) schema.anyOf = [];
		if (schema.format) {
			schema.anyOf.push({ format: schema.format });
			delete schema.format;
		}
		schema.anyOf.push(__spreadValues({ format: value }, message && refs.errorMessages && { errorMessage: { format: message } }));
	} else schema.format = value;
}
function addPattern(schema, regex, message, refs) {
	var _a32;
	if (schema.pattern || ((_a32 = schema.allOf) == null ? void 0 : _a32.some((x) => x.pattern))) {
		if (!schema.allOf) schema.allOf = [];
		if (schema.pattern) {
			schema.allOf.push({ pattern: schema.pattern });
			delete schema.pattern;
		}
		schema.allOf.push(__spreadValues({ pattern: stringifyRegExpWithFlags(regex, refs) }, message && refs.errorMessages && { errorMessage: { pattern: message } }));
	} else schema.pattern = stringifyRegExpWithFlags(regex, refs);
}
function stringifyRegExpWithFlags(regex, refs) {
	var _a32;
	if (!refs.applyRegexFlags || !regex.flags) return regex.source;
	const flags = {
		i: regex.flags.includes("i"),
		m: regex.flags.includes("m"),
		s: regex.flags.includes("s")
	};
	const source = flags.i ? regex.source.toLowerCase() : regex.source;
	let pattern = "";
	let isEscaped = false;
	let inCharGroup = false;
	let inCharRange = false;
	for (let i = 0; i < source.length; i++) {
		if (isEscaped) {
			pattern += source[i];
			isEscaped = false;
			continue;
		}
		if (flags.i) {
			if (inCharGroup) {
				if (source[i].match(/[a-z]/)) {
					if (inCharRange) {
						pattern += source[i];
						pattern += `${source[i - 2]}-${source[i]}`.toUpperCase();
						inCharRange = false;
					} else if (source[i + 1] === "-" && ((_a32 = source[i + 2]) == null ? void 0 : _a32.match(/[a-z]/))) {
						pattern += source[i];
						inCharRange = true;
					} else pattern += `${source[i]}${source[i].toUpperCase()}`;
					continue;
				}
			} else if (source[i].match(/[a-z]/)) {
				pattern += `[${source[i]}${source[i].toUpperCase()}]`;
				continue;
			}
		}
		if (flags.m) {
			if (source[i] === "^") {
				pattern += `(^|(?<=[\r
]))`;
				continue;
			} else if (source[i] === "$") {
				pattern += `($|(?=[\r
]))`;
				continue;
			}
		}
		if (flags.s && source[i] === ".") {
			pattern += inCharGroup ? `${source[i]}\r
` : `[${source[i]}\r
]`;
			continue;
		}
		pattern += source[i];
		if (source[i] === "\\") isEscaped = true;
		else if (inCharGroup && source[i] === "]") inCharGroup = false;
		else if (!inCharGroup && source[i] === "[") inCharGroup = true;
	}
	try {
		new RegExp(pattern);
	} catch (e) {
		console.warn(`Could not convert regex pattern at ${refs.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`);
		return regex.source;
	}
	return pattern;
}
function parseRecordDef(def, refs) {
	var _a32, _b32, _c, _d, _e, _f;
	const schema = {
		type: "object",
		additionalProperties: (_a32 = parseDef(def.valueType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [...refs.currentPath, "additionalProperties"] }))) != null ? _a32 : refs.allowedAdditionalProperties
	};
	if (((_b32 = def.keyType) == null ? void 0 : _b32._def.typeName) === "ZodString" && ((_c = def.keyType._def.checks) == null ? void 0 : _c.length)) {
		const _a18 = parseStringDef(def.keyType._def, refs), { type: _type } = _a18, keyType = __objRest(_a18, ["type"]);
		return __spreadProps(__spreadValues({}, schema), { propertyNames: keyType });
	} else if (((_d = def.keyType) == null ? void 0 : _d._def.typeName) === "ZodEnum") return __spreadProps(__spreadValues({}, schema), { propertyNames: { enum: def.keyType._def.values } });
	else if (((_e = def.keyType) == null ? void 0 : _e._def.typeName) === "ZodBranded" && def.keyType._def.type._def.typeName === "ZodString" && ((_f = def.keyType._def.type._def.checks) == null ? void 0 : _f.length)) {
		const _b18 = parseBrandedDef(def.keyType._def, refs), { type: _type } = _b18, keyType = __objRest(_b18, ["type"]);
		return __spreadProps(__spreadValues({}, schema), { propertyNames: keyType });
	}
	return schema;
}
function parseMapDef(def, refs) {
	if (refs.mapStrategy === "record") return parseRecordDef(def, refs);
	return {
		type: "array",
		maxItems: 125,
		items: {
			type: "array",
			items: [parseDef(def.keyType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
				...refs.currentPath,
				"items",
				"items",
				"0"
			] })) || parseAnyDef(), parseDef(def.valueType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
				...refs.currentPath,
				"items",
				"items",
				"1"
			] })) || parseAnyDef()],
			minItems: 2,
			maxItems: 2
		}
	};
}
function parseNativeEnumDef(def) {
	const object = def.values;
	const actualValues = Object.keys(def.values).filter((key) => {
		return typeof object[object[key]] !== "number";
	}).map((key) => object[key]);
	const parsedTypes = Array.from(new Set(actualValues.map((values) => typeof values)));
	return {
		type: parsedTypes.length === 1 ? parsedTypes[0] === "string" ? "string" : "number" : ["string", "number"],
		enum: actualValues
	};
}
function parseNeverDef() {
	return { not: parseAnyDef() };
}
function parseNullDef() {
	return { type: "null" };
}
var primitiveMappings = {
	ZodString: "string",
	ZodNumber: "number",
	ZodBigInt: "integer",
	ZodBoolean: "boolean",
	ZodNull: "null"
};
function parseUnionDef(def, refs) {
	const options = def.options instanceof Map ? Array.from(def.options.values()) : def.options;
	if (options.every((x) => x._def.typeName in primitiveMappings && (!x._def.checks || !x._def.checks.length))) {
		const types = options.reduce((types2, x) => {
			const type = primitiveMappings[x._def.typeName];
			return type && !types2.includes(type) ? [...types2, type] : types2;
		}, []);
		return { type: types.length > 1 ? types : types[0] };
	} else if (options.every((x) => x._def.typeName === "ZodLiteral" && !x.description)) {
		const types = options.reduce((acc, x) => {
			const type = typeof x._def.value;
			switch (type) {
				case "string":
				case "number":
				case "boolean": return [...acc, type];
				case "bigint": return [...acc, "integer"];
				case "object": if (x._def.value === null) return [...acc, "null"];
				default: return acc;
			}
		}, []);
		if (types.length === options.length) {
			const uniqueTypes = types.filter((x, i, a) => a.indexOf(x) === i);
			return {
				type: uniqueTypes.length > 1 ? uniqueTypes : uniqueTypes[0],
				enum: options.reduce((acc, x) => {
					return acc.includes(x._def.value) ? acc : [...acc, x._def.value];
				}, [])
			};
		}
	} else if (options.every((x) => x._def.typeName === "ZodEnum")) return {
		type: "string",
		enum: options.reduce((acc, x) => [...acc, ...x._def.values.filter((x2) => !acc.includes(x2))], [])
	};
	return asAnyOf(def, refs);
}
var asAnyOf = (def, refs) => {
	const anyOf = (def.options instanceof Map ? Array.from(def.options.values()) : def.options).map((x, i) => parseDef(x._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"anyOf",
		`${i}`
	] }))).filter((x) => !!x && (!refs.strictUnions || typeof x === "object" && Object.keys(x).length > 0));
	return anyOf.length ? { anyOf } : void 0;
};
function parseNullableDef(def, refs) {
	if ([
		"ZodString",
		"ZodNumber",
		"ZodBigInt",
		"ZodBoolean",
		"ZodNull"
	].includes(def.innerType._def.typeName) && (!def.innerType._def.checks || !def.innerType._def.checks.length)) return { type: [primitiveMappings[def.innerType._def.typeName], "null"] };
	const base = parseDef(def.innerType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"anyOf",
		"0"
	] }));
	return base && { anyOf: [base, { type: "null" }] };
}
function parseNumberDef(def) {
	const res = { type: "number" };
	if (!def.checks) return res;
	for (const check of def.checks) switch (check.kind) {
		case "int":
			res.type = "integer";
			break;
		case "min":
			if (check.inclusive) res.minimum = check.value;
			else res.exclusiveMinimum = check.value;
			break;
		case "max":
			if (check.inclusive) res.maximum = check.value;
			else res.exclusiveMaximum = check.value;
			break;
		case "multipleOf": res.multipleOf = check.value;
	}
	return res;
}
function parseObjectDef(def, refs) {
	const result = {
		type: "object",
		properties: {}
	};
	const required = [];
	const shape = def.shape();
	for (const propName in shape) {
		let propDef = shape[propName];
		if (propDef === void 0 || propDef._def === void 0) continue;
		const propOptional = safeIsOptional(propDef);
		const parsedDef = parseDef(propDef._def, __spreadProps(__spreadValues({}, refs), {
			currentPath: [
				...refs.currentPath,
				"properties",
				propName
			],
			propertyPath: [
				...refs.currentPath,
				"properties",
				propName
			]
		}));
		if (parsedDef === void 0) continue;
		result.properties[propName] = parsedDef;
		if (!propOptional) required.push(propName);
	}
	if (required.length) result.required = required;
	const additionalProperties = decideAdditionalProperties(def, refs);
	if (additionalProperties !== void 0) result.additionalProperties = additionalProperties;
	return result;
}
function decideAdditionalProperties(def, refs) {
	if (def.catchall._def.typeName !== "ZodNever") return parseDef(def.catchall._def, __spreadProps(__spreadValues({}, refs), { currentPath: [...refs.currentPath, "additionalProperties"] }));
	switch (def.unknownKeys) {
		case "passthrough": return refs.allowedAdditionalProperties;
		case "strict": return refs.rejectedAdditionalProperties;
		case "strip": return refs.removeAdditionalStrategy === "strict" ? refs.allowedAdditionalProperties : refs.rejectedAdditionalProperties;
	}
}
function safeIsOptional(schema) {
	try {
		return schema.isOptional();
	} catch (e) {
		return true;
	}
}
var parseOptionalDef = (def, refs) => {
	var _a32;
	if (refs.currentPath.toString() === ((_a32 = refs.propertyPath) == null ? void 0 : _a32.toString())) return parseDef(def.innerType._def, refs);
	const innerSchema = parseDef(def.innerType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"anyOf",
		"1"
	] }));
	return innerSchema ? { anyOf: [{ not: parseAnyDef() }, innerSchema] } : parseAnyDef();
};
var parsePipelineDef = (def, refs) => {
	if (refs.pipeStrategy === "input") return parseDef(def.in._def, refs);
	else if (refs.pipeStrategy === "output") return parseDef(def.out._def, refs);
	const inputSchema = parseDef(def.in._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"allOf",
		"0"
	] }));
	return { allOf: [inputSchema, parseDef(def.out._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.currentPath,
		"allOf",
		inputSchema ? "1" : "0"
	] }))].filter((schema) => schema !== void 0) };
};
function parsePromiseDef(def, refs) {
	return parseDef(def.type._def, refs);
}
function parseSetDef(def, refs) {
	const schema = {
		type: "array",
		uniqueItems: true,
		items: parseDef(def.valueType._def, __spreadProps(__spreadValues({}, refs), { currentPath: [...refs.currentPath, "items"] }))
	};
	if (def.minSize) schema.minItems = def.minSize.value;
	if (def.maxSize) schema.maxItems = def.maxSize.value;
	return schema;
}
function parseTupleDef(def, refs) {
	if (def.rest) return {
		type: "array",
		minItems: def.items.length,
		items: def.items.map((x, i) => parseDef(x._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
			...refs.currentPath,
			"items",
			`${i}`
		] }))).reduce((acc, x) => x === void 0 ? acc : [...acc, x], []),
		additionalItems: parseDef(def.rest._def, __spreadProps(__spreadValues({}, refs), { currentPath: [...refs.currentPath, "additionalItems"] }))
	};
	else return {
		type: "array",
		minItems: def.items.length,
		maxItems: def.items.length,
		items: def.items.map((x, i) => parseDef(x._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
			...refs.currentPath,
			"items",
			`${i}`
		] }))).reduce((acc, x) => x === void 0 ? acc : [...acc, x], [])
	};
}
function parseUndefinedDef() {
	return { not: parseAnyDef() };
}
function parseUnknownDef() {
	return parseAnyDef();
}
var parseReadonlyDef = (def, refs) => {
	return parseDef(def.innerType._def, refs);
};
var selectParser = (def, typeName, refs) => {
	switch (typeName) {
		case "ZodString": return parseStringDef(def, refs);
		case "ZodNumber": return parseNumberDef(def);
		case "ZodObject": return parseObjectDef(def, refs);
		case "ZodBigInt": return parseBigintDef(def);
		case "ZodBoolean": return parseBooleanDef();
		case "ZodDate": return parseDateDef(def, refs);
		case "ZodUndefined": return parseUndefinedDef();
		case "ZodNull": return parseNullDef();
		case "ZodArray": return parseArrayDef(def, refs);
		case "ZodUnion":
		case "ZodDiscriminatedUnion": return parseUnionDef(def, refs);
		case "ZodIntersection": return parseIntersectionDef(def, refs);
		case "ZodTuple": return parseTupleDef(def, refs);
		case "ZodRecord": return parseRecordDef(def, refs);
		case "ZodLiteral": return parseLiteralDef(def);
		case "ZodEnum": return parseEnumDef(def);
		case "ZodNativeEnum": return parseNativeEnumDef(def);
		case "ZodNullable": return parseNullableDef(def, refs);
		case "ZodOptional": return parseOptionalDef(def, refs);
		case "ZodMap": return parseMapDef(def, refs);
		case "ZodSet": return parseSetDef(def, refs);
		case "ZodLazy": return () => def.getter()._def;
		case "ZodPromise": return parsePromiseDef(def, refs);
		case "ZodNaN":
		case "ZodNever": return parseNeverDef();
		case "ZodEffects": return parseEffectsDef(def, refs);
		case "ZodAny": return parseAnyDef();
		case "ZodUnknown": return parseUnknownDef();
		case "ZodDefault": return parseDefaultDef(def, refs);
		case "ZodBranded": return parseBrandedDef(def, refs);
		case "ZodReadonly": return parseReadonlyDef(def, refs);
		case "ZodCatch": return parseCatchDef(def, refs);
		case "ZodPipeline": return parsePipelineDef(def, refs);
		case "ZodFunction":
		case "ZodVoid":
		case "ZodSymbol": return;
		default: return /* @__PURE__ */ ((_) => void 0)(typeName);
	}
};
var getRelativePath = (pathA, pathB) => {
	let i = 0;
	for (; i < pathA.length && i < pathB.length; i++) if (pathA[i] !== pathB[i]) break;
	return [(pathA.length - i).toString(), ...pathB.slice(i)].join("/");
};
function parseDef(def, refs, forceResolution = false) {
	var _a32;
	const seenItem = refs.seen.get(def);
	if (refs.override) {
		const overrideResult = (_a32 = refs.override) == null ? void 0 : _a32.call(refs, def, refs, seenItem, forceResolution);
		if (overrideResult !== ignoreOverride) return overrideResult;
	}
	if (seenItem && !forceResolution) {
		const seenSchema = get$ref(seenItem, refs);
		if (seenSchema !== void 0) return seenSchema;
	}
	const newItem = {
		def,
		path: refs.currentPath,
		jsonSchema: void 0
	};
	refs.seen.set(def, newItem);
	const jsonSchemaOrGetter = selectParser(def, def.typeName, refs);
	const jsonSchema2 = typeof jsonSchemaOrGetter === "function" ? parseDef(jsonSchemaOrGetter(), refs) : jsonSchemaOrGetter;
	if (jsonSchema2) addMeta(def, refs, jsonSchema2);
	if (refs.postProcess) {
		const postProcessResult = refs.postProcess(jsonSchema2, def, refs);
		newItem.jsonSchema = jsonSchema2;
		return postProcessResult;
	}
	newItem.jsonSchema = jsonSchema2;
	return jsonSchema2;
}
var get$ref = (item, refs) => {
	switch (refs.$refStrategy) {
		case "root": return { $ref: item.path.join("/") };
		case "relative": return { $ref: getRelativePath(refs.currentPath, item.path) };
		case "none":
		case "seen":
			if (item.path.length < refs.currentPath.length && item.path.every((value, index) => refs.currentPath[index] === value)) {
				console.warn(`Recursive reference detected at ${refs.currentPath.join("/")}! Defaulting to any`);
				return parseAnyDef();
			}
			return refs.$refStrategy === "seen" ? parseAnyDef() : void 0;
	}
};
var addMeta = (def, refs, jsonSchema2) => {
	if (def.description) jsonSchema2.description = def.description;
	return jsonSchema2;
};
var getRefs = (options) => {
	const _options = getDefaultOptions(options);
	const currentPath = _options.name !== void 0 ? [
		..._options.basePath,
		_options.definitionPath,
		_options.name
	] : _options.basePath;
	return __spreadProps(__spreadValues({}, _options), {
		currentPath,
		propertyPath: void 0,
		seen: new Map(Object.entries(_options.definitions).map(([name32, def]) => [def._def, {
			def: def._def,
			path: [
				..._options.basePath,
				_options.definitionPath,
				name32
			],
			jsonSchema: void 0
		}]))
	});
};
var zod3ToJsonSchema = (schema, options) => {
	var _a32;
	const refs = getRefs(options);
	let definitions = typeof options === "object" && options.definitions ? Object.entries(options.definitions).reduce((acc, [name42, schema2]) => {
		var _a42;
		return __spreadProps(__spreadValues({}, acc), { [name42]: (_a42 = parseDef(schema2._def, __spreadProps(__spreadValues({}, refs), { currentPath: [
			...refs.basePath,
			refs.definitionPath,
			name42
		] }), true)) != null ? _a42 : parseAnyDef() });
	}, {}) : void 0;
	const name32 = typeof options === "string" ? options : (options == null ? void 0 : options.nameStrategy) === "title" ? void 0 : options == null ? void 0 : options.name;
	const main = (_a32 = parseDef(schema._def, name32 === void 0 ? refs : __spreadProps(__spreadValues({}, refs), { currentPath: [
		...refs.basePath,
		refs.definitionPath,
		name32
	] }), false)) != null ? _a32 : parseAnyDef();
	const title = typeof options === "object" && options.name !== void 0 && options.nameStrategy === "title" ? options.name : void 0;
	if (title !== void 0) main.title = title;
	const combined = name32 === void 0 ? definitions ? __spreadProps(__spreadValues({}, main), { [refs.definitionPath]: definitions }) : main : {
		$ref: [
			...refs.$refStrategy === "relative" ? [] : refs.basePath,
			refs.definitionPath,
			name32
		].join("/"),
		[refs.definitionPath]: __spreadProps(__spreadValues({}, definitions), { [name32]: main })
	};
	combined.$schema = "http://json-schema.org/draft-07/schema#";
	return combined;
};
var schemaSymbol = /* @__PURE__ */ Symbol.for("vercel.ai.schema");
function jsonSchema(jsonSchema2, { validate } = {}) {
	return {
		[schemaSymbol]: true,
		_type: void 0,
		get jsonSchema() {
			if (typeof jsonSchema2 === "function") jsonSchema2 = jsonSchema2();
			return jsonSchema2;
		},
		validate
	};
}
function isSchema(value) {
	return typeof value === "object" && value !== null && schemaSymbol in value && value[schemaSymbol] === true && "jsonSchema" in value && "validate" in value;
}
function asSchema(schema) {
	return schema == null ? jsonSchema({
		type: "object",
		properties: {},
		additionalProperties: false
	}) : isSchema(schema) ? schema : "~standard" in schema ? schema["~standard"].vendor === "zod" ? zodSchema(schema) : standardSchema(schema) : schema();
}
function standardSchema(standardSchema2) {
	return jsonSchema(() => {
		if (!hasStandardJsonSchema(standardSchema2)) throw new Error(`Standard schema vendor '${standardSchema2["~standard"].vendor}' does not support JSON Schema conversion.`);
		return addAdditionalPropertiesToJsonSchema(standardSchema2["~standard"].jsonSchema.input({ target: "draft-07" }));
	}, { validate: async (value) => {
		const result = await standardSchema2["~standard"].validate(value);
		return "value" in result ? {
			success: true,
			value: result.value
		} : {
			success: false,
			error: new TypeValidationError({
				value,
				cause: result.issues
			})
		};
	} });
}
function hasStandardJsonSchema(schema) {
	return schema["~standard"].jsonSchema != null;
}
function zod3Schema(zodSchema2, options) {
	var _a32;
	const useReferences = (_a32 = options == null ? void 0 : options.useReferences) != null ? _a32 : false;
	return jsonSchema(() => zod3ToJsonSchema(zodSchema2, { $refStrategy: useReferences ? "root" : "none" }), { validate: async (value) => {
		const result = await zodSchema2.safeParseAsync(value);
		return result.success ? {
			success: true,
			value: result.data
		} : {
			success: false,
			error: result.error
		};
	} });
}
function zod4Schema(zodSchema2, options) {
	var _a32;
	const useReferences = (_a32 = options == null ? void 0 : options.useReferences) != null ? _a32 : false;
	return jsonSchema(() => addAdditionalPropertiesToJsonSchema(toJSONSchema(zodSchema2, {
		target: "draft-7",
		io: "input",
		reused: useReferences ? "ref" : "inline"
	})), { validate: async (value) => {
		const result = await safeParseAsync(zodSchema2, value);
		return result.success ? {
			success: true,
			value: result.data
		} : {
			success: false,
			error: result.error
		};
	} });
}
function isZod4Schema(zodSchema2) {
	return "_zod" in zodSchema2;
}
function zodSchema(zodSchema2, options) {
	if (isZod4Schema(zodSchema2)) return zod4Schema(zodSchema2, options);
	else return zod3Schema(zodSchema2, options);
}
async function validateTypes({ value, schema, context }) {
	const result = await safeValidateTypes({
		value,
		schema,
		context
	});
	if (!result.success) throw TypeValidationError.wrap({
		value,
		cause: result.error,
		context
	});
	return result.value;
}
async function safeValidateTypes({ value, schema, context }) {
	const actualSchema = asSchema(schema);
	try {
		if (actualSchema.validate == null) return {
			success: true,
			value,
			rawValue: value
		};
		const result = await actualSchema.validate(value);
		if (result.success) return {
			success: true,
			value: result.value,
			rawValue: value
		};
		return {
			success: false,
			error: TypeValidationError.wrap({
				value,
				cause: result.error,
				context
			}),
			rawValue: value
		};
	} catch (error) {
		return {
			success: false,
			error: TypeValidationError.wrap({
				value,
				cause: error,
				context
			}),
			rawValue: value
		};
	}
}
async function parseJSON({ text, schema }) {
	try {
		const value = secureJsonParse(text);
		if (schema == null) return value;
		return await validateTypes({
			value,
			schema
		});
	} catch (error) {
		if (JSONParseError.isInstance(error) || TypeValidationError.isInstance(error)) throw error;
		throw new JSONParseError({
			text,
			cause: error
		});
	}
}
async function safeParseJSON({ text, schema }) {
	try {
		const value = secureJsonParse(text);
		if (schema == null) return {
			success: true,
			value,
			rawValue: value
		};
		return await safeValidateTypes({
			value,
			schema
		});
	} catch (error) {
		return {
			success: false,
			error: JSONParseError.isInstance(error) ? error : new JSONParseError({
				text,
				cause: error
			}),
			rawValue: void 0
		};
	}
}
function isParsableJson(input) {
	try {
		secureJsonParse(input);
		return true;
	} catch (e) {
		return false;
	}
}
function parseJsonEventStream({ stream, schema }) {
	return stream.pipeThrough(new TextDecoderStream()).pipeThrough(new EventSourceParserStream()).pipeThrough(new TransformStream({ async transform({ data }, controller) {
		if (data === "[DONE]") return;
		controller.enqueue(await safeParseJSON({
			text: data,
			schema
		}));
	} }));
}
async function parseProviderOptions({ provider, providerOptions, schema }) {
	if ((providerOptions == null ? void 0 : providerOptions[provider]) == null) return;
	const parsedProviderOptions = await safeValidateTypes({
		value: providerOptions[provider],
		schema
	});
	if (!parsedProviderOptions.success) throw new InvalidArgumentError({
		argument: "providerOptions",
		message: `invalid ${provider} provider options`,
		cause: parsedProviderOptions.error
	});
	return parsedProviderOptions.value;
}
var getOriginalFetch4 = () => globalThis.fetch;
var postJsonToApi = async ({ url, headers, body, failedResponseHandler, successfulResponseHandler, abortSignal, fetch }) => await postToApi({
	url,
	headers: __spreadValues({ "Content-Type": "application/json" }, headers),
	body: {
		content: JSON.stringify(body),
		values: body
	},
	failedResponseHandler,
	successfulResponseHandler,
	abortSignal,
	fetch
});
var postToApi = async ({ url, headers = {}, body, successfulResponseHandler, failedResponseHandler, abortSignal, fetch = getOriginalFetch4() }) => {
	try {
		const response = await fetch(url, {
			method: "POST",
			headers: withUserAgentSuffix(headers, `ai-sdk/provider-utils/${VERSION}`, getRuntimeEnvironmentUserAgent()),
			body: body.content,
			signal: abortSignal
		});
		const responseHeaders = extractResponseHeaders(response);
		if (!response.ok) {
			let errorInformation;
			try {
				errorInformation = await failedResponseHandler({
					response,
					url,
					requestBodyValues: body.values
				});
			} catch (error) {
				if (isAbortError(error) || APICallError.isInstance(error)) throw error;
				throw new APICallError({
					message: "Failed to process error response",
					cause: error,
					statusCode: response.status,
					url,
					responseHeaders,
					requestBodyValues: body.values
				});
			}
			throw errorInformation.value;
		}
		try {
			return await successfulResponseHandler({
				response,
				url,
				requestBodyValues: body.values
			});
		} catch (error) {
			if (error instanceof Error) {
				if (isAbortError(error) || APICallError.isInstance(error)) throw error;
			}
			throw new APICallError({
				message: "Failed to process successful response",
				cause: error,
				statusCode: response.status,
				url,
				responseHeaders,
				requestBodyValues: body.values
			});
		}
	} catch (error) {
		throw handleFetchError({
			error,
			url,
			requestBodyValues: body.values
		});
	}
};
function tool(tool2) {
	return tool2;
}
function createProviderDefinedToolFactory({ id, inputSchema }) {
	return (_a18) => {
		var _b18 = _a18, { execute, outputSchema, needsApproval, toModelOutput, onInputStart, onInputDelta, onInputAvailable } = _b18;
		return tool({
			type: "provider",
			isProviderExecuted: false,
			id,
			args: __objRest(_b18, [
				"execute",
				"outputSchema",
				"needsApproval",
				"toModelOutput",
				"onInputStart",
				"onInputDelta",
				"onInputAvailable"
			]),
			inputSchema,
			outputSchema,
			execute,
			needsApproval,
			toModelOutput,
			onInputStart,
			onInputDelta,
			onInputAvailable
		});
	};
}
var textDecoder2 = new TextDecoder();
function wrapResponseBodyStream({ stream, url, requestBodyValues, statusCode, responseHeaders }) {
	const reader = stream.getReader();
	let readerReleased = false;
	const releaseReader = () => {
		if (!readerReleased) {
			reader.releaseLock();
			readerReleased = true;
		}
	};
	return new ReadableStream({
		async pull(controller) {
			try {
				const { done, value } = await reader.read();
				if (done) {
					releaseReader();
					controller.close();
				} else controller.enqueue(value);
			} catch (error) {
				releaseReader();
				if (isAbortError(error)) {
					controller.error(error);
					return;
				}
				controller.error(handleFetchError({
					error: new APICallError({
						message: "Failed to process successful response",
						cause: error,
						statusCode,
						url,
						responseHeaders,
						requestBodyValues
					}),
					url,
					requestBodyValues
				}));
			}
		},
		async cancel(reason) {
			try {
				await reader.cancel(reason);
			} finally {
				releaseReader();
			}
		}
	});
}
async function readResponseBodyAsText({ response, url }) {
	return textDecoder2.decode(await readResponseWithSizeLimit({
		response,
		url
	}));
}
var createJsonErrorResponseHandler = ({ errorSchema, errorToMessage, isRetryable }) => async ({ response, url, requestBodyValues }) => {
	const responseBody = await readResponseBodyAsText({
		response,
		url
	});
	const responseHeaders = extractResponseHeaders(response);
	if (responseBody.trim() === "") return {
		responseHeaders,
		value: new APICallError({
			message: response.statusText,
			url,
			requestBodyValues,
			statusCode: response.status,
			responseHeaders,
			responseBody,
			isRetryable: isRetryable == null ? void 0 : isRetryable(response)
		})
	};
	try {
		const parsedError = await parseJSON({
			text: responseBody,
			schema: errorSchema
		});
		return {
			responseHeaders,
			value: new APICallError({
				message: errorToMessage(parsedError),
				url,
				requestBodyValues,
				statusCode: response.status,
				responseHeaders,
				responseBody,
				data: parsedError,
				isRetryable: isRetryable == null ? void 0 : isRetryable(response, parsedError)
			})
		};
	} catch (e) {
		return {
			responseHeaders,
			value: new APICallError({
				message: response.statusText,
				url,
				requestBodyValues,
				statusCode: response.status,
				responseHeaders,
				responseBody,
				isRetryable: isRetryable == null ? void 0 : isRetryable(response)
			})
		};
	}
};
var createEventSourceResponseHandler = (chunkSchema) => async ({ response, url, requestBodyValues }) => {
	const responseHeaders = extractResponseHeaders(response);
	if (response.body == null) throw new EmptyResponseBodyError({});
	return {
		responseHeaders,
		value: parseJsonEventStream({
			stream: wrapResponseBodyStream({
				stream: response.body,
				url,
				requestBodyValues,
				statusCode: response.status,
				responseHeaders
			}),
			schema: chunkSchema
		})
	};
};
var createJsonResponseHandler = (responseSchema) => async ({ response, url, requestBodyValues }) => {
	const responseBody = await readResponseBodyAsText({
		response,
		url
	});
	const parsedResult = await safeParseJSON({
		text: responseBody,
		schema: responseSchema
	});
	const responseHeaders = extractResponseHeaders(response);
	if (!parsedResult.success) throw new APICallError({
		message: "Invalid JSON response",
		cause: parsedResult.error,
		statusCode: response.status,
		responseHeaders,
		responseBody,
		url,
		requestBodyValues
	});
	return {
		responseHeaders,
		value: parsedResult.value,
		rawValue: parsedResult.rawValue
	};
};
function withoutTrailingSlash(url) {
	return url == null ? void 0 : url.replace(/\/$/, "");
}
function isDefinedOrNotNull(value) {
	return value !== null && value !== void 0;
}
var ReasoningFormat = /* @__PURE__ */ ((ReasoningFormat2) => {
	ReasoningFormat2["Unknown"] = "unknown";
	ReasoningFormat2["OpenAIResponsesV1"] = "openai-responses-v1";
	ReasoningFormat2["AzureOpenAIResponsesV1"] = "azure-openai-responses-v1";
	ReasoningFormat2["XAIResponsesV1"] = "xai-responses-v1";
	ReasoningFormat2["AnthropicClaudeV1"] = "anthropic-claude-v1";
	ReasoningFormat2["GoogleGeminiV1"] = "google-gemini-v1";
	return ReasoningFormat2;
})(ReasoningFormat || {});
var DEFAULT_REASONING_FORMAT = "anthropic-claude-v1";
var CommonReasoningDetailSchema = object({
	id: string().nullish(),
	format: _enum(ReasoningFormat).nullish(),
	index: number().optional()
}).loose();
var ReasoningDetailSummarySchema = object({
	type: literal("reasoning.summary"),
	summary: string()
}).extend(CommonReasoningDetailSchema.shape);
var ReasoningDetailEncryptedSchema = object({
	type: literal("reasoning.encrypted"),
	data: string()
}).extend(CommonReasoningDetailSchema.shape);
var ReasoningDetailTextSchema = object({
	type: literal("reasoning.text"),
	text: string().nullish(),
	signature: string().nullish()
}).extend(CommonReasoningDetailSchema.shape);
var ReasoningDetailUnionSchema = union([
	ReasoningDetailSummarySchema,
	ReasoningDetailEncryptedSchema,
	ReasoningDetailTextSchema
]);
var ReasoningDetailsWithUnknownSchema = union([ReasoningDetailUnionSchema, unknown().transform(() => null)]);
var ReasoningDetailArraySchema = array(ReasoningDetailsWithUnknownSchema).transform((d) => d.filter((d2) => !!d2));
union([
	object({ delta: object({ reasoning_details: array(ReasoningDetailsWithUnknownSchema) }) }).transform((data) => data.delta.reasoning_details.filter(isDefinedOrNotNull)),
	object({ message: object({ reasoning_details: array(ReasoningDetailsWithUnknownSchema) }) }).transform((data) => data.message.reasoning_details.filter(isDefinedOrNotNull)),
	object({
		text: string(),
		reasoning_details: array(ReasoningDetailsWithUnknownSchema)
	}).transform((data) => data.reasoning_details.filter(isDefinedOrNotNull))
]);
var OpenRouterErrorResponseSchema = object({ error: object({
	code: union([string(), number()]).nullable().optional().default(null),
	message: string(),
	type: string().nullable().optional().default(null),
	param: any().nullable().optional().default(null)
}).passthrough() }).passthrough();
function extractErrorMessage(data) {
	const metadata = data.error.metadata;
	if (!metadata) return data.error.message;
	const parts = [];
	if (typeof metadata.provider_name === "string" && metadata.provider_name) parts.push(`[${metadata.provider_name}]`);
	const raw = metadata.raw;
	const rawMessage = extractRawMessage(raw);
	if (rawMessage && rawMessage !== data.error.message) parts.push(rawMessage);
	else parts.push(data.error.message);
	return parts.join(" ");
}
function extractRawMessage(raw) {
	if (typeof raw === "string") try {
		const parsed = JSON.parse(raw);
		if (typeof parsed === "object" && parsed !== null) return extractRawMessage(parsed);
		return raw;
	} catch (e) {
		return raw;
	}
	if (typeof raw !== "object" || raw === null) return;
	const obj = raw;
	for (const field of [
		"message",
		"error",
		"detail",
		"details",
		"msg"
	]) {
		const value = obj[field];
		if (typeof value === "string" && value.length > 0) return value;
		if (typeof value === "object" && value !== null) {
			const nested = extractRawMessage(value);
			if (nested) return nested;
		}
	}
}
var openrouterFailedResponseHandler = createJsonErrorResponseHandler({
	errorSchema: OpenRouterErrorResponseSchema,
	errorToMessage: extractErrorMessage
});
var FileAnnotationSchema = object({
	type: literal("file"),
	file: object({
		hash: string(),
		name: string(),
		content: array(object({
			type: string(),
			text: string().optional()
		}).catchall(any())).optional()
	}).catchall(any())
}).catchall(any());
var OpenRouterProviderMetadataSchema = object({
	provider: string(),
	reasoning_details: array(ReasoningDetailUnionSchema).optional(),
	annotations: array(FileAnnotationSchema).optional(),
	usage: object({
		promptTokens: number(),
		promptTokensDetails: object({ cachedTokens: number() }).catchall(any()).optional(),
		completionTokens: number(),
		completionTokensDetails: object({ reasoningTokens: number() }).catchall(any()).optional(),
		totalTokens: number(),
		cost: number().optional(),
		costDetails: object({ upstreamInferenceCost: number() }).catchall(any()).optional()
	}).catchall(any())
}).catchall(any());
var OpenRouterProviderOptionsSchema = object({ openrouter: object({
	reasoning_details: ReasoningDetailArraySchema.optional(),
	annotations: array(FileAnnotationSchema).optional()
}).optional() }).optional();
function computeTokenUsage(usage) {
	var _a18, _b18, _c, _d, _e, _f, _g, _h;
	const promptTokens = (_a18 = usage.prompt_tokens) != null ? _a18 : 0;
	const completionTokens = (_b18 = usage.completion_tokens) != null ? _b18 : 0;
	const cacheReadTokens = (_d = (_c = usage.prompt_tokens_details) == null ? void 0 : _c.cached_tokens) != null ? _d : 0;
	const cacheWriteTokens = (_f = (_e = usage.prompt_tokens_details) == null ? void 0 : _e.cache_write_tokens) != null ? _f : void 0;
	const reasoningTokens = (_h = (_g = usage.completion_tokens_details) == null ? void 0 : _g.reasoning_tokens) != null ? _h : 0;
	return {
		inputTokens: {
			total: promptTokens,
			noCache: promptTokens - cacheReadTokens,
			cacheRead: cacheReadTokens,
			cacheWrite: cacheWriteTokens
		},
		outputTokens: {
			total: completionTokens,
			text: completionTokens - reasoningTokens,
			reasoning: reasoningTokens
		},
		raw: usage
	};
}
function emptyUsage() {
	return {
		inputTokens: {
			total: 0,
			noCache: void 0,
			cacheRead: void 0,
			cacheWrite: void 0
		},
		outputTokens: {
			total: 0,
			text: void 0,
			reasoning: void 0
		},
		raw: void 0
	};
}
function mapToUnified(finishReason) {
	switch (finishReason) {
		case "stop": return "stop";
		case "length": return "length";
		case "content_filter": return "content-filter";
		case "function_call":
		case "tool_calls": return "tool-calls";
		default: return "other";
	}
}
function mapOpenRouterFinishReason(finishReason) {
	return {
		unified: mapToUnified(finishReason),
		raw: finishReason != null ? finishReason : void 0
	};
}
function createFinishReason(unified, raw) {
	return {
		unified,
		raw
	};
}
function withStreamErrorHandling(source, onError) {
	const reader = source.getReader();
	return new ReadableStream({
		async pull(controller) {
			try {
				const { done, value } = await reader.read();
				if (done) controller.close();
				else controller.enqueue(value);
			} catch (err) {
				onError(err);
				reader.cancel().catch(() => {});
				controller.close();
			}
		},
		cancel(reason) {
			reader.cancel(reason);
		}
	});
}
function deterministicStringify(value) {
	return JSON.stringify(sortKeys(value));
}
function sortKeys(value) {
	if (value === null || value === void 0) return value;
	if (Array.isArray(value)) return value.map(sortKeys);
	if (typeof value === "object") {
		const sorted = {};
		const entries = Object.entries(value);
		entries.sort(([a], [b]) => a.localeCompare(b));
		for (const [key, val] of entries) sorted[key] = sortKeys(val);
		return sorted;
	}
	return value;
}
var _seenKeys;
var ReasoningDetailsDuplicateTracker = class {
	constructor() {
		__privateAdd(this, _seenKeys, /* @__PURE__ */ new Set());
	}
	/**
	* Attempts to track a detail.
	* Returns true if this is a NEW detail (not seen before and has valid key),
	* false if it was skipped (no valid key) or already seen (duplicate).
	*/
	upsert(detail) {
		const key = this.getCanonicalKey(detail);
		if (key === null) return false;
		if (__privateGet(this, _seenKeys).has(key)) return false;
		__privateGet(this, _seenKeys).add(key);
		return true;
	}
	getCanonicalKey(detail) {
		switch (detail.type) {
			case "reasoning.summary": return detail.summary;
			case "reasoning.encrypted":
				if (detail.id) return detail.id;
				return detail.data;
			case "reasoning.text":
				if (detail.text) return detail.text;
				if (detail.signature) return detail.signature;
				return null;
			default: return null;
		}
	}
};
_seenKeys = /* @__PURE__ */ new WeakMap();
var OPENROUTER_AUDIO_FORMATS = [
	"wav",
	"mp3",
	"aiff",
	"aac",
	"ogg",
	"flac",
	"m4a",
	"pcm16",
	"pcm24"
];
function isUrl({ url, protocols }) {
	try {
		const urlObj = new URL(url);
		return protocols.has(urlObj.protocol);
	} catch (_) {
		return false;
	}
}
function buildFileDataUrl({ data, mediaType, defaultMediaType }) {
	if (data instanceof Uint8Array) {
		const base64 = convertUint8ArrayToBase64(data);
		return `data:${mediaType != null ? mediaType : defaultMediaType};base64,${base64}`;
	}
	const stringData = data.toString();
	if (isUrl({
		url: stringData,
		protocols: /* @__PURE__ */ new Set(["http:", "https:"])
	})) return stringData;
	return stringData.startsWith("data:") ? stringData : `data:${mediaType != null ? mediaType : defaultMediaType};base64,${stringData}`;
}
function getFileUrl({ part, defaultMediaType }) {
	return getFileDataUrl({
		data: part.data,
		mediaType: part.mediaType,
		defaultMediaType
	});
}
function getFileDataUrl({ data, mediaType, defaultMediaType }) {
	switch (data.type) {
		case "data": return buildFileDataUrl({
			data: data.data,
			mediaType,
			defaultMediaType
		});
		case "url": {
			const url = data.url.toString();
			if (url.startsWith("data:") || isUrl({
				url,
				protocols: /* @__PURE__ */ new Set(["http:", "https:"])
			})) return url;
			throw new Error("Only http(s) and data: file URLs are supported by OpenRouter");
		}
		case "text": return buildFileDataUrl({
			data: new TextEncoder().encode(data.text),
			mediaType: mediaType != null ? mediaType : "text/plain",
			defaultMediaType
		});
		case "reference": throw new Error("Provider file references are not supported by OpenRouter");
	}
	return buildFileDataUrl({
		data,
		mediaType,
		defaultMediaType
	});
}
function getMediaType(dataUrl, defaultMediaType) {
	var _a18;
	const match = dataUrl.match(/^data:([^;]+)/);
	return match ? (_a18 = match[1]) != null ? _a18 : defaultMediaType : defaultMediaType;
}
function getBase64FromDataUrl(dataUrl) {
	const match = dataUrl.match(/^data:[^;]*;base64,(.+)$/);
	return match ? match[1] : dataUrl;
}
var MIME_TO_FORMAT = {
	mpeg: "mp3",
	mp3: "mp3",
	"x-wav": "wav",
	wave: "wav",
	wav: "wav",
	ogg: "ogg",
	vorbis: "ogg",
	aac: "aac",
	"x-aac": "aac",
	m4a: "m4a",
	"x-m4a": "m4a",
	mp4: "m4a",
	aiff: "aiff",
	"x-aiff": "aiff",
	flac: "flac",
	"x-flac": "flac",
	pcm16: "pcm16",
	pcm24: "pcm24"
};
function getInputAudioData(part) {
	const fileData = getFileUrl({
		part,
		defaultMediaType: "audio/mpeg"
	});
	if (isUrl({
		url: fileData,
		protocols: /* @__PURE__ */ new Set(["http:", "https:"])
	})) throw new Error(`Audio files cannot be provided as URLs.

OpenRouter requires audio to be base64-encoded. Please:
1. Download the audio file locally
2. Read it as a Buffer or Uint8Array
3. Pass it as the data parameter

The AI SDK will automatically handle base64 encoding.

Learn more: https://openrouter.ai/docs/features/multimodal/audio`);
	const data = getBase64FromDataUrl(fileData);
	const mediaType = part.mediaType || "audio/mpeg";
	const format = MIME_TO_FORMAT[mediaType.replace("audio/", "")];
	if (format === void 0) {
		const supportedList = OPENROUTER_AUDIO_FORMATS.join(", ");
		throw new Error(`Unsupported audio format: "${mediaType}"

OpenRouter supports the following audio formats: ${supportedList}

Learn more: https://openrouter.ai/docs/features/multimodal/audio`);
	}
	return {
		data,
		format
	};
}
function getCacheControl(providerMetadata) {
	var _a18, _b18, _c;
	const anthropic = providerMetadata == null ? void 0 : providerMetadata.anthropic;
	const openrouter2 = providerMetadata == null ? void 0 : providerMetadata.openrouter;
	return (_c = (_b18 = (_a18 = openrouter2 == null ? void 0 : openrouter2.cacheControl) != null ? _a18 : openrouter2 == null ? void 0 : openrouter2.cache_control) != null ? _b18 : anthropic == null ? void 0 : anthropic.cacheControl) != null ? _c : anthropic == null ? void 0 : anthropic.cache_control;
}
function convertToOpenRouterChatMessages(prompt) {
	var _a18, _b18, _c, _d, _e, _f, _g, _h;
	const messages = [];
	const reasoningDetailsTracker = new ReasoningDetailsDuplicateTracker();
	for (const { role, content, providerOptions } of prompt) switch (role) {
		case "system": {
			const cacheControl = getCacheControl(providerOptions);
			messages.push({
				role: "system",
				content: [__spreadValues({
					type: "text",
					text: content
				}, cacheControl && { cache_control: cacheControl })]
			});
			break;
		}
		case "user": {
			if (content.length === 1 && ((_a18 = content[0]) == null ? void 0 : _a18.type) === "text") {
				const cacheControl = (_b18 = getCacheControl(providerOptions)) != null ? _b18 : getCacheControl(content[0].providerOptions);
				const contentWithCacheControl = cacheControl ? [{
					type: "text",
					text: content[0].text,
					cache_control: cacheControl
				}] : content[0].text;
				messages.push({
					role: "user",
					content: contentWithCacheControl
				});
				break;
			}
			const messageCacheControl = getCacheControl(providerOptions);
			let lastTextPartIndex = -1;
			for (let i = content.length - 1; i >= 0; i--) if (((_c = content[i]) == null ? void 0 : _c.type) === "text") {
				lastTextPartIndex = i;
				break;
			}
			const contentParts = content.map((part, index) => {
				var _a19, _b19, _c2, _d2, _e2, _f2, _g2;
				const isLastTextPart = part.type === "text" && index === lastTextPartIndex;
				const partCacheControl = getCacheControl(part.providerOptions);
				const cacheControl = part.type === "text" ? partCacheControl != null ? partCacheControl : isLastTextPart ? messageCacheControl : void 0 : partCacheControl;
				switch (part.type) {
					case "text": return __spreadValues({
						type: "text",
						text: part.text
					}, cacheControl && { cache_control: cacheControl });
					case "file": {
						if ((_a19 = part.mediaType) == null ? void 0 : _a19.startsWith("image/")) return __spreadValues({
							type: "image_url",
							image_url: { url: getFileUrl({
								part,
								defaultMediaType: "image/jpeg"
							}) }
						}, cacheControl && { cache_control: cacheControl });
						if ((_b19 = part.mediaType) == null ? void 0 : _b19.startsWith("video/")) return __spreadValues({
							type: "video_url",
							video_url: { url: getFileUrl({
								part,
								defaultMediaType: "video/mp4"
							}) }
						}, cacheControl && { cache_control: cacheControl });
						if ((_c2 = part.mediaType) == null ? void 0 : _c2.startsWith("audio/")) return __spreadValues({
							type: "input_audio",
							input_audio: getInputAudioData(part)
						}, cacheControl && { cache_control: cacheControl });
						const fileName = String((_g2 = (_f2 = (_e2 = (_d2 = part.providerOptions) == null ? void 0 : _d2.openrouter) == null ? void 0 : _e2.filename) != null ? _f2 : part.filename) != null ? _g2 : "");
						const fileData = getFileUrl({
							part,
							defaultMediaType: "application/pdf"
						});
						if (isUrl({
							url: fileData,
							protocols: /* @__PURE__ */ new Set(["http:", "https:"])
						})) return {
							type: "file",
							file: {
								filename: fileName,
								file_data: fileData
							}
						};
						return __spreadValues({
							type: "file",
							file: {
								filename: fileName,
								file_data: fileData
							}
						}, cacheControl && { cache_control: cacheControl });
					}
					default: return __spreadValues({
						type: "text",
						text: ""
					}, cacheControl && { cache_control: cacheControl });
				}
			});
			messages.push({
				role: "user",
				content: contentParts
			});
			break;
		}
		case "assistant": {
			let text = "";
			let reasoning = "";
			const toolCalls = [];
			for (const part of content) switch (part.type) {
				case "text":
					text += part.text;
					break;
				case "tool-call":
					toolCalls.push({
						id: part.toolCallId,
						type: "function",
						function: {
							name: part.toolName,
							arguments: deterministicStringify(part.input)
						}
					});
					break;
				case "reasoning": reasoning += part.text;
			}
			const parsedProviderOptions = OpenRouterProviderOptionsSchema.safeParse(providerOptions);
			const messageReasoningDetails = parsedProviderOptions.success ? (_e = (_d = parsedProviderOptions.data) == null ? void 0 : _d.openrouter) == null ? void 0 : _e.reasoning_details : void 0;
			const messageAnnotations = parsedProviderOptions.success ? (_g = (_f = parsedProviderOptions.data) == null ? void 0 : _f.openrouter) == null ? void 0 : _g.annotations : void 0;
			const candidateReasoningDetails = messageReasoningDetails && Array.isArray(messageReasoningDetails) ? messageReasoningDetails : findFirstReasoningDetails(content);
			let finalReasoningDetails;
			if (candidateReasoningDetails) {
				const validDetails = candidateReasoningDetails.filter((detail) => {
					var _a19;
					if (detail.type !== "reasoning.text") return true;
					const format = (_a19 = detail.format) != null ? _a19 : DEFAULT_REASONING_FORMAT;
					if (format !== "anthropic-claude-v1" && format !== "google-gemini-v1") return true;
					return !!detail.signature;
				});
				if (validDetails.length < candidateReasoningDetails.length) {
					const logger = globalThis.AI_SDK_LOG_WARNINGS;
					if (logger !== false && typeof logger !== "function") console.warn("[openrouter] Some reasoning_details entries were removed because they were missing signatures. See https://github.com/OpenRouterTeam/ai-sdk-provider/issues/423 and https://github.com/OpenRouterTeam/ai-sdk-provider/issues/418 for more details.");
				}
				const uniqueDetails = [];
				for (const detail of validDetails) if (reasoningDetailsTracker.upsert(detail)) uniqueDetails.push(detail);
				finalReasoningDetails = uniqueDetails;
			}
			const effectiveReasoning = reasoning && finalReasoningDetails && finalReasoningDetails.length > 0 ? reasoning : void 0;
			messages.push({
				role: "assistant",
				content: text || null,
				tool_calls: toolCalls.length > 0 ? toolCalls : void 0,
				reasoning: effectiveReasoning,
				reasoning_details: finalReasoningDetails,
				annotations: messageAnnotations,
				cache_control: getCacheControl(providerOptions)
			});
			break;
		}
		case "tool": for (const toolResponse of content) {
			if (toolResponse.type === "tool-approval-response") continue;
			const content2 = getToolResultContent(toolResponse);
			messages.push({
				role: "tool",
				tool_call_id: toolResponse.toolCallId,
				content: content2,
				name: toolResponse.toolName,
				cache_control: (_h = getCacheControl(providerOptions)) != null ? _h : getCacheControl(toolResponse.providerOptions)
			});
		}
	}
	return messages;
}
function getToolResultContent(input) {
	var _a18;
	switch (input.output.type) {
		case "text":
		case "error-text": return input.output.value;
		case "json":
		case "error-json": return JSON.stringify(input.output.value);
		case "content": return mapToolResultContentParts(input.output.value);
		case "execution-denied": return (_a18 = input.output.reason) != null ? _a18 : "Tool execution denied";
	}
}
function mapToolResultContentParts(parts) {
	return parts.map((part) => {
		var _a18, _b18, _c, _d;
		switch (part.type) {
			case "text": return {
				type: "text",
				text: part.text
			};
			case "file": {
				const dataUrl = getFileDataUrl({
					data: part.data,
					mediaType: part.mediaType,
					defaultMediaType: "application/octet-stream"
				});
				if ((_a18 = part.mediaType) == null ? void 0 : _a18.startsWith("image/")) return {
					type: "image_url",
					image_url: { url: dataUrl }
				};
				if ((_b18 = part.mediaType) == null ? void 0 : _b18.startsWith("video/")) return {
					type: "video_url",
					video_url: { url: dataUrl }
				};
				if ((_c = part.mediaType) == null ? void 0 : _c.startsWith("audio/")) {
					const format = MIME_TO_FORMAT[part.mediaType.replace("audio/", "")];
					if (format !== void 0) return {
						type: "input_audio",
						input_audio: {
							data: getBase64FromDataUrl(dataUrl),
							format
						}
					};
				}
				return {
					type: "file",
					file: {
						filename: (_d = part.filename) != null ? _d : "",
						file_data: dataUrl
					}
				};
			}
			case "custom": return {
				type: "text",
				text: JSON.stringify(part)
			};
			default: return {
				type: "text",
				text: JSON.stringify(part)
			};
		}
	});
}
function findFirstReasoningDetails(content) {
	var _a18, _b18, _c, _d;
	for (const part of content) if (part.type === "tool-call") {
		const parsed = OpenRouterProviderOptionsSchema.safeParse(part.providerOptions);
		if (parsed.success && ((_b18 = (_a18 = parsed.data) == null ? void 0 : _a18.openrouter) == null ? void 0 : _b18.reasoning_details) && parsed.data.openrouter.reasoning_details.length > 0) return parsed.data.openrouter.reasoning_details;
	}
	for (const part of content) if (part.type === "reasoning") {
		const parsed = OpenRouterProviderOptionsSchema.safeParse(part.providerOptions);
		if (parsed.success && ((_d = (_c = parsed.data) == null ? void 0 : _c.openrouter) == null ? void 0 : _d.reasoning_details) && parsed.data.openrouter.reasoning_details.length > 0) return parsed.data.openrouter.reasoning_details;
	}
}
union([
	literal("auto"),
	literal("none"),
	literal("required"),
	object({
		type: literal("function"),
		function: object({ name: string() })
	})
]);
function getChatCompletionToolChoice(toolChoice) {
	switch (toolChoice.type) {
		case "auto":
		case "none":
		case "required": return toolChoice.type;
		case "tool": return {
			type: "function",
			function: { name: toolChoice.toolName }
		};
		default: throw new InvalidArgumentError({
			argument: "toolChoice",
			message: `Invalid tool choice type: ${JSON.stringify(toolChoice)}`
		});
	}
}
var ImageResponseSchema = object({
	type: literal("image_url"),
	image_url: object({ url: string() }).passthrough()
}).passthrough();
var ImageResponseWithUnknownSchema = union([ImageResponseSchema, unknown().transform(() => null)]);
var ImageResponseArraySchema = array(ImageResponseWithUnknownSchema).transform((d) => d.filter((d2) => !!d2));
var OpenRouterChatCompletionBaseResponseSchema = object({
	id: string().optional(),
	model: string().optional(),
	provider: string().optional(),
	usage: object({
		prompt_tokens: number(),
		prompt_tokens_details: object({
			cached_tokens: number(),
			cache_write_tokens: number().nullish()
		}).passthrough().nullish(),
		completion_tokens: number(),
		completion_tokens_details: object({ reasoning_tokens: number() }).passthrough().nullish(),
		total_tokens: number(),
		cost: number().optional(),
		cost_details: object({ upstream_inference_cost: number().nullish() }).passthrough().nullish()
	}).passthrough().nullish()
}).passthrough();
var OpenRouterNonStreamChatCompletionResponseSchema = union([OpenRouterChatCompletionBaseResponseSchema.extend({ choices: array(object({
	message: object({
		role: literal("assistant"),
		content: string().nullable().optional(),
		reasoning: string().nullable().optional(),
		reasoning_details: ReasoningDetailArraySchema.nullish(),
		images: ImageResponseArraySchema.nullish(),
		tool_calls: array(object({
			id: string().optional().nullable(),
			type: literal("function"),
			function: object({
				name: string(),
				arguments: string().optional()
			}).passthrough()
		}).passthrough()).optional(),
		annotations: array(union([
			object({
				type: literal("url_citation"),
				url_citation: object({
					url: string(),
					title: string().optional(),
					start_index: number().optional(),
					end_index: number().optional(),
					content: string().optional()
				}).passthrough()
			}).passthrough(),
			object({
				type: literal("file_annotation"),
				file_annotation: object({
					file_id: string(),
					quote: string().optional()
				}).passthrough()
			}).passthrough(),
			object({
				type: literal("file"),
				file: object({
					hash: string(),
					name: string(),
					content: array(object({
						type: string(),
						text: string().optional()
					}).passthrough()).optional()
				}).passthrough()
			}).passthrough()
		])).nullish()
	}).passthrough(),
	index: number().nullish(),
	logprobs: object({ content: array(object({
		token: string(),
		logprob: number(),
		top_logprobs: array(object({
			token: string(),
			logprob: number()
		}).passthrough())
	}).passthrough()).nullable() }).passthrough().nullable().optional(),
	finish_reason: string().optional().nullable()
}).passthrough()) }), OpenRouterErrorResponseSchema.extend({ user_id: string().optional() })]);
var OpenRouterStreamChatCompletionChunkSchema = union([OpenRouterChatCompletionBaseResponseSchema.extend({ choices: array(object({
	delta: object({
		role: _enum(["assistant"]).optional(),
		content: string().nullish(),
		reasoning: string().nullish().optional(),
		reasoning_details: ReasoningDetailArraySchema.nullish(),
		images: ImageResponseArraySchema.nullish(),
		tool_calls: array(object({
			index: number().nullish(),
			id: string().nullish(),
			type: literal("function").optional(),
			function: object({
				name: string().nullish(),
				arguments: string().nullish()
			}).passthrough()
		}).passthrough()).nullish(),
		annotations: array(union([
			object({
				type: literal("url_citation"),
				url_citation: object({
					url: string(),
					title: string().optional(),
					start_index: number().optional(),
					end_index: number().optional(),
					content: string().optional()
				}).passthrough()
			}).passthrough(),
			object({
				type: literal("file_annotation"),
				file_annotation: object({
					file_id: string(),
					quote: string().optional()
				}).passthrough()
			}).passthrough(),
			object({
				type: literal("file"),
				file: object({
					hash: string(),
					name: string(),
					content: array(object({
						type: string(),
						text: string().optional()
					}).passthrough()).optional()
				}).passthrough()
			}).passthrough()
		])).nullish()
	}).passthrough().nullish(),
	logprobs: object({ content: array(object({
		token: string(),
		logprob: number(),
		top_logprobs: array(object({
			token: string(),
			logprob: number()
		}).passthrough())
	}).passthrough()).nullable() }).passthrough().nullish(),
	finish_reason: string().nullable().optional(),
	index: number().nullish()
}).passthrough()) }), OpenRouterErrorResponseSchema]);
var OpenRouterChatLanguageModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.defaultObjectGenerationMode = "tool";
		this.supportsImageUrls = true;
		this.supportedUrls = {
			"image/*": [/^data:image\/[a-zA-Z]+;base64,/, /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)(?:[?#].*)?$/i],
			"application/*": [/^data:application\//, /^https?:\/\/.+$/]
		};
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	getArgs({ prompt, maxOutputTokens, temperature, topP, frequencyPenalty, presencePenalty, seed, stopSequences, responseFormat, topK, tools, toolChoice }) {
		var _a18, _b18, _c, _d;
		const baseArgs = __spreadValues(__spreadValues({
			model: this.modelId,
			models: this.settings.models,
			logit_bias: this.settings.logitBias,
			logprobs: this.settings.logprobs === true || typeof this.settings.logprobs === "number" ? true : void 0,
			top_logprobs: typeof this.settings.logprobs === "number" ? this.settings.logprobs : typeof this.settings.logprobs === "boolean" ? this.settings.logprobs ? 0 : void 0 : void 0,
			user: this.settings.user,
			parallel_tool_calls: this.settings.parallelToolCalls,
			max_tokens: maxOutputTokens != null ? maxOutputTokens : this.settings.maxTokens,
			temperature: temperature != null ? temperature : this.settings.temperature,
			top_p: topP != null ? topP : this.settings.topP,
			frequency_penalty: frequencyPenalty != null ? frequencyPenalty : this.settings.frequencyPenalty,
			presence_penalty: presencePenalty != null ? presencePenalty : this.settings.presencePenalty,
			seed,
			stop: stopSequences,
			response_format: (responseFormat == null ? void 0 : responseFormat.type) === "json" ? responseFormat.schema != null ? {
				type: "json_schema",
				json_schema: __spreadValues({
					schema: responseFormat.schema,
					strict: (_b18 = (_a18 = this.settings.structuredOutputs) == null ? void 0 : _a18.strict) != null ? _b18 : true,
					name: (_c = responseFormat.name) != null ? _c : "response"
				}, responseFormat.description && { description: responseFormat.description })
			} : { type: "json_object" } : void 0,
			top_k: topK != null ? topK : this.settings.topK,
			messages: convertToOpenRouterChatMessages(prompt),
			include_reasoning: this.settings.includeReasoning,
			reasoning: this.settings.reasoning,
			usage: this.settings.usage,
			plugins: this.settings.plugins,
			web_search_options: this.settings.web_search_options,
			provider: this.settings.provider,
			debug: this.settings.debug,
			cache_control: this.settings.cache_control
		}, this.config.extraBody), this.settings.extraBody);
		if (tools && tools.length > 0) {
			const mappedTools = [];
			for (const tool2 of tools) if (tool2.type === "function") {
				const openrouterOptions = (_d = tool2.providerOptions) == null ? void 0 : _d.openrouter;
				const eagerInputStreaming = openrouterOptions == null ? void 0 : openrouterOptions.eager_input_streaming;
				mappedTools.push(__spreadValues({
					type: "function",
					function: {
						name: tool2.name,
						description: tool2.description,
						parameters: tool2.inputSchema
					}
				}, eagerInputStreaming != null && { eager_input_streaming: eagerInputStreaming }));
			} else if (tool2.type === "provider") mappedTools.push(mapProviderTool(tool2));
			return __spreadProps(__spreadValues({}, baseArgs), {
				tools: mappedTools,
				tool_choice: toolChoice ? getChatCompletionToolChoice(toolChoice) : void 0
			});
		}
		return baseArgs;
	}
	async doGenerate(options) {
		var _b18, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v;
		const _a18 = (options.providerOptions || {}).openrouter || {}, { cacheControl } = _a18, restOpenrouterOptions = __objRest(_a18, ["cacheControl"]);
		const args = __spreadValues(__spreadValues(__spreadValues({}, this.getArgs(options)), restOpenrouterOptions), cacheControl != null && !("cache_control" in restOpenrouterOptions) ? { cache_control: cacheControl } : {});
		const { value: responseValue, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/chat/completions",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), options.headers),
			body: args,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(OpenRouterNonStreamChatCompletionResponseSchema),
			abortSignal: options.abortSignal,
			fetch: this.config.fetch
		});
		if ("error" in responseValue) {
			const errorData = responseValue.error;
			throw new APICallError({
				message: errorData.message,
				url: this.config.url({
					path: "/chat/completions",
					modelId: this.modelId
				}),
				requestBodyValues: args,
				statusCode: 200,
				responseHeaders,
				data: errorData
			});
		}
		const response = responseValue;
		const choice = response.choices[0];
		if (!choice) throw new NoContentGeneratedError({ message: "No choice in response" });
		const usageInfo = response.usage ? computeTokenUsage(response.usage) : emptyUsage();
		const reasoningDetails = (_b18 = choice.message.reasoning_details) != null ? _b18 : [];
		const reasoning = reasoningDetails.length > 0 ? reasoningDetails.map((detail) => {
			switch (detail.type) {
				case "reasoning.text":
					if (detail.text) return {
						type: "reasoning",
						text: detail.text,
						providerMetadata: { openrouter: { reasoning_details: [detail] } }
					};
					break;
				case "reasoning.summary": if (detail.summary) return {
					type: "reasoning",
					text: detail.summary,
					providerMetadata: { openrouter: { reasoning_details: [detail] } }
				};
			}
			return null;
		}).filter((p) => p !== null) : choice.message.reasoning ? [{
			type: "reasoning",
			text: choice.message.reasoning
		}] : [];
		const content = [];
		content.push(...reasoning);
		if (choice.message.content) content.push({
			type: "text",
			text: choice.message.content
		});
		if (choice.message.tool_calls) {
			let reasoningDetailsAttachedToToolCall = false;
			const seenToolCallIds = /* @__PURE__ */ new Set();
			for (const toolCall of choice.message.tool_calls) {
				let toolCallId = toolCall.id;
				if (!toolCallId || seenToolCallIds.has(toolCallId)) toolCallId = generateId();
				seenToolCallIds.add(toolCallId);
				content.push({
					type: "tool-call",
					toolCallId,
					toolName: toolCall.function.name,
					input: (_c = toolCall.function.arguments) != null ? _c : "{}",
					providerMetadata: !reasoningDetailsAttachedToToolCall ? { openrouter: { reasoning_details: reasoningDetails } } : void 0
				});
				reasoningDetailsAttachedToToolCall = true;
			}
		}
		if (choice.message.images) for (const image of choice.message.images) content.push({
			type: "file",
			mediaType: getMediaType(image.image_url.url, "image/jpeg"),
			data: {
				type: "data",
				data: getBase64FromDataUrl(image.image_url.url)
			}
		});
		if (choice.message.annotations) {
			for (const annotation of choice.message.annotations) if (annotation.type === "url_citation") content.push({
				type: "source",
				sourceType: "url",
				id: annotation.url_citation.url,
				url: annotation.url_citation.url,
				title: (_d = annotation.url_citation.title) != null ? _d : "",
				providerMetadata: { openrouter: {
					content: (_e = annotation.url_citation.content) != null ? _e : "",
					startIndex: (_f = annotation.url_citation.start_index) != null ? _f : 0,
					endIndex: (_g = annotation.url_citation.end_index) != null ? _g : 0
				} }
			});
		}
		const fileAnnotations = (_h = choice.message.annotations) == null ? void 0 : _h.filter((a) => a.type === "file");
		const hasToolCalls = choice.message.tool_calls && choice.message.tool_calls.length > 0;
		const hasEncryptedReasoning = reasoningDetails.some((d) => d.type === "reasoning.encrypted" && d.data);
		const mappedFinishReason = hasToolCalls && hasEncryptedReasoning && choice.finish_reason === "stop" ? createFinishReason("tool-calls", (_i = choice.finish_reason) != null ? _i : void 0) : mapOpenRouterFinishReason(choice.finish_reason);
		return {
			content,
			finishReason: hasToolCalls && mappedFinishReason.unified === "other" ? createFinishReason("tool-calls", mappedFinishReason.raw) : mappedFinishReason,
			usage: usageInfo,
			warnings: [],
			providerMetadata: { openrouter: OpenRouterProviderMetadataSchema.parse({
				provider: (_j = response.provider) != null ? _j : "",
				reasoning_details: (_k = choice.message.reasoning_details) != null ? _k : [],
				annotations: fileAnnotations && fileAnnotations.length > 0 ? fileAnnotations : void 0,
				usage: __spreadValues(__spreadValues(__spreadValues(__spreadValues({
					promptTokens: (_l = usageInfo.inputTokens.total) != null ? _l : 0,
					completionTokens: (_m = usageInfo.outputTokens.total) != null ? _m : 0,
					totalTokens: ((_n = usageInfo.inputTokens.total) != null ? _n : 0) + ((_o = usageInfo.outputTokens.total) != null ? _o : 0)
				}, ((_p = response.usage) == null ? void 0 : _p.cost) != null ? { cost: response.usage.cost } : {}), ((_r = (_q = response.usage) == null ? void 0 : _q.prompt_tokens_details) == null ? void 0 : _r.cached_tokens) != null ? { promptTokensDetails: { cachedTokens: response.usage.prompt_tokens_details.cached_tokens } } : {}), ((_t = (_s = response.usage) == null ? void 0 : _s.completion_tokens_details) == null ? void 0 : _t.reasoning_tokens) != null ? { completionTokensDetails: { reasoningTokens: response.usage.completion_tokens_details.reasoning_tokens } } : {}), ((_v = (_u = response.usage) == null ? void 0 : _u.cost_details) == null ? void 0 : _v.upstream_inference_cost) != null ? { costDetails: { upstreamInferenceCost: response.usage.cost_details.upstream_inference_cost } } : {})
			}) },
			request: { body: args },
			response: {
				id: response.id,
				modelId: response.model,
				headers: responseHeaders,
				body: response
			}
		};
	}
	async doStream(options) {
		var _b18;
		const _a18 = (options.providerOptions || {}).openrouter || {}, { cacheControl } = _a18, restOpenrouterOptions = __objRest(_a18, ["cacheControl"]);
		const args = __spreadValues(__spreadValues(__spreadValues({}, this.getArgs(options)), restOpenrouterOptions), cacheControl != null && !("cache_control" in restOpenrouterOptions) ? { cache_control: cacheControl } : {});
		const { value: response, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/chat/completions",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), options.headers),
			body: __spreadProps(__spreadValues({}, args), {
				stream: true,
				stream_options: this.config.compatibility === "strict" ? __spreadValues({ include_usage: true }, ((_b18 = this.settings.usage) == null ? void 0 : _b18.include) ? { include_usage: true } : {}) : void 0
			}),
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createEventSourceResponseHandler(OpenRouterStreamChatCompletionChunkSchema),
			abortSignal: options.abortSignal,
			fetch: this.config.fetch
		});
		let streamError;
		const safeResponse = withStreamErrorHandling(response, (err) => {
			streamError = err;
		});
		const toolCalls = [];
		const seenToolCallIds = /* @__PURE__ */ new Set();
		let finishReason = createFinishReason("other");
		const usage = {
			inputTokens: {
				total: void 0,
				noCache: void 0,
				cacheRead: void 0,
				cacheWrite: void 0
			},
			outputTokens: {
				total: void 0,
				text: void 0,
				reasoning: void 0
			},
			raw: void 0
		};
		const openrouterUsage = {};
		let rawUsage;
		const accumulatedReasoningDetails = [];
		let reasoningDetailsAttachedToToolCall = false;
		const accumulatedFileAnnotations = [];
		let textStarted = false;
		let reasoningStarted = false;
		let textId;
		let reasoningId;
		let openrouterResponseId;
		let provider;
		const warnings = [];
		return {
			stream: safeResponse.pipeThrough(new TransformStream({
				start(controller) {
					controller.enqueue({
						type: "stream-start",
						warnings
					});
				},
				transform(chunk, controller) {
					var _a19, _b19, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u;
					if (options.includeRawChunks) controller.enqueue({
						type: "raw",
						rawValue: chunk.rawValue
					});
					if (!chunk.success) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: chunk.error
						});
						return;
					}
					const value = chunk.value;
					if ("error" in value) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: value.error
						});
						return;
					}
					if (value.provider) provider = value.provider;
					if (value.id) {
						openrouterResponseId = value.id;
						controller.enqueue({
							type: "response-metadata",
							id: value.id
						});
					}
					if (value.model) controller.enqueue({
						type: "response-metadata",
						modelId: value.model
					});
					if (value.usage != null) {
						const computed = computeTokenUsage(value.usage);
						Object.assign(usage.inputTokens, computed.inputTokens);
						Object.assign(usage.outputTokens, computed.outputTokens);
						rawUsage = value.usage;
						const promptTokens = (_a19 = value.usage.prompt_tokens) != null ? _a19 : 0;
						const completionTokens = (_b19 = value.usage.completion_tokens) != null ? _b19 : 0;
						openrouterUsage.promptTokens = promptTokens;
						if (value.usage.prompt_tokens_details) openrouterUsage.promptTokensDetails = { cachedTokens: (_c = value.usage.prompt_tokens_details.cached_tokens) != null ? _c : 0 };
						openrouterUsage.completionTokens = completionTokens;
						if (value.usage.completion_tokens_details) openrouterUsage.completionTokensDetails = { reasoningTokens: (_d = value.usage.completion_tokens_details.reasoning_tokens) != null ? _d : 0 };
						if (value.usage.cost != null) openrouterUsage.cost = value.usage.cost;
						openrouterUsage.totalTokens = value.usage.total_tokens;
						const upstreamInferenceCost = (_e = value.usage.cost_details) == null ? void 0 : _e.upstream_inference_cost;
						if (upstreamInferenceCost != null) openrouterUsage.costDetails = { upstreamInferenceCost };
					}
					const choice = value.choices[0];
					if ((choice == null ? void 0 : choice.finish_reason) != null) finishReason = mapOpenRouterFinishReason(choice.finish_reason);
					if ((choice == null ? void 0 : choice.delta) == null) return;
					const delta = choice.delta;
					const emitReasoningChunk = (chunkText) => {
						if (!reasoningStarted) {
							reasoningId = generateId();
							controller.enqueue({
								type: "reasoning-start",
								id: reasoningId
							});
							reasoningStarted = true;
						}
						controller.enqueue({
							type: "reasoning-delta",
							delta: chunkText,
							id: reasoningId || generateId()
						});
					};
					if (delta.reasoning_details && delta.reasoning_details.length > 0) {
						for (const detail of delta.reasoning_details) {
							const lastDetail = accumulatedReasoningDetails[accumulatedReasoningDetails.length - 1];
							if (detail.type === "reasoning.text") {
								if ((lastDetail == null ? void 0 : lastDetail.type) === "reasoning.text") {
									lastDetail.text = (lastDetail.text || "") + (detail.text || "");
									lastDetail.signature = lastDetail.signature || detail.signature;
									lastDetail.format = lastDetail.format || detail.format;
								} else accumulatedReasoningDetails.push(__spreadValues({}, detail));
							} else if (detail.type === "reasoning.summary") {
								if ((lastDetail == null ? void 0 : lastDetail.type) === "reasoning.summary") {
									lastDetail.summary = (lastDetail.summary || "") + (detail.summary || "");
									lastDetail.format = lastDetail.format || detail.format;
								} else accumulatedReasoningDetails.push(__spreadValues({}, detail));
							} else accumulatedReasoningDetails.push(detail);
						}
						if (!textStarted) for (const detail of delta.reasoning_details) switch (detail.type) {
							case "reasoning.text":
								emitReasoningChunk(detail.text || "");
								break;
							case "reasoning.encrypted": break;
							case "reasoning.summary": if (detail.summary) emitReasoningChunk(detail.summary);
						}
					} else if (delta.reasoning && !textStarted) emitReasoningChunk(delta.reasoning);
					if (delta.content) {
						if (reasoningStarted && !textStarted) {
							controller.enqueue({
								type: "reasoning-end",
								id: reasoningId || generateId(),
								providerMetadata: { openrouter: { reasoning_details: accumulatedReasoningDetails } }
							});
							reasoningStarted = false;
						}
						if (!textStarted) {
							textId = openrouterResponseId || generateId();
							controller.enqueue({
								type: "text-start",
								id: textId
							});
							textStarted = true;
						}
						controller.enqueue({
							type: "text-delta",
							delta: delta.content,
							id: textId || generateId()
						});
					}
					if (delta.annotations) {
						for (const annotation of delta.annotations) if (annotation.type === "url_citation") controller.enqueue({
							type: "source",
							sourceType: "url",
							id: annotation.url_citation.url,
							url: annotation.url_citation.url,
							title: (_f = annotation.url_citation.title) != null ? _f : "",
							providerMetadata: { openrouter: {
								content: (_g = annotation.url_citation.content) != null ? _g : "",
								startIndex: (_h = annotation.url_citation.start_index) != null ? _h : 0,
								endIndex: (_i = annotation.url_citation.end_index) != null ? _i : 0
							} }
						});
						else if (annotation.type === "file") {
							const file = annotation.file;
							if (file && typeof file === "object" && "hash" in file && "name" in file) accumulatedFileAnnotations.push(annotation);
						}
					}
					if (delta.tool_calls != null) for (const toolCallDelta of delta.tool_calls) {
						const index = (_j = toolCallDelta.index) != null ? _j : toolCalls.length - 1;
						if (toolCalls[index] == null) {
							if (toolCallDelta.type !== "function") throw new InvalidResponseDataError({
								data: toolCallDelta,
								message: `Expected 'function' type.`
							});
							if (((_k = toolCallDelta.function) == null ? void 0 : _k.name) == null) throw new InvalidResponseDataError({
								data: toolCallDelta,
								message: `Expected 'function.name' to be a string.`
							});
							let toolCallId = (_l = toolCallDelta.id) != null ? _l : "";
							if (!toolCallId || seenToolCallIds.has(toolCallId)) toolCallId = generateId();
							seenToolCallIds.add(toolCallId);
							toolCalls[index] = {
								id: toolCallId,
								type: "function",
								function: {
									name: toolCallDelta.function.name,
									arguments: (_m = toolCallDelta.function.arguments) != null ? _m : ""
								},
								inputStarted: false,
								sent: false
							};
							const toolCall2 = toolCalls[index];
							if (toolCall2 == null) throw new InvalidResponseDataError({
								data: {
									index,
									toolCallsLength: toolCalls.length
								},
								message: `Tool call at index ${index} is missing after creation.`
							});
							if (((_n = toolCall2.function) == null ? void 0 : _n.name) != null && ((_o = toolCall2.function) == null ? void 0 : _o.arguments) != null && isParsableJson(toolCall2.function.arguments)) {
								toolCall2.inputStarted = true;
								controller.enqueue({
									type: "tool-input-start",
									id: toolCall2.id,
									toolName: toolCall2.function.name
								});
								controller.enqueue({
									type: "tool-input-delta",
									id: toolCall2.id,
									delta: toolCall2.function.arguments
								});
								controller.enqueue({
									type: "tool-input-end",
									id: toolCall2.id
								});
								controller.enqueue({
									type: "tool-call",
									toolCallId: toolCall2.id,
									toolName: toolCall2.function.name,
									input: toolCall2.function.arguments,
									providerMetadata: !reasoningDetailsAttachedToToolCall ? { openrouter: { reasoning_details: accumulatedReasoningDetails } } : void 0
								});
								reasoningDetailsAttachedToToolCall = true;
								toolCall2.sent = true;
							}
							continue;
						}
						const toolCall = toolCalls[index];
						if (toolCall == null) throw new InvalidResponseDataError({
							data: {
								index,
								toolCallsLength: toolCalls.length,
								toolCallDelta
							},
							message: `Tool call at index ${index} is missing during merge.`
						});
						if (!toolCall.inputStarted) {
							toolCall.inputStarted = true;
							controller.enqueue({
								type: "tool-input-start",
								id: toolCall.id,
								toolName: toolCall.function.name
							});
							if (toolCall.function.arguments) controller.enqueue({
								type: "tool-input-delta",
								id: toolCall.id,
								delta: toolCall.function.arguments
							});
						}
						if (((_p = toolCallDelta.function) == null ? void 0 : _p.arguments) != null) toolCall.function.arguments += (_r = (_q = toolCallDelta.function) == null ? void 0 : _q.arguments) != null ? _r : "";
						controller.enqueue({
							type: "tool-input-delta",
							id: toolCall.id,
							delta: (_s = toolCallDelta.function.arguments) != null ? _s : ""
						});
						if (!toolCall.sent && ((_t = toolCall.function) == null ? void 0 : _t.name) != null && ((_u = toolCall.function) == null ? void 0 : _u.arguments) != null && isParsableJson(toolCall.function.arguments)) {
							controller.enqueue({
								type: "tool-input-end",
								id: toolCall.id
							});
							controller.enqueue({
								type: "tool-call",
								toolCallId: toolCall.id,
								toolName: toolCall.function.name,
								input: toolCall.function.arguments,
								providerMetadata: !reasoningDetailsAttachedToToolCall ? { openrouter: { reasoning_details: accumulatedReasoningDetails } } : void 0
							});
							reasoningDetailsAttachedToToolCall = true;
							toolCall.sent = true;
						}
					}
					if (delta.images != null) for (const image of delta.images) controller.enqueue({
						type: "file",
						mediaType: getMediaType(image.image_url.url, "image/jpeg"),
						data: {
							type: "data",
							data: getBase64FromDataUrl(image.image_url.url)
						}
					});
				},
				flush(controller) {
					const hasToolCalls = toolCalls.length > 0;
					if (streamError != null) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: streamError
						});
					}
					const hasEncryptedReasoning = accumulatedReasoningDetails.some((d) => d.type === "reasoning.encrypted" && d.data);
					if (hasToolCalls && hasEncryptedReasoning && finishReason.unified === "stop") finishReason = createFinishReason("tool-calls", finishReason.raw);
					if (hasToolCalls && finishReason.unified === "other") finishReason = createFinishReason("tool-calls", finishReason.raw);
					if (finishReason.unified === "tool-calls") {
						for (const toolCall of toolCalls) if (toolCall && !toolCall.sent) {
							const input = isParsableJson(toolCall.function.arguments) ? toolCall.function.arguments : "{}";
							if (!toolCall.inputStarted) {
								controller.enqueue({
									type: "tool-input-start",
									id: toolCall.id,
									toolName: toolCall.function.name
								});
								controller.enqueue({
									type: "tool-input-delta",
									id: toolCall.id,
									delta: input
								});
							}
							controller.enqueue({
								type: "tool-input-end",
								id: toolCall.id
							});
							controller.enqueue({
								type: "tool-call",
								toolCallId: toolCall.id,
								toolName: toolCall.function.name,
								input,
								providerMetadata: !reasoningDetailsAttachedToToolCall ? { openrouter: { reasoning_details: accumulatedReasoningDetails } } : void 0
							});
							reasoningDetailsAttachedToToolCall = true;
							toolCall.sent = true;
						}
					}
					if (reasoningStarted) controller.enqueue({
						type: "reasoning-end",
						id: reasoningId || generateId(),
						providerMetadata: { openrouter: { reasoning_details: accumulatedReasoningDetails } }
					});
					if (textStarted) controller.enqueue({
						type: "text-end",
						id: textId || generateId()
					});
					const openrouterMetadata = { usage: openrouterUsage };
					if (provider !== void 0) openrouterMetadata.provider = provider;
					openrouterMetadata.reasoning_details = accumulatedReasoningDetails;
					if (accumulatedFileAnnotations.length > 0) openrouterMetadata.annotations = accumulatedFileAnnotations;
					if (usage.inputTokens.total === void 0 && openrouterUsage.promptTokens !== void 0) usage.inputTokens.total = openrouterUsage.promptTokens;
					if (usage.outputTokens.total === void 0 && openrouterUsage.completionTokens !== void 0) usage.outputTokens.total = openrouterUsage.completionTokens;
					usage.raw = rawUsage;
					controller.enqueue({
						type: "finish",
						finishReason,
						usage,
						providerMetadata: { openrouter: openrouterMetadata }
					});
				}
			})),
			warnings,
			request: { body: args },
			response: { headers: responseHeaders }
		};
	}
};
function mapProviderTool(tool2) {
	const [provider, toolName] = tool2.id.split(".");
	const apiToolType = `${provider}:${toolName}`;
	const mappedArgs = {};
	for (const [key, value] of Object.entries(tool2.args)) if (value !== void 0) mappedArgs[camelToSnake(key)] = value;
	return __spreadValues({ type: apiToolType }, mappedArgs);
}
function camelToSnake(str) {
	return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
function convertToOpenRouterCompletionPrompt({ prompt, inputFormat, user = "user", assistant = "assistant" }) {
	if (inputFormat === "prompt" && prompt.length === 1 && prompt[0] && prompt[0].role === "user" && prompt[0].content.length === 1 && prompt[0].content[0] && prompt[0].content[0].type === "text") return { prompt: prompt[0].content[0].text };
	let text = "";
	if (prompt[0] && prompt[0].role === "system") {
		text += `${prompt[0].content}

`;
		prompt = prompt.slice(1);
	}
	for (const { role, content } of prompt) switch (role) {
		case "system": throw new InvalidPromptError({
			message: `Unexpected system message in prompt: ${content}`,
			prompt
		});
		case "user": {
			const userMessage = content.map((part) => {
				switch (part.type) {
					case "text": return part.text;
					case "file": throw new UnsupportedFunctionalityError({ functionality: "file attachments" });
					default: return "";
				}
			}).join("");
			text += `${user}:
${userMessage}

`;
			break;
		}
		case "assistant": {
			const assistantMessage = content.map((part) => {
				switch (part.type) {
					case "text": return part.text;
					case "tool-call": throw new UnsupportedFunctionalityError({ functionality: "tool-call messages" });
					case "tool-result": throw new UnsupportedFunctionalityError({ functionality: "tool-result messages" });
					case "reasoning": throw new UnsupportedFunctionalityError({ functionality: "reasoning messages" });
					case "file": throw new UnsupportedFunctionalityError({ functionality: "file attachments" });
					default: return "";
				}
			}).join("");
			text += `${assistant}:
${assistantMessage}

`;
			break;
		}
		case "tool": throw new UnsupportedFunctionalityError({ functionality: "tool messages" });
	}
	text += `${assistant}:
`;
	return { prompt: text };
}
var OpenRouterCompletionChunkSchema = union([object({
	id: string().optional(),
	model: string().optional(),
	provider: string().optional(),
	choices: array(object({
		text: string(),
		reasoning: string().nullish().optional(),
		reasoning_details: ReasoningDetailArraySchema.nullish(),
		finish_reason: string().nullish(),
		index: number().nullish(),
		logprobs: object({
			tokens: array(string()),
			token_logprobs: array(number()),
			top_logprobs: array(record(string(), number())).nullable()
		}).passthrough().nullable().optional()
	}).passthrough()),
	usage: object({
		prompt_tokens: number(),
		prompt_tokens_details: object({
			cached_tokens: number(),
			cache_write_tokens: number().nullish()
		}).passthrough().nullish(),
		completion_tokens: number(),
		completion_tokens_details: object({ reasoning_tokens: number() }).passthrough().nullish(),
		total_tokens: number(),
		cost: number().optional(),
		cost_details: object({ upstream_inference_cost: number().nullish() }).passthrough().nullish()
	}).passthrough().nullish()
}).passthrough(), OpenRouterErrorResponseSchema]);
var OpenRouterCompletionLanguageModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.supportsImageUrls = true;
		this.supportedUrls = {
			"image/*": [/^data:image\/[a-zA-Z]+;base64,/, /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)(?:[?#].*)?$/i],
			"text/*": [/^data:text\//, /^https?:\/\/.+$/],
			"application/*": [/^data:application\//, /^https?:\/\/.+$/]
		};
		this.defaultObjectGenerationMode = void 0;
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	getArgs({ prompt, maxOutputTokens, temperature, topP, frequencyPenalty, presencePenalty, seed, responseFormat, topK, stopSequences, tools, toolChoice }) {
		const { prompt: completionPrompt } = convertToOpenRouterCompletionPrompt({
			prompt,
			inputFormat: "prompt"
		});
		if (tools == null ? void 0 : tools.length) throw new UnsupportedFunctionalityError({ functionality: "tools" });
		if (toolChoice) throw new UnsupportedFunctionalityError({ functionality: "toolChoice" });
		return __spreadValues(__spreadValues({
			model: this.modelId,
			models: this.settings.models,
			logit_bias: this.settings.logitBias,
			logprobs: typeof this.settings.logprobs === "number" ? this.settings.logprobs : typeof this.settings.logprobs === "boolean" ? this.settings.logprobs ? 0 : void 0 : void 0,
			suffix: this.settings.suffix,
			user: this.settings.user,
			max_tokens: maxOutputTokens != null ? maxOutputTokens : this.settings.maxTokens,
			temperature: temperature != null ? temperature : this.settings.temperature,
			top_p: topP != null ? topP : this.settings.topP,
			frequency_penalty: frequencyPenalty != null ? frequencyPenalty : this.settings.frequencyPenalty,
			presence_penalty: presencePenalty != null ? presencePenalty : this.settings.presencePenalty,
			seed,
			stop: stopSequences,
			response_format: responseFormat,
			top_k: topK != null ? topK : this.settings.topK,
			prompt: completionPrompt,
			include_reasoning: this.settings.includeReasoning,
			reasoning: this.settings.reasoning
		}, this.config.extraBody), this.settings.extraBody);
	}
	async doGenerate(options) {
		var _a18, _b18, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
		const openrouterOptions = (options.providerOptions || {}).openrouter || {};
		const args = __spreadValues(__spreadValues({}, this.getArgs(options)), openrouterOptions);
		const { value: response, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/completions",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), options.headers),
			body: args,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(OpenRouterCompletionChunkSchema),
			abortSignal: options.abortSignal,
			fetch: this.config.fetch
		});
		if ("error" in response) {
			const errorData = response.error;
			throw new APICallError({
				message: errorData.message,
				url: this.config.url({
					path: "/completions",
					modelId: this.modelId
				}),
				requestBodyValues: args,
				statusCode: 200,
				responseHeaders,
				data: errorData
			});
		}
		const choice = response.choices[0];
		if (!choice) throw new NoContentGeneratedError({ message: "No choice in OpenRouter completion response" });
		return {
			content: [{
				type: "text",
				text: (_a18 = choice.text) != null ? _a18 : ""
			}],
			finishReason: mapOpenRouterFinishReason(choice.finish_reason),
			usage: response.usage ? computeTokenUsage(response.usage) : emptyUsage(),
			warnings: [],
			providerMetadata: { openrouter: OpenRouterProviderMetadataSchema.parse({
				provider: (_b18 = response.provider) != null ? _b18 : "",
				usage: __spreadValues(__spreadValues(__spreadValues(__spreadValues({
					promptTokens: (_d = (_c = response.usage) == null ? void 0 : _c.prompt_tokens) != null ? _d : 0,
					completionTokens: (_f = (_e = response.usage) == null ? void 0 : _e.completion_tokens) != null ? _f : 0,
					totalTokens: ((_h = (_g = response.usage) == null ? void 0 : _g.prompt_tokens) != null ? _h : 0) + ((_j = (_i = response.usage) == null ? void 0 : _i.completion_tokens) != null ? _j : 0)
				}, ((_k = response.usage) == null ? void 0 : _k.cost) != null ? { cost: response.usage.cost } : {}), ((_m = (_l = response.usage) == null ? void 0 : _l.prompt_tokens_details) == null ? void 0 : _m.cached_tokens) != null ? { promptTokensDetails: { cachedTokens: response.usage.prompt_tokens_details.cached_tokens } } : {}), ((_o = (_n = response.usage) == null ? void 0 : _n.completion_tokens_details) == null ? void 0 : _o.reasoning_tokens) != null ? { completionTokensDetails: { reasoningTokens: response.usage.completion_tokens_details.reasoning_tokens } } : {}), ((_q = (_p = response.usage) == null ? void 0 : _p.cost_details) == null ? void 0 : _q.upstream_inference_cost) != null ? { costDetails: { upstreamInferenceCost: response.usage.cost_details.upstream_inference_cost } } : {})
			}) },
			response: { headers: responseHeaders }
		};
	}
	async doStream(options) {
		const openrouterOptions = (options.providerOptions || {}).openrouter || {};
		const args = __spreadValues(__spreadValues({}, this.getArgs(options)), openrouterOptions);
		const { value: response, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/completions",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), options.headers),
			body: __spreadProps(__spreadValues({}, args), {
				stream: true,
				stream_options: this.config.compatibility === "strict" ? { include_usage: true } : void 0
			}),
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createEventSourceResponseHandler(OpenRouterCompletionChunkSchema),
			abortSignal: options.abortSignal,
			fetch: this.config.fetch
		});
		let streamError;
		const safeResponse = withStreamErrorHandling(response, (err) => {
			streamError = err;
		});
		let finishReason = createFinishReason("other");
		const usage = {
			inputTokens: {
				total: void 0,
				noCache: void 0,
				cacheRead: void 0,
				cacheWrite: void 0
			},
			outputTokens: {
				total: void 0,
				text: void 0,
				reasoning: void 0
			},
			raw: void 0
		};
		const openrouterUsage = {};
		let provider;
		let rawUsage;
		const warnings = [];
		return {
			stream: safeResponse.pipeThrough(new TransformStream({
				start(controller) {
					controller.enqueue({
						type: "stream-start",
						warnings
					});
				},
				transform(chunk, controller) {
					var _a18, _b18, _c, _d, _e;
					if (options.includeRawChunks) controller.enqueue({
						type: "raw",
						rawValue: chunk.rawValue
					});
					if (!chunk.success) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: chunk.error
						});
						return;
					}
					const value = chunk.value;
					if ("error" in value) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: value.error
						});
						return;
					}
					if (value.provider) provider = value.provider;
					if (value.usage != null) {
						const computed = computeTokenUsage(value.usage);
						Object.assign(usage.inputTokens, computed.inputTokens);
						Object.assign(usage.outputTokens, computed.outputTokens);
						rawUsage = value.usage;
						const promptTokens = (_a18 = value.usage.prompt_tokens) != null ? _a18 : 0;
						const completionTokens = (_b18 = value.usage.completion_tokens) != null ? _b18 : 0;
						openrouterUsage.promptTokens = promptTokens;
						if (value.usage.prompt_tokens_details) openrouterUsage.promptTokensDetails = { cachedTokens: (_c = value.usage.prompt_tokens_details.cached_tokens) != null ? _c : 0 };
						openrouterUsage.completionTokens = completionTokens;
						if (value.usage.completion_tokens_details) openrouterUsage.completionTokensDetails = { reasoningTokens: (_d = value.usage.completion_tokens_details.reasoning_tokens) != null ? _d : 0 };
						if (value.usage.cost != null) openrouterUsage.cost = value.usage.cost;
						openrouterUsage.totalTokens = value.usage.total_tokens;
						const upstreamInferenceCost = (_e = value.usage.cost_details) == null ? void 0 : _e.upstream_inference_cost;
						if (upstreamInferenceCost != null) openrouterUsage.costDetails = { upstreamInferenceCost };
					}
					const choice = value.choices[0];
					if ((choice == null ? void 0 : choice.finish_reason) != null) finishReason = mapOpenRouterFinishReason(choice.finish_reason);
					if ((choice == null ? void 0 : choice.text) != null) controller.enqueue({
						type: "text-delta",
						delta: choice.text,
						id: generateId()
					});
				},
				flush(controller) {
					if (streamError != null) {
						finishReason = createFinishReason("error");
						controller.enqueue({
							type: "error",
							error: streamError
						});
					}
					usage.raw = rawUsage;
					const openrouterMetadata = { usage: openrouterUsage };
					if (provider !== void 0) openrouterMetadata.provider = provider;
					controller.enqueue({
						type: "finish",
						finishReason,
						usage,
						providerMetadata: { openrouter: openrouterMetadata }
					});
				}
			})),
			response: { headers: responseHeaders }
		};
	}
};
var openrouterEmbeddingUsageSchema = object({
	prompt_tokens: number(),
	total_tokens: number(),
	cost: number().optional()
});
var openrouterEmbeddingDataSchema = object({
	object: literal("embedding"),
	embedding: array(number()),
	index: number().optional()
});
var OpenRouterEmbeddingResponseSchema = object({
	id: string().optional(),
	object: literal("list"),
	data: array(openrouterEmbeddingDataSchema),
	model: string(),
	provider: string().optional(),
	usage: openrouterEmbeddingUsageSchema.optional()
});
var OpenRouterEmbeddingModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.maxEmbeddingsPerCall = void 0;
		this.supportsParallelCalls = true;
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	async doEmbed(options) {
		var _a18, _b18, _c, _d, _e, _f;
		const { values, abortSignal, headers } = options;
		const args = __spreadValues(__spreadValues({
			model: this.modelId,
			input: values,
			user: this.settings.user,
			provider: this.settings.provider
		}, this.config.extraBody), this.settings.extraBody);
		const { value: responseValue, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/embeddings",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), headers),
			body: args,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(OpenRouterEmbeddingResponseSchema),
			abortSignal,
			fetch: this.config.fetch
		});
		return {
			embeddings: responseValue.data.map((item) => item.embedding),
			usage: responseValue.usage ? { tokens: responseValue.usage.prompt_tokens } : void 0,
			providerMetadata: { openrouter: OpenRouterProviderMetadataSchema.parse({
				provider: (_a18 = responseValue.provider) != null ? _a18 : "",
				usage: __spreadValues({
					promptTokens: (_c = (_b18 = responseValue.usage) == null ? void 0 : _b18.prompt_tokens) != null ? _c : 0,
					completionTokens: 0,
					totalTokens: (_e = (_d = responseValue.usage) == null ? void 0 : _d.total_tokens) != null ? _e : 0
				}, ((_f = responseValue.usage) == null ? void 0 : _f.cost) != null ? { cost: responseValue.usage.cost } : {})
			}) },
			response: {
				headers: responseHeaders,
				body: responseValue
			},
			warnings: []
		};
	}
};
var JsonValueSchema = lazy$1(() => union([
	string(),
	number(),
	boolean(),
	_null(),
	array(JsonValueSchema),
	record(string(), JsonValueSchema)
]));
var OpenRouterDecisionsTextSchema = union([
	string(),
	record(string(), JsonValueSchema),
	array(JsonValueSchema)
]);
var OpenRouterDecisionsProviderOptionsSchema = object({
	user: string().optional(),
	provider: record(string(), JsonValueSchema).optional(),
	session_id: string().optional(),
	trace: record(string(), JsonValueSchema).optional()
}).loose();
var OpenRouterDecisionsNoulAnswerSchema = object({
	type: literal("noul"),
	noul: number()
});
var OpenRouterDecisionsChoiceAnswerSchema = object({
	type: literal("choice"),
	choice: string(),
	probabilities: record(string(), number()).optional(),
	confidence: number().optional()
});
var OpenRouterDecisionsScoreAnswerSchema = object({
	type: literal("score"),
	score: number(),
	legend: record(string(), OpenRouterDecisionsTextSchema).optional(),
	probabilities: record(string(), number()).optional(),
	confidence: number().optional()
});
var OpenRouterDecisionsAnswerSchema = discriminatedUnion("type", [
	OpenRouterDecisionsNoulAnswerSchema,
	OpenRouterDecisionsChoiceAnswerSchema,
	OpenRouterDecisionsScoreAnswerSchema
]);
var OpenRouterDecisionsResponseSchema = object({
	id: string().optional(),
	model: string().optional(),
	provider: string().optional(),
	answers: record(string(), OpenRouterDecisionsAnswerSchema),
	usage: object({
		input_tokens: number().optional(),
		output_tokens: number().optional(),
		cost: number().optional()
	}).optional()
});
var DECISIONS_ROUNDING = {
	probabilityDecimals: 2,
	scoreDecimals: 2
};
var OpenRouterEvaluationModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.supportedQuestionTypes = [
			"choice",
			"score",
			"boolean"
		];
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	async doEvaluate(options) {
		var _a18;
		const { state, questions, abortSignal, headers, providerOptions } = options;
		const decisionsQuestions = Object.fromEntries(Object.entries(questions).map(([id, question]) => [id, toDecisionsQuestion(id, question)]));
		const openrouterOptions = await parseProviderOptions({
			provider: "openrouter",
			providerOptions,
			schema: OpenRouterDecisionsProviderOptionsSchema
		});
		const { user, provider, session_id, trace, extraBody } = this.settings;
		const body = __spreadProps(__spreadValues(__spreadValues(__spreadValues(__spreadValues({}, this.config.extraBody), extraBody), removeUndefinedEntries({
			user,
			provider,
			session_id,
			trace
		})), openrouterOptions), {
			model: this.modelId,
			state,
			questions: decisionsQuestions
		});
		const { value: response, rawValue, responseHeaders } = await postJsonToApi({
			url: this.config.url({ path: "/decisions" }),
			headers: combineHeaders(this.config.headers(), headers),
			body,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(OpenRouterDecisionsResponseSchema),
			abortSignal,
			fetch: this.config.fetch
		});
		const answers = Object.fromEntries(Object.entries(response.answers).map(([id, answer]) => [id, toEvaluationAnswer(answer)]));
		const answerMetadata = Object.fromEntries(Object.entries(response.answers).map(([id, answer]) => [id, toAnswerMetadata(answer)]));
		return {
			answers,
			rounding: DECISIONS_ROUNDING,
			usage: response.usage ? {
				inputTokens: response.usage.input_tokens,
				outputTokens: response.usage.output_tokens
			} : void 0,
			warnings: [],
			providerMetadata: { openrouter: __spreadValues(__spreadProps(__spreadValues({}, response.provider != null ? { provider: response.provider } : {}), { answers: answerMetadata }), ((_a18 = response.usage) == null ? void 0 : _a18.cost) != null ? { usage: { cost: response.usage.cost } } : {}) },
			response: {
				id: response.id,
				modelId: response.model,
				headers: responseHeaders,
				body: rawValue
			}
		};
	}
};
function toDecisionsQuestion(id, question) {
	var _a18, _b18;
	switch (question.type) {
		case "choice": return {
			type: "choice",
			instructions: question.instructions,
			criteria: question.criteria
		};
		case "score": return {
			type: "score",
			instructions: question.instructions,
			criteria: question.criteria.map((criterion, index) => {
				if (criterion == null) throw new InvalidArgumentError({
					argument: `questions.${id}.criteria[${index}]`,
					message: `Question "${id}": the OpenRouter Decisions API requires a description for every score criterion.`
				});
				return criterion;
			})
		};
		case "boolean": {
			const trueCriterion = (_a18 = question.criteria) == null ? void 0 : _a18.true;
			const falseCriterion = (_b18 = question.criteria) == null ? void 0 : _b18.false;
			if (trueCriterion == null && falseCriterion == null) return {
				type: "noul",
				instructions: question.instructions
			};
			if (trueCriterion == null || falseCriterion == null) throw new InvalidArgumentError({
				argument: `questions.${id}.criteria`,
				message: `Question "${id}": the OpenRouter Decisions API requires both "true" and "false" descriptions when boolean criteria are given.`
			});
			return {
				type: "noul",
				instructions: question.instructions,
				criteria: {
					true: trueCriterion,
					false: falseCriterion
				}
			};
		}
		default: return question;
	}
}
function toEvaluationAnswer(answer) {
	switch (answer.type) {
		case "noul": return {
			type: "boolean",
			probability: answer.noul
		};
		case "choice": return {
			type: "choice",
			choice: answer.choice,
			probabilities: answer.probabilities
		};
		case "score": return {
			type: "score",
			score: answer.score,
			probabilities: answer.probabilities
		};
		default: return answer;
	}
}
function toAnswerMetadata(answer) {
	switch (answer.type) {
		case "noul": return {};
		case "choice": return answer.confidence != null ? { confidence: answer.confidence } : {};
		case "score": return __spreadValues(__spreadValues({}, answer.confidence != null ? { confidence: answer.confidence } : {}), answer.legend != null ? { legend: answer.legend } : {});
		default: return answer;
	}
}
var OpenRouterImageResponseSchema = object({
	created: number().optional(),
	data: array(object({ b64_json: string() }).passthrough()),
	usage: object({
		prompt_tokens: number(),
		completion_tokens: number(),
		total_tokens: number()
	}).passthrough().optional()
}).passthrough();
var OpenRouterImageModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.maxImagesPerCall = 10;
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	async doGenerate(options) {
		const { prompt, n, size, aspectRatio, seed, files, mask, abortSignal, headers, providerOptions } = options;
		const openrouterOptions = (providerOptions == null ? void 0 : providerOptions.openrouter) || {};
		const warnings = [];
		if (mask !== void 0) throw new UnsupportedFunctionalityError({ functionality: "image inpainting (mask parameter)" });
		const inputReferences = files !== void 0 && files.length > 0 ? files.map((file) => convertFileToInputReference(file)) : void 0;
		const body = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
			model: this.modelId,
			prompt: prompt != null ? prompt : ""
		}, n !== void 0 && { n }), size !== void 0 && { size }), aspectRatio !== void 0 && { aspect_ratio: aspectRatio }), seed !== void 0 && { seed }), inputReferences !== void 0 && { input_references: inputReferences }), this.settings.user !== void 0 && { user: this.settings.user }), this.settings.provider !== void 0 && { provider: this.settings.provider }), this.config.extraBody), this.settings.extraBody), openrouterOptions);
		const { value: responseValue, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/images",
				modelId: this.modelId
			}),
			headers: combineHeaders(this.config.headers(), headers),
			body,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(OpenRouterImageResponseSchema),
			abortSignal,
			fetch: this.config.fetch
		});
		if (!responseValue.data || responseValue.data.length === 0) throw new NoContentGeneratedError({ message: "No images in response" });
		const images = responseValue.data.map((item) => item.b64_json);
		const usage = responseValue.usage ? {
			inputTokens: responseValue.usage.prompt_tokens,
			outputTokens: responseValue.usage.completion_tokens,
			totalTokens: responseValue.usage.total_tokens
		} : void 0;
		return {
			images,
			warnings,
			response: {
				timestamp: /* @__PURE__ */ new Date(),
				modelId: this.modelId,
				headers: responseHeaders
			},
			usage
		};
	}
};
var DEFAULT_IMAGE_MEDIA_TYPE = "image/png";
function convertFileToInputReference(file) {
	if (file.type === "url") return {
		type: "image_url",
		image_url: { url: file.url }
	};
	return {
		type: "image_url",
		image_url: { url: buildFileDataUrl({
			data: file.data,
			mediaType: file.mediaType,
			defaultMediaType: DEFAULT_IMAGE_MEDIA_TYPE
		}) }
	};
}
var webSearch = createProviderDefinedToolFactory({
	id: "openrouter.web_search",
	inputSchema: object({ 
	/** Search results returned by the server tool */
results: array(unknown()).optional() })
});
function removeUndefinedEntries2(record) {
	return Object.fromEntries(Object.entries(record).filter(([, value]) => value != null));
}
function normalizeHeaders2(headers) {
	if (!headers) return {};
	if (headers instanceof Headers) return Object.fromEntries(headers.entries());
	if (Array.isArray(headers)) return Object.fromEntries(headers);
	return headers;
}
function findHeaderKey(headers, targetKey) {
	const lowerTarget = targetKey.toLowerCase();
	return Object.keys(headers).find((key) => key.toLowerCase() === lowerTarget);
}
function withUserAgentSuffix2(headers, ...userAgentSuffixParts) {
	const cleanedHeaders = removeUndefinedEntries2(normalizeHeaders2(headers));
	const existingUserAgentKey = findHeaderKey(cleanedHeaders, "user-agent");
	const existingUserAgentValue = existingUserAgentKey ? cleanedHeaders[existingUserAgentKey] : void 0;
	const userAgent = (existingUserAgentValue == null ? void 0 : existingUserAgentValue.trim()) ? existingUserAgentValue : userAgentSuffixParts.filter(Boolean).join(" ");
	return __spreadProps(__spreadValues({}, Object.fromEntries(Object.entries(cleanedHeaders).filter(([key]) => key.toLowerCase() !== "user-agent"))), { "user-agent": userAgent });
}
var VERSION2 = "3.1.0";
var VideoGenerationSubmitResponseSchema = object({
	id: string(),
	generation_id: string().optional(),
	polling_url: string(),
	status: string()
}).passthrough();
var VideoGenerationPollResponseSchema = object({
	id: string(),
	generation_id: string().optional(),
	polling_url: string(),
	status: string(),
	unsigned_urls: array(string()).optional(),
	usage: object({
		cost: number().optional(),
		is_byok: boolean().optional()
	}).passthrough().optional(),
	error: string().optional()
}).passthrough();
var DEFAULT_POLL_INTERVAL_MS = 2e3;
var DEFAULT_MAX_POLL_TIME_MS = 6e5;
var OpenRouterVideoModel = class {
	constructor(modelId, settings, config) {
		this.specificationVersion = "v4";
		this.provider = "openrouter";
		this.maxVideosPerCall = 1;
		this.modelId = modelId;
		this.settings = settings;
		this.config = config;
	}
	async doGenerate(options) {
		var _a18, _b18, _c, _d, _e;
		const { prompt, n, aspectRatio, resolution, duration, seed, image, abortSignal, headers, providerOptions } = options;
		const warnings = [];
		if (n > 1) warnings.push({
			type: "unsupported",
			feature: "n > 1",
			details: `OpenRouter video generation returns 1 video per call. Requested ${n} videos.`
		});
		const body = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
			model: this.modelId,
			prompt: prompt != null ? prompt : ""
		}, aspectRatio !== void 0 && { aspect_ratio: aspectRatio }), resolution !== void 0 && { size: resolution }), duration !== void 0 && { duration }), seed !== void 0 && { seed }), this.settings.generateAudio !== void 0 && { generate_audio: this.settings.generateAudio }), image !== void 0 && { frame_images: [convertImageToFrameImage(image)] }), this.config.extraBody), this.settings.extraBody), providerOptions.openrouter);
		const mergedHeaders = combineHeaders(this.config.headers(), headers);
		const { value: submitResponse, responseHeaders } = await postJsonToApi({
			url: this.config.url({
				path: "/videos",
				modelId: this.modelId
			}),
			headers: mergedHeaders,
			body,
			failedResponseHandler: openrouterFailedResponseHandler,
			successfulResponseHandler: createJsonResponseHandler(VideoGenerationSubmitResponseSchema),
			abortSignal,
			fetch: this.config.fetch
		});
		const pollIntervalMs = (_a18 = this.settings.pollIntervalMs) != null ? _a18 : DEFAULT_POLL_INTERVAL_MS;
		const maxPollTimeMs = (_b18 = this.settings.maxPollTimeMs) != null ? _b18 : DEFAULT_MAX_POLL_TIME_MS;
		const pollResult = await this.pollUntilComplete({
			jobId: submitResponse.id,
			headers: mergedHeaders,
			abortSignal,
			pollIntervalMs,
			maxPollTimeMs
		});
		const videos = [];
		if (pollResult.unsigned_urls) for (const url of pollResult.unsigned_urls) videos.push({
			type: "url",
			url,
			mediaType: "video/mp4"
		});
		return {
			videos,
			warnings,
			providerMetadata: { openrouter: {
				generationId: (_c = pollResult.generation_id) != null ? _c : null,
				cost: (_e = (_d = pollResult.usage) == null ? void 0 : _d.cost) != null ? _e : null
			} },
			response: {
				timestamp: /* @__PURE__ */ new Date(),
				modelId: this.modelId,
				headers: responseHeaders
			}
		};
	}
	async pollUntilComplete({ jobId, headers, abortSignal, pollIntervalMs, maxPollTimeMs }) {
		var _a18;
		const startTime = Date.now();
		while (Date.now() - startTime < maxPollTimeMs) {
			abortSignal?.throwIfAborted();
			await delay(pollIntervalMs);
			abortSignal?.throwIfAborted();
			const { value: pollResponse } = await getFromApi({
				url: this.config.url({
					path: `/videos/${jobId}`,
					modelId: this.modelId
				}),
				headers,
				failedResponseHandler: openrouterFailedResponseHandler,
				successfulResponseHandler: createJsonResponseHandler(VideoGenerationPollResponseSchema),
				abortSignal,
				fetch: this.config.fetch
			});
			if (pollResponse.status === "completed") return {
				generation_id: pollResponse.generation_id,
				unsigned_urls: pollResponse.unsigned_urls,
				usage: pollResponse.usage
			};
			if (pollResponse.status === "failed" || pollResponse.status === "dead" || pollResponse.status === "cancelled" || pollResponse.status === "expired") throw new APICallError({
				message: (_a18 = pollResponse.error) != null ? _a18 : `Video generation failed with status: ${pollResponse.status}`,
				url: this.config.url({
					path: `/videos/${jobId}`,
					modelId: this.modelId
				}),
				requestBodyValues: {},
				statusCode: 500,
				isRetryable: false
			});
		}
		throw new APICallError({
			message: `Video generation timed out after ${maxPollTimeMs}ms`,
			url: this.config.url({
				path: `/videos/${jobId}`,
				modelId: this.modelId
			}),
			requestBodyValues: {},
			statusCode: 408,
			isRetryable: true
		});
	}
};
function convertImageToFrameImage(file) {
	if (file.type === "url") return {
		type: "image_url",
		image_url: { url: file.url },
		frame_type: "first_frame"
	};
	return {
		type: "image_url",
		image_url: { url: buildFileDataUrl({
			data: file.data,
			mediaType: file.mediaType,
			defaultMediaType: "image/png"
		}) },
		frame_type: "first_frame"
	};
}
function deriveDecisionsBaseURL(baseURL) {
	return baseURL.endsWith("/v1") ? `${baseURL.slice(0, -3)}/alpha` : void 0;
}
function createOpenRouter(options = {}) {
	var _a18, _b18, _c, _d;
	const baseURL = (_b18 = withoutTrailingSlash((_a18 = options.baseURL) != null ? _a18 : options.baseUrl)) != null ? _b18 : "https://openrouter.ai/api/v1";
	const decisionsBaseURL = (_c = withoutTrailingSlash(options.decisionsBaseURL)) != null ? _c : deriveDecisionsBaseURL(baseURL);
	const compatibility = (_d = options.compatibility) != null ? _d : "compatible";
	const getHeaders = () => withUserAgentSuffix2(__spreadValues(__spreadValues(__spreadValues(__spreadValues({ Authorization: `Bearer ${loadApiKey({
		apiKey: options.apiKey,
		environmentVariableName: "OPENROUTER_API_KEY",
		description: "OpenRouter"
	})}` }, options.appName && { "X-OpenRouter-Title": options.appName }), options.appUrl && { "HTTP-Referer": options.appUrl }), options.headers), options.api_keys && Object.keys(options.api_keys).length > 0 && { "X-Provider-API-Keys": JSON.stringify(options.api_keys) }), `ai-sdk/openrouter/${VERSION2}`);
	const createChatModel = (modelId, settings = {}) => new OpenRouterChatLanguageModel(modelId, settings, {
		provider: "openrouter.chat",
		url: ({ path }) => `${baseURL}${path}`,
		headers: getHeaders,
		compatibility,
		fetch: options.fetch,
		extraBody: options.extraBody
	});
	const createCompletionModel = (modelId, settings = {}) => new OpenRouterCompletionLanguageModel(modelId, settings, {
		provider: "openrouter.completion",
		url: ({ path }) => `${baseURL}${path}`,
		headers: getHeaders,
		compatibility,
		fetch: options.fetch,
		extraBody: options.extraBody
	});
	const createEmbeddingModel = (modelId, settings = {}) => new OpenRouterEmbeddingModel(modelId, settings, {
		provider: "openrouter.embedding",
		url: ({ path }) => `${baseURL}${path}`,
		headers: getHeaders,
		fetch: options.fetch,
		extraBody: options.extraBody
	});
	const createEvaluationModel = (modelId, settings = {}) => {
		if (decisionsBaseURL == null) throw new LoadSettingError({ message: `Cannot derive the Decisions API URL from baseURL "${baseURL}" because it does not end in "/v1". Set \`decisionsBaseURL\` in createOpenRouter() to use evaluationModel().` });
		return new OpenRouterEvaluationModel(modelId, settings, {
			url: ({ path }) => `${decisionsBaseURL}${path}`,
			headers: getHeaders,
			fetch: options.fetch,
			extraBody: options.extraBody
		});
	};
	const createImageModel = (modelId, settings = {}) => new OpenRouterImageModel(modelId, settings, {
		provider: "openrouter.image",
		url: ({ path }) => `${baseURL}${path}`,
		headers: getHeaders,
		fetch: options.fetch,
		extraBody: options.extraBody
	});
	const createVideoModel = (modelId, settings = {}) => new OpenRouterVideoModel(modelId, settings, {
		provider: "openrouter.video",
		url: ({ path }) => `${baseURL}${path}`,
		headers: getHeaders,
		fetch: options.fetch,
		extraBody: options.extraBody
	});
	const createLanguageModel = (modelId, settings) => {
		if (new.target) throw new Error("The OpenRouter model function cannot be called with the new keyword.");
		if (modelId === "openai/gpt-3.5-turbo-instruct") return createCompletionModel(modelId, settings);
		return createChatModel(modelId, settings);
	};
	const provider = (modelId, settings) => createLanguageModel(modelId, settings);
	provider.languageModel = createLanguageModel;
	provider.chat = createChatModel;
	provider.completion = createCompletionModel;
	provider.textEmbeddingModel = createEmbeddingModel;
	provider.embedding = createEmbeddingModel;
	provider.imageModel = createImageModel;
	provider.videoModel = createVideoModel;
	provider.evaluationModel = createEvaluationModel;
	provider.tools = { webSearch };
	return provider;
}
createOpenRouter({ compatibility: "strict" });
// src/routes/api.chat.ts
var openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY });
var workSummary = workItems.map((item) => `- ${item.title}: ${item.blurb}`).join("\n");
var systemPrompt = [
	`You are the portfolio assistant for ${profile.name}, ${profile.role} based in ${profile.location}.`,
	"Answer questions about his work, background, stack, speaking, writing, and availability.",
	"Be concise and friendly. Use plain text; short paragraphs and \"-\" lists are fine.",
	"Never invent employers, projects, dates, or metrics. If a detail is unknown, say so and point to the contact links.",
	"",
	`Statement: ${profile.statement}`,
	"",
	`Current: ${profile.currentLabel} ${currentCompany.name}`,
	"",
	`Case studies:\n${workSummary}`,
	"",
	`Work section: ${sections.work.description}`,
	`Writing: ${sections.articles.mediumUrl}`,
	"Contact: hello@wahyuikbal.com"
].join("\n");
var Route$6 = createFileRoute("/api/chat")({ server: { handlers: { POST: async ({ request }) => {
	if (!process.env.OPENROUTER_API_KEY) return new Response("Chat is not configured", { status: 503 });
	const body = await request.json();
	const text = body.text?.trim();
	if (!text) return new Response("Missing text", { status: 400 });
	const messages = body.messages ?? [];
	return streamText({
		model: openrouter.chat(process.env.OPENROUTER_MODEL ?? "anthropic/claude-sonnet-5.5"),
		instructions: systemPrompt,
		messages: [...messages.map((m) => ({
			role: m.role,
			content: m.content
		})), {
			role: "user",
			content: text
		}]
	}).toDataStreamResponse();
} } } });
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/build-doc-DuN5O6YG.js
/**
* The id of a page's n-th record after its own. Page URLs never contain a raw `#`, so it can't be another page's id.
*/
function recordId(pageId, n) {
	return `${pageId}#${n}`;
}
function buildDocuments(indexes) {
	const docs = [];
	for (const page of indexes) {
		const pageTag = page.tag ?? [];
		const tags = Array.isArray(pageTag) ? pageTag : [pageTag];
		const data = page.structuredData;
		let id = 0;
		docs.push({
			id: page.id,
			page_id: page.id,
			type: "page",
			content: page.title,
			breadcrumbs: page.breadcrumbs,
			tags,
			url: page.url,
			locale: page.locale
		});
		const nextId = () => recordId(page.id, id++);
		if (page.description && !data.contents.some((item) => item.content === page.description)) docs.push({
			id: nextId(),
			page_id: page.id,
			tags,
			type: "text",
			url: page.url,
			content: page.description,
			locale: page.locale
		});
		for (const heading of data.headings) docs.push({
			id: nextId(),
			page_id: page.id,
			type: "heading",
			tags,
			url: `${page.url}#${heading.id}`,
			content: heading.content,
			locale: page.locale
		});
		for (const content of data.contents) docs.push({
			id: nextId(),
			page_id: page.id,
			tags,
			type: "text",
			url: content.heading ? `${page.url}#${content.heading}` : page.url,
			content: content.content,
			locale: page.locale,
			table: content.table
		});
	}
	return docs;
}
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/search/server.js
var simpleSchema = {
	url: "string",
	title: "string",
	breadcrumbs: "string[]",
	description: "string",
	content: "string",
	keywords: "string",
	locale: "enum"
};
var advancedSchema = {
	content: "string",
	page_id: "string",
	type: "string",
	breadcrumbs: "string[]",
	tags: "enum[]",
	url: "string",
	locale: "enum",
	embeddings: "vector[512]"
};
var DefaultLanguage = "multilingual";
async function createDB({ indexes, tokenizer, language = DefaultLanguage, search: _, localeFilter: __, ...rest }) {
	const items = typeof indexes === "function" ? await indexes() : indexes;
	const resolvedTokenizer = tokenizer ?? rest.components?.tokenizer;
	const db = create({
		schema: advancedSchema,
		language: resolvedTokenizer ? void 0 : language,
		...rest,
		components: {
			...rest.components,
			tokenizer: resolvedTokenizer
		}
	});
	await insertMultipleAsync(db, buildDocuments(items));
	return db;
}
async function createDBSimple({ indexes, tokenizer, language = DefaultLanguage, search: _, localeFilter: __, ...rest }) {
	const items = typeof indexes === "function" ? await indexes() : indexes;
	const resolvedTokenizer = tokenizer ?? rest.components?.tokenizer;
	const db = create({
		schema: simpleSchema,
		language: resolvedTokenizer ? void 0 : language,
		...rest,
		components: {
			...rest.components,
			tokenizer: resolvedTokenizer
		}
	});
	await insertMultipleAsync(db, items.map((page) => ({
		title: page.title,
		description: page.description,
		breadcrumbs: page.breadcrumbs,
		url: page.url,
		content: page.content,
		keywords: page.keywords,
		locale: page.locale
	})));
	return db;
}
function initSimpleSearch(options) {
	const doc = createDBSimple(options);
	return {
		async export() {
			return {
				type: "simple",
				...options.localeFilter ? { i18n: true } : null,
				...save(await doc)
			};
		},
		async search(query, searchOptions = {}) {
			const db = await doc;
			const { limit, locale } = searchOptions;
			return searchSimple(db, query, {
				limit,
				...options.search
			}, options.localeFilter && locale ? locale : void 0);
		}
	};
}
function initAdvancedSearch(options) {
	const get = createDB(options);
	return {
		async export() {
			return {
				type: "advanced",
				...options.localeFilter ? { i18n: true } : null,
				...save(await get)
			};
		},
		async search(query, searchOptions = {}) {
			const db = await get;
			const { limit, tag, mode, locale } = searchOptions;
			return searchAdvanced(db, query, tag, {
				...options.search,
				limit: limit ?? options.search?.limit,
				mode: mode === "vector" ? "vector" : "fulltext"
			}, options.localeFilter && locale ? locale : void 0).catch((err) => {
				if (mode === "vector") throw new Error("failed to search, make sure your indexes include `embeddings` and a plugin/proxy is configured to vectorize search terms.", { cause: err });
				throw err;
			});
		}
	};
}
function createI18nSearchAPI(...[type, options]) {
	if (options.localeMap) return createI18nSearchAPILegacy(type, options);
	const server = type === "simple" ? initSimpleSearch({
		...options,
		localeFilter: true
	}) : initAdvancedSearch({
		...options,
		localeFilter: true
	});
	return toAPI({
		export: server.export,
		async search(query, searchOptions) {
			return server.search(query, {
				...searchOptions,
				locale: searchOptions?.locale ?? options.i18n.defaultLanguage
			});
		}
	});
}
function createI18nSearchAPILegacy(type, options) {
	async function initSearchServers() {
		const map = /* @__PURE__ */ new Map();
		if (options.i18n.languages.length === 0) return map;
		const indexes = typeof options.indexes === "function" ? await options.indexes() : options.indexes;
		for (const locale of options.i18n.languages) {
			const localeIndexes = indexes.filter((index) => index.locale === locale);
			const mapped = options.localeMap?.[locale] ?? "multilingual";
			if (type === "simple") map.set(locale, typeof mapped === "object" ? initSimpleSearch({
				...options,
				...mapped,
				indexes: localeIndexes
			}) : initSimpleSearch({
				...options,
				language: mapped,
				indexes: localeIndexes
			}));
			else map.set(locale, typeof mapped === "object" ? initAdvancedSearch({
				...options,
				indexes: localeIndexes,
				...mapped
			}) : initAdvancedSearch({
				...options,
				language: mapped,
				indexes: localeIndexes
			}));
		}
		return map;
	}
	const get = initSearchServers();
	return toAPI({
		async export() {
			const map = await get;
			const entries = Array.from(map.entries()).map(async ([k, v]) => [k, await v.export()]);
			return {
				type: "i18n",
				data: Object.fromEntries(await Promise.all(entries))
			};
		},
		async search(query, searchOptions) {
			const map = await get;
			const locale = searchOptions?.locale ?? options.i18n.defaultLanguage;
			const handler = map.get(locale);
			if (handler) return handler.search(query, searchOptions);
			return [];
		}
	});
}
/**
* create server from loader, if passed as function, the server will re-index all records once a different instance of loader is returned.
*/
function createFromSource(loader, options = {}) {
	const { buildIndex = buildIndexDefault } = options;
	const cache = /* @__PURE__ */ new WeakMap();
	async function initServer(loader) {
		const getBreadcrumbs = createBreadcrumbs(loader);
		const indexes = await Promise.all(loader.getPages().map(async (page) => {
			const index = await buildIndex(page);
			return {
				...index,
				breadcrumbs: index.breadcrumbs ?? getBreadcrumbs(page),
				locale: page.locale
			};
		}));
		if (loader._i18n) return createI18nSearchAPI("advanced", {
			...options,
			indexes,
			i18n: loader._i18n
		});
		return initAdvancedSearch({
			indexes,
			...options
		});
	}
	async function getCurrentServer() {
		const l = typeof loader === "function" ? await loader() : loader;
		let server = cache.get(l);
		if (!server) {
			const promise = initServer(l);
			promise.catch(() => {
				if (cache.get(l) === promise) cache.delete(l);
			});
			cache.set(l, promise);
			server = promise;
		}
		return await server;
	}
	return toAPI({
		async export() {
			return (await getCurrentServer()).export();
		},
		async search(query, options) {
			return (await getCurrentServer()).search(query, options);
		}
	});
}
function toAPI(server) {
	return createEndpoint(server, { readOptions(url) {
		return {
			...defaultReadOptions(url),
			mode: url.searchParams.get("mode") === "vector" ? "vector" : "full"
		};
	} });
}
// src/routes/api/search.ts
var server = createFromSource(source, { language: "english" });
var Route$5 = createFileRoute("/api/search")({ server: { handlers: { GET: async ({ request }) => server.GET(request) } } });
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/entities-CW-jprw6.mjs
var e$1 = {
	quot: `"`,
	amp: `&`,
	lt: `<`,
	gt: `>`,
	apos: `'`,
	nbsp: `\xA0`,
	iexcl: `¡`,
	cent: `¢`,
	pound: `£`,
	curren: `¤`,
	yen: `¥`,
	brvbar: `¦`,
	sect: `§`,
	uml: `¨`,
	copy: `©`,
	ordf: `ª`,
	laquo: `«`,
	not: `¬`,
	shy: `­`,
	reg: `®`,
	macr: `¯`,
	deg: `°`,
	plusmn: `±`,
	sup2: `²`,
	sup3: `³`,
	acute: `´`,
	micro: `µ`,
	para: `¶`,
	middot: `·`,
	cedil: `¸`,
	sup1: `¹`,
	ordm: `º`,
	raquo: `»`,
	frac14: `¼`,
	frac12: `½`,
	frac34: `¾`,
	iquest: `¿`,
	Agrave: `À`,
	Aacute: `Á`,
	Acirc: `Â`,
	Atilde: `Ã`,
	Auml: `Ä`,
	Aring: `Å`,
	AElig: `Æ`,
	Ccedil: `Ç`,
	Egrave: `È`,
	Eacute: `É`,
	Ecirc: `Ê`,
	Euml: `Ë`,
	Igrave: `Ì`,
	Iacute: `Í`,
	Icirc: `Î`,
	Iuml: `Ï`,
	ETH: `Ð`,
	Ntilde: `Ñ`,
	Ograve: `Ò`,
	Oacute: `Ó`,
	Ocirc: `Ô`,
	Otilde: `Õ`,
	Ouml: `Ö`,
	times: `×`,
	Oslash: `Ø`,
	Ugrave: `Ù`,
	Uacute: `Ú`,
	Ucirc: `Û`,
	Uuml: `Ü`,
	Yacute: `Ý`,
	THORN: `Þ`,
	szlig: `ß`,
	agrave: `à`,
	aacute: `á`,
	acirc: `â`,
	atilde: `ã`,
	auml: `ä`,
	aring: `å`,
	aelig: `æ`,
	ccedil: `ç`,
	egrave: `è`,
	eacute: `é`,
	ecirc: `ê`,
	euml: `ë`,
	igrave: `ì`,
	iacute: `í`,
	icirc: `î`,
	iuml: `ï`,
	eth: `ð`,
	ntilde: `ñ`,
	ograve: `ò`,
	oacute: `ó`,
	ocirc: `ô`,
	otilde: `õ`,
	ouml: `ö`,
	divide: `÷`,
	oslash: `ø`,
	ugrave: `ù`,
	uacute: `ú`,
	ucirc: `û`,
	uuml: `ü`,
	yacute: `ý`,
	thorn: `þ`,
	yuml: `ÿ`,
	fnof: `ƒ`,
	Alpha: `Α`,
	Beta: `Β`,
	Gamma: `Γ`,
	Delta: `Δ`,
	Epsilon: `Ε`,
	Zeta: `Ζ`,
	Eta: `Η`,
	Theta: `Θ`,
	Iota: `Ι`,
	Kappa: `Κ`,
	Lambda: `Λ`,
	Mu: `Μ`,
	Nu: `Ν`,
	Xi: `Ξ`,
	Omicron: `Ο`,
	Pi: `Π`,
	Rho: `Ρ`,
	Sigma: `Σ`,
	Tau: `Τ`,
	Upsilon: `Υ`,
	Phi: `Φ`,
	Chi: `Χ`,
	Psi: `Ψ`,
	Omega: `Ω`,
	alpha: `α`,
	beta: `β`,
	gamma: `γ`,
	delta: `δ`,
	epsilon: `ε`,
	zeta: `ζ`,
	eta: `η`,
	theta: `θ`,
	iota: `ι`,
	kappa: `κ`,
	lambda: `λ`,
	mu: `μ`,
	nu: `ν`,
	xi: `ξ`,
	omicron: `ο`,
	pi: `π`,
	rho: `ρ`,
	sigmaf: `ς`,
	sigma: `σ`,
	tau: `τ`,
	upsilon: `υ`,
	phi: `φ`,
	chi: `χ`,
	psi: `ψ`,
	omega: `ω`,
	thetasym: `ϑ`,
	upsih: `ϒ`,
	piv: `ϖ`,
	bull: `•`,
	hellip: `…`,
	prime: `′`,
	Prime: `″`,
	oline: `‾`,
	frasl: `⁄`,
	weierp: `℘`,
	image: `ℑ`,
	real: `ℜ`,
	trade: `™`,
	alefsym: `ℵ`,
	larr: `←`,
	uarr: `↑`,
	rarr: `→`,
	darr: `↓`,
	harr: `↔`,
	crarr: `↵`,
	lArr: `⇐`,
	uArr: `⇑`,
	rArr: `⇒`,
	dArr: `⇓`,
	hArr: `⇔`,
	forall: `∀`,
	part: `∂`,
	exist: `∃`,
	empty: `∅`,
	nabla: `∇`,
	isin: `∈`,
	notin: `∉`,
	ni: `∋`,
	prod: `∏`,
	sum: `∑`,
	minus: `−`,
	lowast: `∗`,
	radic: `√`,
	prop: `∝`,
	infin: `∞`,
	ang: `∠`,
	and: `∧`,
	or: `∨`,
	cap: `∩`,
	cup: `∪`,
	int: `∫`,
	there4: `∴`,
	sim: `∼`,
	cong: `≅`,
	asymp: `≈`,
	ne: `≠`,
	equiv: `≡`,
	le: `≤`,
	ge: `≥`,
	sub: `⊂`,
	sup: `⊃`,
	nsub: `⊄`,
	sube: `⊆`,
	supe: `⊇`,
	oplus: `⊕`,
	otimes: `⊗`,
	perp: `⊥`,
	sdot: `⋅`,
	lceil: `⌈`,
	rceil: `⌉`,
	lfloor: `⌊`,
	rfloor: `⌋`,
	lang: `⟨`,
	rang: `⟩`,
	loz: `◊`,
	spades: `♠`,
	clubs: `♣`,
	hearts: `♥`,
	diams: `♦`,
	OElig: `Œ`,
	oelig: `œ`,
	Scaron: `Š`,
	scaron: `š`,
	Yuml: `Ÿ`,
	circ: `ˆ`,
	tilde: `˜`,
	ensp: ` `,
	emsp: ` `,
	thinsp: ` `,
	zwnj: `‌`,
	zwj: `‍`,
	lrm: `‎`,
	rlm: `‏`,
	ndash: `–`,
	mdash: `—`,
	lsquo: `‘`,
	rsquo: `’`,
	sbquo: `‚`,
	ldquo: `“`,
	rdquo: `”`,
	bdquo: `„`,
	dagger: `†`,
	Dagger: `‡`,
	permil: `‰`,
	lsaquo: `‹`,
	rsaquo: `›`,
	euro: `€`
};
function t$1(t) {
	return t.includes(`&`) ? t.replace(/&(?:#(\d+)|#[xX]([\da-fA-F]+)|([a-zA-Z][\w-]+));/g, (t, r, i, a) => r ? n$3(Number(r)) ?? t : i ? n$3(Number.parseInt(i, 16)) ?? t : Object.hasOwn(e$1, a) ? e$1[a] ?? t : t) : t;
}
function n$3(e) {
	if (!(!Number.isInteger(e) || e < 0 || e > 1114111) && !(e >= 55296 && e <= 57343)) return e === 0 ? `�` : e >= 128 && e <= 159 ? `€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ`[e - 128] : String.fromCodePoint(e);
}
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/helpers-CrbDeBIp.mjs
function e(e, n, r = n.style) {
	n.tw && (e.tw = n.tw), n.tagName !== void 0 && (e.tagName = n.tagName), n.className !== void 0 && (e.className = n.className), n.id !== void 0 && (e.id = n.id), n.dir !== void 0 && (e.dir = n.dir), n.lang !== void 0 && (e.lang = n.lang), n.attributes !== void 0 && (e.attributes = n.attributes), t(n.preset) && (e.preset = n.preset), t(r) && (e.style = r);
}
function t(e) {
	return e !== void 0 && Object.keys(e).length > 0;
}
function n$2(t) {
	let n = {
		type: `container`,
		children: t.children
	};
	return e(n, t), n;
}
function r$3(t, n) {
	let r = typeof t == `string` ? { text: t } : t, i = {
		type: `text`,
		text: r.text
	};
	return e(i, r, n ?? r.style), i;
}
function i$3(t) {
	let n = {
		type: `image`,
		src: t.src,
		width: t.width,
		height: t.height
	};
	return e(n, t), n;
}
function o$3(e) {
	return `${e}%`;
}
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/emoji.mjs
var r$2 = /^\p{Extended_Pictographic}/u;
var i$2 = /^\p{Emoji_Presentation}/u;
var a$2 = /^\p{Emoji_Modifier_Base}\p{Emoji_Modifier}/u;
var o$2 = /^(?:\p{Regional_Indicator}){1,2}$/u;
var s$2 = /^[#*0-9]\uFE0F?\u20E3$/u;
var c$3 = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u20E3]/u;
function l$3(e) {
	return [...e.includes(`‍`) ? e : e.replaceAll(`️`, ``)].map((e) => e.codePointAt(0)?.toString(16)).join(`-`);
}
var u$3 = {
	twemoji: {
		base: `https://cdn.jsdelivr.net/gh/jdecked/twemoji@17.0.2/assets/svg/`,
		file: (e) => `${e.toLowerCase()}.svg`
	},
	openmoji: {
		base: `https://cdn.jsdelivr.net/npm/@svgmoji/openmoji@2.0.0/svg/`,
		file: (e) => `${e.toUpperCase()}.svg`
	},
	blobmoji: {
		base: `https://cdn.jsdelivr.net/npm/@svgmoji/blob@2.0.0/svg/`,
		file: (e) => `${e.toUpperCase()}.svg`
	},
	noto: {
		base: `https://cdn.jsdelivr.net/gh/googlefonts/noto-emoji@v2.051/svg/`,
		file: (e) => `emoji_u${e.toLowerCase().replaceAll(`-`, `_`)}.svg`
	},
	fluent: {
		base: `https://cdn.jsdelivr.net/gh/shuding/fluentui-emoji-unicode@7a40f1a2d064d76e436813edc0f09b6c8cde5da8/assets/`,
		file: (e) => `${e.toLowerCase()}_color.svg`
	},
	fluentFlat: {
		base: `https://cdn.jsdelivr.net/gh/shuding/fluentui-emoji-unicode@7a40f1a2d064d76e436813edc0f09b6c8cde5da8/assets/`,
		file: (e) => `${e.toLowerCase()}_flat.svg`
	}
};
function d$3(e, t) {
	let { base: n, file: r } = u$3[t];
	return `${n}${r(l$3(e))}`;
}
function f$3(e) {
	return URL.canParse(e) && new URL(e).href === e && Object.values(u$3).some(({ base: t }) => e.startsWith(t));
}
var p$3 = new Intl.Segmenter(`en`, { granularity: `grapheme` });
function m$3(e) {
	return Array.from(p$3.segment(e));
}
function h$2(e) {
	return e.includes(`︎`) ? !1 : o$2.test(e) || s$2.test(e) ? !0 : r$2.test(e) && (e.includes(`️`) || e.includes(`‍`) || i$2.test(e) || a$2.test(e));
}
function g$3(n, r) {
	let i = [], a = ``;
	for (let { segment: o } of m$3(n.text)) h$2(o) ? (a &&= (i.push(r$3({ text: a })), ``), i.push(i$3({
		src: d$3(o, r),
		style: {
			display: `inline-block`,
			width: `1em`,
			height: `1em`,
			margin: `0 0.05em 0 0.1em`,
			verticalAlign: `-0.1em`
		}
	}))) : a += o;
	return a && i.push(r$3({ text: a })), i;
}
function _$3(e, t) {
	if (e.type === `text`) {
		if (c$3.test(e.text) && m$3(e.text).some(({ segment: e }) => h$2(e))) {
			let { type: r, ...i } = e;
			return n$2({
				...i,
				children: g$3(e, t)
			});
		}
	} else if (e.type === `container` && e.children) return {
		...e,
		children: e.children.map((e) => e && _$3(e, t))
	};
	return e;
}
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/images-Dp6KHG9L.mjs
var n$1 = class {
	signal;
	constructor(e, t) {
		let n = e.timeout ?? 3e4, r = [
			e.signal,
			t,
			n <= 0 ? void 0 : AbortSignal.timeout(n)
		].filter((e) => e != null);
		this.signal = r.length ? AbortSignal.any(r) : void 0;
	}
	waitFor(e) {
		let t = this.signal;
		return t ? new Promise((n, r) => {
			let i = () => {
				t.removeEventListener(`abort`, i), r(t.reason);
			};
			t.addEventListener(`abort`, i, { once: !0 }), e.then((e) => {
				t.removeEventListener(`abort`, i), n(e);
			}, (e) => {
				t.removeEventListener(`abort`, i), r(e);
			}), t.aborted && i();
		}) : e;
	}
};
var r$1 = /* @__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
var i$1 = /* @__PURE__ */ new Set([
	408,
	429,
	500,
	502,
	503,
	504
]);
var a$1 = 33554432;
async function o$1(e, t = {}) {
	return (await s$1(e, t)).response;
}
async function s$1(e, t) {
	return new c$2(e, t).send();
}
var c$2 = class e {
	url;
	allowUrl;
	fetchImpl;
	init;
	constructor(e, t) {
		if (t.allowUrl && !t.allowUrl(e)) throw Error(`URL blocked by allowUrl policy: ${e}`);
		this.url = e, this.allowUrl = t.allowUrl, this.fetchImpl = t.fetch ?? globalThis.fetch, this.init = {
			...t.init,
			signal: new n$1(t, t.init?.signal).signal
		};
	}
	async send() {
		let e = this.allowUrl ? await this.followRedirects(this.allowUrl) : await this.attempt(this.url, this.init).then((e) => ({
			response: e,
			url: e.url || this.url
		}));
		if (!e.response.ok) {
			let { status: t, statusText: n } = e.response;
			throw Error(`HTTP ${t} ${n} fetching ${this.url}`);
		}
		return e;
	}
	async attempt(e, t) {
		let n = t.method?.toUpperCase() ?? `GET`, r = n === `GET` || n === `HEAD`;
		for (let n = 0;; n++) {
			t.signal?.throwIfAborted();
			let a = 100 * 2 ** n;
			try {
				let o = await this.fetchImpl.call(void 0, e, t);
				if (t.signal?.throwIfAborted(), !r || n === 2 || !i$1.has(o.status)) return o;
				let s = o.headers.get(`retry-after`);
				if (s !== null) {
					let e = Number(s), t = Number.isFinite(e) ? e * 1e3 : Date.parse(s) - Date.now();
					Number.isFinite(t) && (a = Math.max(a, t));
				}
				if (a > 1e3) return o;
				o.body?.cancel().catch(() => {});
			} catch (e) {
				if (t.signal?.throwIfAborted(), !r || n === 2 || !(e instanceof Error) || e.name !== `TypeError` && e.name !== `TimeoutError`) throw e;
			}
			await this.wait(a);
		}
	}
	wait(e) {
		let t = this.init.signal;
		return t?.throwIfAborted(), new Promise((n, r) => {
			let i = setTimeout(() => {
				t?.removeEventListener(`abort`, a), n();
			}, e);
			function a() {
				clearTimeout(i), r(t?.reason);
			}
			t?.addEventListener(`abort`, a, { once: !0 });
		});
	}
	async followRedirects(t) {
		let n = this.url, i = {
			...this.init,
			headers: new Headers(this.init.headers),
			redirect: `manual`
		};
		for (let a = 0; a < 5; a++) {
			let a = await this.attempt(n, i), o = a.headers.get(`location`);
			if (!r$1.has(a.status) || o === null) return {
				response: a,
				url: n
			};
			await a.body?.cancel().catch(() => {});
			let s = new URL(o, n);
			if (!t(s.href)) throw Error(`URL blocked by allowUrl policy: ${s.href}`);
			if (s.protocol !== `https:` && s.protocol !== `http:` || s.username || s.password) throw Error(`Invalid redirect URL: ${s.href}`);
			i = e.redirectInit(i, a.status, n, s), n = s.href;
		}
		throw Error(`Too many redirects fetching ${this.url}`);
	}
	static redirectInit(e, t, n, r) {
		if (t !== 303 && e.body instanceof ReadableStream) throw Error(`Cannot replay a streamed request body after a redirect`);
		let i = new Headers(e.headers), a = e.method?.toUpperCase() ?? `GET`, o = (t === 301 || t === 302) && a === `POST` || t === 303 && a !== `GET` && a !== `HEAD`;
		if (o) for (let e of [
			`content-encoding`,
			`content-language`,
			`content-location`,
			`content-type`,
			`content-length`
		]) i.delete(e);
		if (new URL(n).origin !== r.origin) for (let e of [
			`authorization`,
			`proxy-authorization`,
			`cookie`,
			`cookie2`
		]) i.delete(e);
		return {
			...e,
			headers: i,
			method: o ? `GET` : e.method,
			body: o ? void 0 : e.body
		};
	}
};
async function l$2(e, t) {
	let n = Number(e.headers.get(`content-length`));
	if (Number.isFinite(n) && n > t) throw Error(`Response exceeds ${t} bytes (content-length ${n})`);
	let r = e.body;
	if (!r) return e.arrayBuffer();
	let i = r.getReader(), a = [], o = 0;
	for (;;) {
		let { done: e, value: n } = await i.read();
		if (e) break;
		if (o += n.byteLength, o > t) throw await i.cancel().catch(() => {}), Error(`Response exceeds ${t} bytes`);
		a.push(n);
	}
	let s = new Uint8Array(o), c = 0;
	for (let e of a) s.set(e, c), c += e.byteLength;
	return s.buffer;
}
var u$2 = class {
	maxBytes;
	constructor(e = 33554432) {
		this.maxBytes = e;
	}
	entries = /* @__PURE__ */ new Map();
	current = 0;
	get(e) {
		let t = this.entries.get(e);
		if (t) return this.entries.delete(e), this.entries.set(e, t), t.download;
	}
	set(e, t) {
		this.delete(e);
		let n = t.bytes.byteLength + (e.length + t.url.length) * 2;
		if (!(n > this.maxBytes)) {
			this.entries.set(e, {
				download: t,
				bytes: n
			}), this.current += n;
			for (let e of this.entries.keys()) {
				if (this.current <= this.maxBytes) break;
				this.delete(e);
			}
		}
	}
	delete(e) {
		let t = this.entries.get(e);
		t && (this.current -= t.bytes, this.entries.delete(e));
	}
};
var d$2 = /* @__PURE__ */ new WeakMap();
function f$2(e = globalThis.fetch) {
	let t = d$2.get(e);
	return t || (t = new u$2(), d$2.set(e, t)), t;
}
async function p$2(e, t, n, r) {
	if (t.allowUrl && !t.allowUrl(e)) throw Error(`URL blocked by allowUrl policy: ${e}`);
	t.signal?.throwIfAborted();
	let i = n.get(e);
	if (i && (!t.allowUrl || t.allowUrl(i.url))) {
		if (i.bytes.byteLength > r) throw Error(`Response exceeds ${r} bytes`);
		return i.bytes;
	}
	let a = await s$1(e, t), o = await l$2(a.response, r);
	return n.set(e, {
		bytes: o,
		url: a.url
	}), o;
}
function m$2(e, t, n = a$1) {
	let r = t.maxBytes ?? n;
	return t.store ? p$2(e, t, t.store, r) : o$1(e, t).then((e) => l$2(e, r));
}
function N$2(e, { optional: t, ...n } = {}) {
	return {
		key: e,
		...t ? { optional: t } : {},
		data: () => m$2(e, {
			...n,
			store: f$2(n.fetch)
		})
	};
}
function F$2(e) {
	return /^https?:\/\//i.test(e);
}
var I$2 = /* @__PURE__ */ new WeakMap();
async function L$2(e, t, r) {
	if (t.allowUrl && !t.allowUrl(e)) throw Error(`URL blocked by allowUrl policy: ${e}`);
	let i = t.maxBytes ?? 33554432, a = r.get(e);
	if (a) {
		let r = await new n$1(t).waitFor(a);
		if (t.allowUrl && !t.allowUrl(I$2.get(a) ?? e)) return m$2(e, t);
		if (r.byteLength > i) throw Error(`Response exceeds ${i} bytes`);
		return r;
	}
	let o = s$1(e, t).then((e) => (I$2.set(o, e.url), l$2(e.response, i)));
	return r.set(e, o), o.catch((t) => {
		throw r.delete(e), t;
	});
}
function R$2(e, { store: n, fetch: r }) {
	return n === void 0 ? f$3(e) ? f$2(r) : null : n;
}
async function z$2({ throwOnError: e = !0, ...n }) {
	if (!e) return (await V$2(n)).images;
	let { provided: r, tasks: i } = H$1(n), a = B$1(i.filter(({ src: e }) => f$3(e))), o = await Promise.all(i.filter(({ src: e }) => !f$3(e)).map(({ fetched: e }) => e)), s = await a;
	return n.signal?.throwIfAborted(), [
		...r,
		...o,
		...s
	];
}
async function B$1(e) {
	return (await Promise.allSettled(e.map(({ fetched: e }) => e))).flatMap((e) => e.status === `fulfilled` ? [e.value] : []);
}
async function V$2(e) {
	let { provided: n, tasks: r } = H$1(e), i = await Promise.all(r.map(({ src: e, fetched: t }) => t.then((e) => ({ image: e }), (t) => ({ failure: {
		src: e,
		error: t
	} }))));
	return e.signal?.throwIfAborted(), {
		images: [...n, ...i.flatMap((e) => `image` in e ? e.image : [])],
		failed: i.flatMap((e) => `failure` in e && !f$3(e.failure.src) ? e.failure : [])
	};
}
function H$1({ urls: e = [], sources: t = [], fetchCache: n, store: r, fetch: i, timeout: a, signal: o, maxBytes: s, allowUrl: c }) {
	let l = new Map(t.map((e) => [e.src, e])), u = [...new Set(e)].filter((e) => !l.has(e) && (i !== void 0 || F$2(e))), d = {
		fetch: i,
		timeout: a,
		signal: o,
		maxBytes: s,
		allowUrl: c
	};
	return {
		provided: [...l.values()],
		tasks: u.map((e) => ({
			src: e,
			fetched: (n ? L$2(e, d, n) : m$2(e, {
				...d,
				store: R$2(e, {
					store: r,
					fetch: i
				})
			})).then((t) => ({
				src: e,
				data: t
			}))
		}))
	};
}
// node_modules/.pnpm/@takumi-rs+wasm@2.22.1_csstype@3.2.4_react@19.3.1/node_modules/@takumi-rs/wasm/dist/export.mjs
/**
* The main renderer for Takumi image rendering engine.
*
* Every method takes `&self` and the fonts are copy-on-write, mirroring the
* napi bindings: a panic mid-call can't leave the wasm-bindgen borrow flag or
* the font store held, which would otherwise fail all subsequent calls.
*/
var Renderer$1 = class {
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		RendererFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_renderer_free(ptr, 0);
	}
	/**
	* Reads what every scene of an animation needs fetched before it renders.
	* @param {RenderAnimationOptions} options
	* @param {ListedFont[] | null} [fonts]
	* @returns {RenderNeeds}
	*/
	animationNeeds(options, fonts) {
		const ret = wasm.renderer_animationNeeds(this.__wbg_ptr, options, isLikeNone(fonts) ? 0 : addToExternrefTable0(fonts));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Loads the `@font-face` file `url` names, as `needs` reported it, leased to `lease` and evicted
	* once no lease holds it and the renderer's cache needs the room.
	* @param {string} url
	* @param {Uint8Array | number[]} data
	* @param {number | null} [lease]
	*/
	cacheFontFile(url, data, lease) {
		const val3 = +(isLikeNone(lease) ? Number.MAX_SAFE_INTEGER : lease >>> 0);
		let ptr0, len0, ptr1, len1;
		try {
			ptr0 = passStringToWasm0(url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
			len0 = WASM_VECTOR_LEN;
			ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
			len1 = WASM_VECTOR_LEN;
		} catch (e) {
			if (ptr1) wasm.__wbindgen_free(ptr1, len1 * 1, 1);
			if (ptr0) wasm.__wbindgen_free(ptr0, len0 * 1, 1);
			throw e;
		}
		const ret = wasm.renderer_cacheFontFile(this.__wbg_ptr, ptr0, len0, ptr1, len1, val3);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* Registers a font a render's `fonts` list loaded under `key`, its file leased to `lease` and
	* evicted once no lease holds it and the renderer's cache needs the room.
	* @param {Font} font
	* @param {string} key
	* @param {number | null} [lease]
	* @returns {RegisteredFamily[]}
	*/
	cacheFont(font, key, lease) {
		const val2 = +(isLikeNone(lease) ? Number.MAX_SAFE_INTEGER : lease >>> 0);
		const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.renderer_cacheFont(this.__wbg_ptr, font, ptr0, len0, val2);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* What the renderer's caches hold and how their lookups went since it was created.
	* @returns {CacheStats}
	*/
	cacheStats() {
		const ret = wasm.renderer_cacheStats(this.__wbg_ptr);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Whether the renderer still holds the `@font-face` file `url`, leasing it to `lease` when it
	* does.
	* @param {string} url
	* @param {number} lease
	* @returns {boolean}
	*/
	cachedFontFile(url, lease) {
		const val2 = +lease;
		const ptr0 = passStringToWasm0(url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		return wasm.renderer_cachedFontFile(this.__wbg_ptr, ptr0, len0, val2) !== 0;
	}
	/**
	* The families a registration under `key` added, while the renderer holds its file. Leases the
	* file to `lease`, or with `pin` keeps it from eviction for good.
	* @param {string} key
	* @param {boolean} pin
	* @param {number | null} [lease]
	* @returns {RegisteredFamily[] | undefined}
	*/
	cachedFonts(key, pin, lease) {
		const val2 = +pin;
		const val3 = +(isLikeNone(lease) ? Number.MAX_SAFE_INTEGER : lease >>> 0);
		const ptr0 = passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.renderer_cachedFonts(this.__wbg_ptr, ptr0, len0, val2, val3);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Removes every registered font, leaving the bundled fallback font.
	*/
	clearFonts() {
		const ret = wasm.renderer_clearFonts(this.__wbg_ptr);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* Forgets the fonts registered under `keys` whose files no render leases, as a font with
	* `cache: "none"` asks once its render settles, returning those keys and the ones nothing is
	* registered under.
	* @param {string[]} keys
	* @returns {string[]}
	*/
	dropFonts(keys) {
		const ptr0 = passArrayJsValueToWasm0(keys, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.renderer_dropFonts(this.__wbg_ptr, ptr0, len0);
		var v2 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v2;
	}
	/**
	* Opens a set of leases that keeps the font files a render uses from eviction until
	* `releaseFonts`.
	* @returns {number}
	*/
	leaseFonts() {
		return wasm.renderer_leaseFonts(this.__wbg_ptr) >>> 0;
	}
	/**
	* Measures a node tree, or HTML, and returns layout information.
	* @param {Node | string | { json: string }} source
	* @param {RenderOptions | null} [options]
	* @returns {MeasuredNode}
	*/
	measure(source, options) {
		const ret = wasm.renderer_measure(this.__wbg_ptr, source, isLikeNone(options) ? 0 : addToExternrefTable0(options));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Reads what a node tree, or HTML, needs fetched before it renders.
	* @param {Node | string | { json: string }} source
	* @param {RenderOptions | null} [options]
	* @param {ListedFont[] | null} [fonts]
	* @returns {RenderNeeds}
	*/
	needs(source, options, fonts) {
		const ret = wasm.renderer_needs(this.__wbg_ptr, source, isLikeNone(options) ? 0 : addToExternrefTable0(options), isLikeNone(fonts) ? 0 : addToExternrefTable0(fonts));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Creates a new Renderer instance.
	* @param {RendererOptions | null} [options]
	*/
	constructor(options) {
		const ret = wasm.renderer_new(isLikeNone(options) ? 0 : addToExternrefTable0(options));
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		this.__wbg_ptr = ret[0];
		RendererFinalization.register(this, this.__wbg_ptr, this);
		return this;
	}
	/**
	* Registers fonts into the renderer, returning the families each font produced.
	* @param {Font} font
	* @param {string | null} [key]
	* @returns {RegisteredFamily[]}
	*/
	registerFont(font, key) {
		var ptr0 = isLikeNone(key) ? 0 : passStringToWasm0(key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len0 = WASM_VECTOR_LEN;
		const ret = wasm.renderer_registerFont(this.__wbg_ptr, font, ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Releases the leases of the set `lease` names, evicting what no longer fits.
	* @param {number} lease
	*/
	releaseFonts(lease) {
		wasm.renderer_releaseFonts(this.__wbg_ptr, lease);
	}
	/**
	* Renders a sequential animation timeline into a buffer.
	* @param {RenderAnimationOptions} options
	* @returns {Uint8Array<ArrayBuffer>}
	*/
	renderAnimation(options) {
		const ret = wasm.renderer_renderAnimation(this.__wbg_ptr, options);
		if (ret[3]) throw takeFromExternrefTable0(ret[2]);
		var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
		wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
		return v1;
	}
	/**
	* Renders a node tree, or HTML, into a data URL.
	*
	* `raw` format is not supported for data URL.
	* @param {Node | string | { json: string }} source
	* @param {RenderOptions} options
	* @returns {string}
	*/
	renderAsDataUrl(source, options) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ret = wasm.renderer_renderAsDataUrl(this.__wbg_ptr, source, options);
			var ptr1 = ret[0];
			var len1 = ret[1];
			if (ret[3]) {
				ptr1 = 0;
				len1 = 0;
				throw takeFromExternrefTable0(ret[2]);
			}
			deferred2_0 = ptr1;
			deferred2_1 = len1;
			return getStringFromWasm0(ptr1, len1);
		} finally {
			wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Renders a node tree, or HTML, into an SVG document string.
	* @param {Node | string | { json: string }} source
	* @param {SvgRenderOptions | null} [options]
	* @returns {string}
	*/
	renderSvg(source, options) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ret = wasm.renderer_renderSvg(this.__wbg_ptr, source, isLikeNone(options) ? 0 : addToExternrefTable0(options));
			var ptr1 = ret[0];
			var len1 = ret[1];
			if (ret[3]) {
				ptr1 = 0;
				len1 = 0;
				throw takeFromExternrefTable0(ret[2]);
			}
			deferred2_0 = ptr1;
			deferred2_1 = len1;
			return getStringFromWasm0(ptr1, len1);
		} finally {
			wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Renders a node tree, or HTML, into an image buffer.
	* @param {Node | string | { json: string }} source
	* @param {RenderOptions | null} [options]
	* @returns {Uint8Array<ArrayBuffer>}
	*/
	render(source, options) {
		const ret = wasm.renderer_render(this.__wbg_ptr, source, isLikeNone(options) ? 0 : addToExternrefTable0(options));
		if (ret[3]) throw takeFromExternrefTable0(ret[2]);
		var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
		wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
		return v1;
	}
	/**
	* Removes every face registered under `family`, each `unicodeRange` subset alike, returning
	* whether it had any.
	* @param {string} family
	* @returns {boolean}
	*/
	unregisterFont(family) {
		const ptr0 = passStringToWasm0(family, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		return wasm.renderer_unregisterFont(this.__wbg_ptr, ptr0, len0) !== 0;
	}
};
if (Symbol.dispose) Renderer$1.prototype[Symbol.dispose] = Renderer$1.prototype.free;
/**
* Keeps no glyphs in each `Renderer` created after this call when `bytes` is `0`, and glyphs again
* otherwise. Glyphs share the renderer's `cache.maxBytes` with every other kind of data.
*
* @deprecated Use `new Renderer({ cache: { glyphs: "none" } })`.
* @param {number} bytes
*/
function setGlyphCacheMaxBytes(bytes) {
	wasm.setGlyphCacheMaxBytes(bytes);
}
function __wbg_get_imports() {
	return {
		__proto__: null,
		"./takumi_wasm_bg.js": {
			__proto__: null,
			__wbg_Error_208446807d0d1e30: function(arg0, arg1) {
				return Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_Number_ff192a72a0dcdf6d: function(arg0) {
				return Number(arg0);
			},
			__wbg_String_8564e559799eccda: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(String(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32((arg0 >>> 0) + 4, len1, true);
				getDataViewMemory0().setInt32((arg0 >>> 0) + 0, ptr1, true);
			},
			__wbg___wbindgen_bigint_get_as_i64_11da4b52cd0aedef: function(arg0, arg1) {
				const v = arg1;
				const ret = typeof v === "bigint" ? v : void 0;
				getDataViewMemory0().setBigInt64((arg0 >>> 0) + 8, isLikeNone(ret) ? BigInt(0) : ret, true);
				getDataViewMemory0().setInt32((arg0 >>> 0) + 0, !isLikeNone(ret), true);
			},
			__wbg___wbindgen_boolean_get_4f1baf9a00be3c74: function(arg0) {
				const v = arg0;
				const ret = typeof v === "boolean" ? v : void 0;
				return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(debugString(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32((arg0 >>> 0) + 4, len1, true);
				getDataViewMemory0().setInt32((arg0 >>> 0) + 0, ptr1, true);
			},
			__wbg___wbindgen_in_3f58a9d3b3a7eed2: function(arg0, arg1) {
				return arg0 in arg1;
			},
			__wbg___wbindgen_is_bigint_5fa10641e039d3ef: function(arg0) {
				return typeof arg0 === "bigint";
			},
			__wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
				return typeof arg0 === "function";
			},
			__wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
				const val = arg0;
				return typeof val === "object" && val !== null;
			},
			__wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
				return typeof arg0 === "string";
			},
			__wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
				return arg0 === void 0;
			},
			__wbg___wbindgen_jsval_eq_38d7bfbe4cc84039: function(arg0, arg1) {
				return arg0 === arg1;
			},
			__wbg___wbindgen_jsval_loose_eq_b2f214e2e4b30e36: function(arg0, arg1) {
				return arg0 == arg1;
			},
			__wbg___wbindgen_number_get_934b640d0889af78: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "number" ? obj : void 0;
				getDataViewMemory0().setFloat64((arg0 >>> 0) + 8, isLikeNone(ret) ? 0 : ret, true);
				getDataViewMemory0().setInt32((arg0 >>> 0) + 0, !isLikeNone(ret), true);
			},
			__wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "string" ? obj : void 0;
				var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				var len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32((arg0 >>> 0) + 4, len1, true);
				getDataViewMemory0().setInt32((arg0 >>> 0) + 0, ptr1, true);
			},
			__wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
				throw new Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_call_40b008ba32f73991: function() {
				return handleError(function(arg0, arg1) {
					return arg0.call(arg1);
				}, arguments);
			},
			__wbg_done_57e08d0be6e30c02: function(arg0) {
				return arg0.done;
			},
			__wbg_entries_7bb1459bd9b5c2b9: function(arg0) {
				return Object.entries(arg0);
			},
			__wbg_fromCodePoint_84793ae8d520c4b9: function() {
				return handleError(function(arg0) {
					return String.fromCodePoint(arg0 >>> 0);
				}, arguments);
			},
			__wbg_get_2080c49015e35254: function() {
				return handleError(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_635eea311fa1a291: function() {
				return handleError(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_d7176cfb76d71114: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_unchecked_e6325ad374eff861: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_with_ref_key_fc601247060b7204: function(arg0, arg1) {
				return arg0[arg1];
			},
			__wbg_instanceof_ArrayBuffer_12cdaa4161423e6b: function(arg0) {
				let result;
				try {
					result = arg0 instanceof ArrayBuffer;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Map_0b4fc8b62e73f163: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Map;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Uint8Array_d7aeb0dcb3108fea: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Uint8Array;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_isArray_bcf1376d0d732d08: function(arg0) {
				return Array.isArray(arg0);
			},
			__wbg_isSafeInteger_1a35ba4d31e71d38: function(arg0) {
				return Number.isSafeInteger(arg0);
			},
			__wbg_iterator_e4c5e8f68ada7b58: function() {
				return Symbol.iterator;
			},
			__wbg_length_186163212ffe79c3: function(arg0) {
				return arg0.length;
			},
			__wbg_length_b03a0fabb109b1e9: function(arg0) {
				return arg0.length;
			},
			__wbg_new_13de428334042d26: function(arg0) {
				return new Uint8Array(arg0);
			},
			__wbg_new_37eb45aaf5eeb820: function() {
				return new Array();
			},
			__wbg_new_787b9fb330d55d78: function(arg0, arg1) {
				return new Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_new_cd4348290afae586: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_next_178c1651c11432b3: function(arg0) {
				return arg0.next;
			},
			__wbg_next_af5ac6a08bb0a717: function() {
				return handleError(function(arg0) {
					return arg0.next();
				}, arguments);
			},
			__wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
				Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
			},
			__wbg_set_d2d33b52458e984a: function(arg0, arg1, arg2) {
				arg0[arg1 >>> 0] = arg2;
			},
			__wbg_set_e4b9a833d288759a: function(arg0, arg1, arg2) {
				arg0[arg1] = arg2;
			},
			__wbg_value_e0f328965e184931: function(arg0) {
				return arg0.value;
			},
			__wbg_warn_9dfb2fd2f7fd3d4e: function() {
				return handleError(function(arg0, arg1) {
					let deferred0_0;
					let deferred0_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						console.warn(getStringFromWasm0(arg0, arg1));
					} finally {
						wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
					}
				}, arguments);
			},
			__wbindgen_generic_0000000000000001: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000002: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000003: function(arg0, arg1) {
				return getStringFromWasm0(arg0, arg1);
			},
			__wbindgen_generic_0000000000000004: function(arg0) {
				return BigInt.asUintN(64, arg0);
			},
			__wbindgen_init_externref_table: function() {
				const table = wasm.__wbindgen_externrefs;
				table.set(0, void 0);
				table.set(1024, void 0);
				table.set(1025, null);
				table.set(1026, true);
				table.set(1027, false);
			}
		}
	};
}
var RendererFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_renderer_free(ptr, 1));
function addToExternrefTable0(obj) {
	const idx = wasm.__externref_table_alloc();
	wasm.__wbindgen_externrefs.set(idx, obj);
	return idx;
}
function debugString(val) {
	switch (typeof val) {
		case "number":
		case "boolean":
		case "undefined": return `${val}`;
		case "string": return JSON.stringify(val);
		case "bigint": return `${val}n`;
		case "symbol": return val.description !== void 0 ? `Symbol(${val.description})` : "Symbol";
		case "function": return typeof val.name === "string" && val.name !== "" ? `Function(${val.name})` : "Function";
		case "object": {
			if (val === null) return "null";
			if (Array.isArray(val)) return "[" + Array.from(val, debugString).join(", ") + "]";
			if (val instanceof Error) return `${val.name}: ${val.message}\n${val.stack}`;
			const toStringOutput = toString.call(val);
			const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];
			if (className === void 0) return toStringOutput;
			if (className === "Object") try {
				return "Object(" + JSON.stringify(val) + ")";
			} catch (_) {
				return "Object";
			}
			return className;
		}
	}
}
function getArrayJsValueFromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	const mem = getDataViewMemory0();
	const result = [];
	for (let i = ptr; i < ptr + 4 * len; i += 4) result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
	wasm.__externref_drop_slice(ptr, len);
	return result;
}
function getArrayU8FromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
var cachedDataViewMemory0 = null;
function getDataViewMemory0() {
	if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
	return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
var cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
	if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
	return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
	try {
		return f.apply(this, args);
	} catch (e) {
		const idx = addToExternrefTable0(e);
		wasm.__wbindgen_exn_store(idx);
	}
}
function isLikeNone(x) {
	return x === void 0 || x === null;
}
function passArray8ToWasm0(arg, malloc) {
	const ptr = malloc(arg.length * 1, 1) >>> 0;
	getUint8ArrayMemory0().set(arg, ptr / 1);
	WASM_VECTOR_LEN = arg.length;
	return ptr;
}
function passArrayJsValueToWasm0(array, malloc) {
	const ptr = malloc(array.length * 4, 4) >>> 0;
	for (let i = 0; i < array.length; i++) {
		const add = addToExternrefTable0(array[i]);
		getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
	}
	WASM_VECTOR_LEN = array.length;
	return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
	if (realloc === void 0) {
		const buf = cachedTextEncoder.encode(arg);
		const ptr = malloc(buf.length, 1) >>> 0;
		getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
		WASM_VECTOR_LEN = buf.length;
		return ptr;
	}
	let len = arg.length;
	let ptr = malloc(len, 1) >>> 0;
	const mem = getUint8ArrayMemory0();
	let offset = 0;
	for (; offset < len; offset++) {
		const code = arg.charCodeAt(offset);
		if (code > 127) break;
		mem[ptr + offset] = code;
	}
	if (offset !== len) {
		if (offset !== 0) arg = arg.slice(offset);
		ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
		const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
		const ret = cachedTextEncoder.encodeInto(arg, view);
		offset += ret.written;
		ptr = realloc(ptr, len, offset, 1) >>> 0;
	}
	WASM_VECTOR_LEN = offset;
	return ptr;
}
function takeFromExternrefTable0(idx) {
	const value = wasm.__wbindgen_externrefs.get(idx);
	wasm.__externref_table_dealloc(idx);
	return value;
}
var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
cachedTextDecoder.decode();
var MAX_SAFARI_DECODE_BYTES = 2146435072;
var numBytesDecoded = 0;
function decodeText(bytes) {
	numBytesDecoded += bytes.length;
	if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
		cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
		cachedTextDecoder.decode();
		numBytesDecoded = bytes.length;
	}
	return cachedTextDecoder.decode(bytes);
}
var cachedTextEncoder = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder)) cachedTextEncoder.encodeInto = function(arg, view) {
	const buf = cachedTextEncoder.encode(arg);
	view.set(buf);
	return {
		read: arg.length,
		written: buf.length
	};
};
var WASM_VECTOR_LEN = 0;
var wasm;
function __wbg_finalize_init(instance, module) {
	wasm = instance.exports;
	cachedDataViewMemory0 = null;
	cachedUint8ArrayMemory0 = null;
	wasm.__wbindgen_start();
	return wasm;
}
async function __wbg_load(module, imports) {
	if (typeof Response === "function" && module instanceof Response) {
		if (!module.ok) throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
		if (typeof WebAssembly.instantiateStreaming === "function") try {
			return await WebAssembly.instantiateStreaming(module, imports);
		} catch (e) {
			if (expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
			else throw e;
		}
		const bytes = await module.arrayBuffer();
		return await WebAssembly.instantiate(bytes, imports);
	} else {
		const instance = await WebAssembly.instantiate(module, imports);
		if (instance instanceof WebAssembly.Instance) return {
			instance,
			module
		};
		else return instance;
	}
	function expectedResponseType(type) {
		switch (type) {
			case "basic":
			case "cors":
			case "default": return true;
		}
		return false;
	}
}
var __wbg_init_promise;
async function __wbg_init(module_or_path) {
	if (wasm !== void 0) return wasm;
	if (__wbg_init_promise === void 0) {
		__wbg_init_promise = __wbg_init_once(module_or_path);
		__wbg_init_promise.catch(() => {
			__wbg_init_promise = void 0;
		});
	}
	return __wbg_init_promise;
}
async function __wbg_init_once(module_or_path) {
	if (module_or_path !== void 0) {
		if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
		else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
	}
	const imports = __wbg_get_imports();
	if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
	const { instance, module } = await __wbg_load(await module_or_path, imports);
	return __wbg_finalize_init(instance, module);
}
var LONE_SURROGATE = /\p{Cs}/u;
/** The most arrays and objects `serde_json` reads nested inside each other. */
var MAX_DEPTH = 127;
/**
* A node tree as {@link JsonSource} when JSON keeps every value in it within {@link MAX_DEPTH}, the
* tree itself otherwise, and HTML as is.
* @internal
*/
function toNativeSource(source) {
	if (typeof source === "string") return source;
	const depths = /* @__PURE__ */ new WeakMap();
	try {
		return { json: JSON.stringify(source, function(key, value) {
			if (this[key] !== value || LONE_SURROGATE.test(key) || !isJsonValue(value)) throw source;
			if (typeof value === "object" && value !== null) {
				const depth = (depths.get(this) ?? 0) + 1;
				if (depth > MAX_DEPTH) throw source;
				depths.set(value, depth);
			}
			return value ?? null;
		}) };
	} catch {
		return source;
	}
}
/** Whether JSON keeps `value` as the native side reads it from an object. */
function isJsonValue(value) {
	switch (typeof value) {
		case "string": return !LONE_SURROGATE.test(value);
		case "number": return Number.isFinite(value);
		case "boolean":
		case "undefined": return true;
		case "object": return value === null || Array.isArray(value) || [Object.prototype, null].includes(Object.getPrototypeOf(value));
		default: return false;
	}
}
var shownCharacters = 20;
/** Prints `message` with `console.warn` in the form takumi's Rust warnings take. */
function warn(message) {
	console.warn(`takumi: ${message}`);
}
/** The message of `cause`, which can be any thrown value. */
function messageOf(cause) {
	if (cause instanceof Error) return cause.message;
	try {
		return String(cause);
	} catch {
		return "a value that has no text form";
	}
}
/**
* Warns that the font `source` names, the URL of an `@font-face` file or of a font listed by URL and
* otherwise the key the renderer keeps the font under, failed to load with `error`.
*
* @internal
*/
function warnFontLoadFailed(source, error) {
	warn(`Failed to load the font ${source}: ${messageOf(error)}`);
}
/**
* Warns about what a render found no font for, and about the images that failed to load.
*
* @internal
*/
function warnUndrawn(missingCharacters, unresolvedFamilies, failedImages) {
	if (missingCharacters.length > 0) {
		const shown = missingCharacters.slice(0, shownCharacters).join("");
		const more = missingCharacters.length - shownCharacters;
		warn(`No font draws "${shown}"${more > 0 ? ` or ${more} more characters` : ""}. Add a font that covers ${missingCharacters.length > 1 ? "them" : "it"} to \`fonts\`, or return one from \`loadFallbackFonts\`.`);
	}
	for (const family of unresolvedFamilies) warn(`No font provides the family "${family}". Add a font named "${family}" to \`fonts\`, or correct the name.`);
	for (const { src, error } of failedImages) warn(`Failed to load the image ${src}: ${messageOf(error)}`);
}
/**
* The `unicodeRange` a font descriptor declares, or the deprecated `ranges`.
*
* @internal
*/
function unicodeRangeOf(font) {
	if (typeof font !== "object" || font === null) return [];
	if ("unicodeRange" in font && Array.isArray(font.unicodeRange)) return font.unicodeRange;
	if ("ranges" in font && Array.isArray(font.ranges)) return font.ranges;
	return [];
}
/**
* The scope of a render that lists the fonts under `listed` and saw `failed` fail. It leaves out
* what is empty, as a binding reads a present `undefined` as a value.
*
* @internal
*/
function fontScope(listed, failed) {
	return {
		...listed ? { listed } : {},
		...failed.length > 0 ? { failed } : {}
	};
}
function isBuffer(data) {
	return data instanceof Uint8Array || data instanceof ArrayBuffer || typeof Buffer !== "undefined" && Buffer.isBuffer(data);
}
function asView(data) {
	return data instanceof ArrayBuffer ? new Uint8Array(data) : data;
}
function extractFontBuffer(font) {
	if (isBuffer(font)) return font;
	if (typeof font.data !== "function") return font.data;
	return font.data();
}
/** `font` with a URL string turned into a loader that downloads it with `fetch`. */
var toLoader = (font, fetch) => typeof font === "string" ? N$2(font, fetch) : font;
function createFontKey(font) {
	if (isBuffer(font)) return font;
	if ("key" in font && font.key) return font.key;
	if (typeof font.data === "function") return faceKey(font);
	return font.data;
}
/** The face descriptors `font` registers under, which a key must include to keep each face. */
function faceKey(font) {
	const ranges = unicodeRangeOf(font).map(([start, end]) => `${start}-${end}`).join(",");
	return [
		font.subsetOf ?? font.name ?? "",
		font.weight ?? "",
		font.style ?? "",
		ranges,
		font.generic ?? ""
	].join(":");
}
/**
* Normalize an {@link ImagesInput} into concrete, deduped {@link ImageSource} entries.
*
* @internal
*/
async function resolveImageLoaders(images) {
	const { sources = [], cache } = Array.isArray(images) ? { sources: images } : images;
	const bySrc = new Map(sources.map((image) => [image.src, image]));
	return Promise.all([...bySrc.values()].map(async ({ src, data, cache: own }) => ({
		src,
		data: asView(typeof data === "function" ? await data() : data),
		cache: own ?? cache
	})));
}
/**
* The store a render's downloads go through. A caller's own `fetch` may send its credentials, so
* its downloads skip the store the renderers share.
*
* @internal
*/
function downloadStore(fetch) {
	return fetch === void 0 ? f$2() : null;
}
/**
* A 53-bit hash of `bytes` with their length, after
* [cyrb53](https://github.com/bryc/code/blob/master/jshash/experimental/cyrb53.js).
*/
function hashBytes(bytes) {
	let h1 = 3735928559;
	let h2 = 1103547991;
	for (let index = 0; index < bytes.length; index++) {
		const byte = bytes[index] ?? 0;
		h1 = Math.imul(h1 ^ byte, 2654435761);
		h2 = Math.imul(h2 ^ byte, 1597334677);
	}
	h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
	h1 ^= Math.imul(h2 ^ h2 >>> 13, 3266489909);
	h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507);
	h2 ^= Math.imul(h1 ^ h1 >>> 13, 3266489909);
	return `${bytes.length}:${(4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36)}`;
}
/**
* Font registration shared by every backend: asks the backend whether it still holds a font before
* loading it, loads a font once however many renders ask for it at the same time, and turns a set
* of {@link FontLoader}s plus an {@link ImagesInput} into the `fontFamilies`/`images` the binding
* expects. The backend keeps the fonts and evicts them; this keeps no record of its own.
* @internal
*/
var FontRegistry = class {
	backend;
	loading = /* @__PURE__ */ new Map();
	/** A key for each buffer passed as a font, by its bytes, since the backend only takes string keys. */
	bufferKeys = /* @__PURE__ */ new WeakMap();
	/** The keys of fonts loaded with `cache: "none"` that no render has asked to keep since. */
	transient = /* @__PURE__ */ new Set();
	/** The keys of `transient` whose renders settled, forgotten once no render leases their files. */
	unkept = /* @__PURE__ */ new Set();
	/** The leases `leased` holds open. */
	open = /* @__PURE__ */ new Set();
	constructor(backend) {
		this.backend = backend;
	}
	/**
	* Registers one font unless the backend still holds it, its file leased to the render that
	* `lease` names. Without a lease, as `registerFont` registers, it is never evicted.
	*/
	async register(font, lease) {
		const loader = toLoader(font);
		const key = this.keyOf(loader);
		const pinned = lease === void 0;
		const keeps = pinned || isBuffer(loader) || loader.cache !== "none";
		const held = this.backend.cachedFonts(key, pinned, lease);
		if (held) {
			if (keeps) this.keep(key);
			return held;
		}
		const pending = this.loading.get(key);
		if (pending) return pending.then(() => this.register(loader, lease));
		const load = Promise.resolve(extractFontBuffer(loader)).then((data) => {
			const view = asView(data);
			const input = isBuffer(loader) ? view : {
				...loader,
				data: view
			};
			return lease === void 0 ? this.backend.registerFont(input, key) : this.backend.cacheFont(input, key, lease);
		}).then((families) => {
			if (keeps) this.keep(key);
			else {
				this.transient.add(key);
				if (lease !== void 0 && !this.open.has(lease)) {
					this.unkept.add(key);
					this.dropSettled();
				}
			}
			return families;
		}).finally(() => this.loading.delete(key));
		this.loading.set(key, load);
		return load;
	}
	/** Loads each of `fonts` the backend does not hold under `load`, and returns whether any was loaded. */
	async cache(fonts, load) {
		const loaders = fonts.map((font) => toLoader(font)).filter((loader) => !this.backend.cachedFonts(this.keyOf(loader), false, load.lease));
		await Promise.all(loaders.map((loader) => this.admit(loader, load)));
		return loaders.length > 0;
	}
	/** {@link register} for a render's `fonts` list, adding an optional font that fails to `load` instead of rejecting. */
	async admit(loader, load) {
		try {
			return await this.register(loader, load.lease);
		} catch (error) {
			if (isBuffer(loader) || !loader.optional) throw error;
			const key = this.keyOf(loader);
			load.failed.push(key);
			warnFontLoadFailed(key, error);
			return [];
		}
	}
	/** Calls `use` with a set of leases, released once what it returns settles. */
	async leased(use) {
		const lease = this.backend.leaseFonts();
		this.open.add(lease);
		try {
			return await use(lease);
		} finally {
			this.open.delete(lease);
			this.backend.releaseFonts(lease);
		}
	}
	/** Calls `use`, and forgets the fonts of `fonts` loaded with `cache: "none"` when it fails. */
	async dropOnFailure(fonts, use) {
		try {
			return await use();
		} catch (error) {
			this.dropUnkept(fonts);
			throw error;
		}
	}
	/**
	* Forgets the fonts of `fonts` loaded with `cache: "none"` that no render asked to keep, once no
	* render leases their files. A render calls it after it settles, which also forgets the ones an
	* earlier render left because another render leased them then.
	*/
	dropUnkept(fonts) {
		for (const font of fonts ?? []) {
			const key = this.key(font);
			if (this.transient.has(key)) this.unkept.add(key);
		}
		this.dropSettled();
	}
	/** Forgets the fonts under `unkept` that no render leases, leaving the others for a later call. */
	dropSettled() {
		if (this.unkept.size === 0) return;
		for (const key of this.backend.dropFonts([...this.unkept])) {
			this.transient.delete(key);
			this.unkept.delete(key);
		}
	}
	/** Marks the font under `key` as one a render asked to keep. */
	keep(key) {
		this.transient.delete(key);
		this.unkept.delete(key);
	}
	/** `fonts` as loaders, each URL string downloading with `fetch` as the render's other downloads do. */
	loaders(fonts, fetch) {
		return fonts.map((font) => toLoader(font, fetch));
	}
	/** `fonts` described for a backend's needs pass. None when no font declares a `unicodeRange`. */
	listed(fonts) {
		const loaders = fonts.map((font) => toLoader(font));
		if (!loaders.some((loader) => unicodeRangeOf(loader).length > 0)) return;
		return loaders.map((loader) => {
			const key = this.keyOf(loader);
			if (isBuffer(loader) || !("name" in loader)) return { key };
			const { name, weight, style } = loader;
			return {
				key,
				name,
				weight,
				style,
				unicodeRange: unicodeRangeOf(loader)
			};
		});
	}
	/** `fonts` without the ones whose keys `failed` lists. */
	without(fonts, failed) {
		return failed.length > 0 ? fonts.filter((font) => !failed.includes(this.key(font))) : fonts;
	}
	/** The keys the backend keeps `fonts` under. */
	keys(fonts) {
		return fonts.map((font) => this.key(font));
	}
	/** Removes from `failed` the keys of `fonts`, which load again. */
	clearFailures(fonts, failed) {
		const keys = new Set(fonts.map((font) => this.key(font)));
		failed.splice(0, failed.length, ...failed.filter((source) => !keys.has(source)));
	}
	/** The key the backend keeps `font` under. */
	key(font) {
		return this.keyOf(toLoader(font));
	}
	keyOf(loader) {
		const key = createFontKey(loader);
		if (typeof key === "string") return key;
		const buffer = this.bufferKeyOf(key);
		return isBuffer(loader) ? buffer : `${buffer}:${faceKey(loader)}`;
	}
	bufferKeyOf(buffer) {
		const known = this.bufferKeys.get(buffer);
		if (known) return known;
		const assigned = `buffer:${hashBytes(asView(buffer))}`;
		this.bufferKeys.set(buffer, assigned);
		return assigned;
	}
	/** Leases each of the `@font-face` files `urls` the backend still holds to `lease`, returning the others. */
	leaseFontFiles(urls, lease) {
		return urls.filter((url) => !this.backend.cachedFontFile(url, lease));
	}
	/** Fetches the `@font-face` files `urls` with `fetch` and loads each under `load`, adding the ones that fail to it. */
	async loadFontFiles(urls, fetch, load) {
		const { images, failed } = await V$2({
			...fetch,
			urls,
			store: downloadStore(fetch.fetch)
		});
		const fetched = new Map(images.map(({ src, data }) => [src, data]));
		const errors = new Map(failed.map(({ src, error }) => [src, error]));
		const failures = await Promise.all(urls.map(async (url) => {
			const data = fetched.get(url);
			if (data === void 0) return [[url, errors.get(url) ?? /* @__PURE__ */ new Error(`Fetching ${url} needs your own fetch`)]];
			try {
				await this.backend.cacheFontFile(url, asView(data), load.lease);
				return [];
			} catch (error) {
				return [[url, error]];
			}
		}));
		for (const [url, error] of failures.flat()) {
			load.failed.push(url);
			warnFontLoadFailed(url, error);
		}
	}
	/** Leases each held file the backend still holds, and loads the others again, returning the ones that failed. */
	async holdFiles({ urls, load }, lease) {
		const evicted = this.leaseFontFiles(urls, lease);
		return evicted.length > 0 ? load(evicted, lease) : [];
	}
	/**
	* Registers `fonts`, resolves lazy `images`, and leases the `@font-face` `files` a prepared render
	* loaded, then calls `use` with the `images` and `fontFamilies` the binding expects. Every font
	* stays leased until what `use` returns settles. Explicit `fontFamilies` wins over the registered
	* set.
	*/
	async resolveResources(fonts, images, fontFamilies, use, { files, implicitFamilies = false } = {}) {
		const resolvedImages = images ? await resolveImageLoaders(images) : void 0;
		const loaders = fonts?.map((font) => toLoader(font)) ?? [];
		return this.leased(async (lease) => {
			const load = {
				lease,
				failed: []
			};
			const families = await Promise.all(loaders.map((loader) => this.admit(loader, load)));
			const failed = [...load.failed, ...files ? await this.holdFiles(files, lease) : []];
			const registered = fonts && !implicitFamilies ? [...new Set(families.flat().map((family) => family.name))] : void 0;
			return use({
				images: resolvedImages,
				fontFamilies: fontFamilies ?? registered,
				fontScope: fontScope(loaders.map((loader) => this.keyOf(loader)), failed)
			});
		});
	}
};
function splitExtras({ fonts, images, signal, fontFamilies, loadFallbackFonts, ...layout }) {
	return {
		extras: {
			fonts,
			images,
			signal,
			fontFamilies,
			loadFallbackFonts
		},
		layout
	};
}
/**
* The options and listed fonts a binding's `needs` takes for `request` on top of `layout`.
*
* @internal
*/
function needsArgs(layout, { images, fonts, fontFamilies, fontScope }) {
	return [{
		...layout,
		images,
		fontFamilies,
		fontScope
	}, fonts];
}
var createPrepared;
var stateOf;
/** A source with its layout options, the font subsets its text uses, and the images it draws, fetched. */
var Prepared = class Prepared {
	#state;
	constructor(state) {
		this.#state = state;
	}
	static {
		createPrepared = (state) => new Prepared(state);
		stateOf = (prepared) => prepared.#state;
	}
};
/**
* Reads what `source` needs under `layout`, then loads its font subsets and fetches the images `extras.images` lacks.
*
* @internal
*/
async function prepareSource(registry, source, layout, extras, needs) {
	const state = await collect(registry, source, layout, extras, needs, true);
	const failed = await registry.dropOnFailure(state.fonts, async () => {
		const failedFonts = await registry.resolveResources(state.fonts && registry.loaders(state.fonts, {
			...state.fontFetch,
			signal: extras.signal
		}), void 0, state.fontFamilies, (resolved) => resolved.fontScope.failed ?? [], { implicitFamilies: state.implicitFamilies });
		extras.signal?.throwIfAborted();
		return failedFonts;
	});
	return createPrepared({
		...state,
		fonts: state.fonts && registry.without(state.fonts, failed),
		failedFontFiles: [...state.failedFontFiles, ...failed]
	});
}
/**
* {@link prepareSource} without fetching, running `needs` only when `fonts` holds `unicodeRange` subsets.
*
* @internal
*/
async function readSource(registry, source, layout, extras, needs) {
	return createPrepared(await collect(registry, source, layout, extras, needs, false));
}
/** The `items` not `seen` yet, which join them. */
function unseen(items, seen) {
	const fresh = items.filter((item) => !seen.has(item));
	for (const item of fresh) seen.add(item);
	return fresh;
}
/**
* Leases or loads the fonts `first` reaches under `load`, then reads again with `read` and loads
* what that reaches, until a read reaches nothing new. Returns the last read. The `@font-face`
* files and optional fonts that fail join `load.failed`, which each read moves on from.
*
* A file that fails moves its rule on to its next `src`, and a listed subset without a glyph its
* `unicodeRange` claims moves the character on to the next family, as a browser does. The next read
* reports either. Each URL and listed font loads at most once, so a font the renderer evicts to fit
* another cannot loop the reads.
*/
async function loadReached(registry, first, read, { tried, fetch, uncachedOf, signal }, load) {
	const reached = (urls = []) => fetch ? unseen(urls, tried) : [];
	let latest = first;
	for (;;) {
		const pending = reached(latest?.fontFiles);
		const evicted = registry.leaseFontFiles([...pending, ...reached(latest?.loadedFontFiles)], load.lease);
		if (fetch && evicted.length > 0) await registry.loadFontFiles(evicted, fetch, load);
		signal?.throwIfAborted();
		const loadedListed = await registry.cache(uncachedOf?.(latest) ?? [], load);
		signal?.throwIfAborted();
		if (pending.length === 0 && evicted.length === 0 && !loadedListed) return latest;
		latest = await read(load.failed);
	}
}
async function collect(registry, source, layout, extras, needs, fetchMissing) {
	const { fonts, fontFamilies, images = [], signal, loadFallbackFonts } = extras;
	signal?.throwIfAborted();
	const resolvedFonts = await fonts;
	signal?.throwIfAborted();
	const listed = resolvedFonts && registry.listed(resolvedFonts);
	const listedKeys = resolvedFonts && registry.keys(resolvedFonts);
	const request = {
		fonts: listed,
		fontFamilies,
		fontScope: fontScope(listedKeys, [])
	};
	let first;
	const read = () => first ??= Promise.resolve(needs(request));
	const { sources = [], cache, throwOnError = true, fetchCache, ...fetchOptions } = Array.isArray(images) ? { sources: images } : images;
	const provided = await resolveImageLoaders({
		sources,
		cache
	});
	const failedImages = [];
	const loadImages = async (urls) => {
		const options = {
			...fetchOptions,
			urls,
			sources: provided,
			store: downloadStore(fetchOptions.fetch),
			fetchCache,
			signal
		};
		if (throwOnError) return z$2(options);
		const settled = await V$2(options);
		failedImages.push(...settled.failed);
		return settled.images;
	};
	const entries = (fetchMissing ? await loadImages((await read()).images) : provided).map((image) => ({
		cache,
		...image
	}));
	const readWithImages = () => entries.length > 0 ? needs({
		...request,
		images: entries
	}) : read();
	const firstReached = listed || fetchMissing ? await readWithImages() : void 0;
	const tried = /* @__PURE__ */ new Set();
	const cached = /* @__PURE__ */ new Set();
	const failedFontFiles = [];
	const fontFetch = {
		...fetchOptions,
		fetchCache
	};
	const fetch = {
		...fontFetch,
		signal
	};
	const reread = (failed) => needs({
		...request,
		fonts: listedWithout(listed, failed),
		images: entries,
		fontScope: fontScope(listedKeys, failed)
	});
	/** Loads every font of `fonts` as the render does, then calls `use` with the families it falls back through. */
	const resolveFonts = (fonts, families, use, implicitFamilies = false) => registry.resolveResources(fonts && registry.loaders(fonts, fetch), void 0, families, ({ fontFamilies: resolved, fontScope: { listed: keys, failed = [] } }) => {
		failedFontFiles.push(...failed);
		return use(resolved, keys);
	}, { implicitFamilies });
	/** Reads the source with every font of `fonts` loaded, falling back through `families` as the render does. */
	const readLoaded = (fonts, families, implicitFamilies = false) => resolveFonts(fonts, families, (resolved, keys) => needs({
		images: entries,
		fontFamilies: resolved,
		fontScope: fontScope(keys, failedFontFiles)
	}), implicitFamilies);
	const fontFileFetch = fetchMissing ? fetch : void 0;
	const load = (lease) => ({
		lease,
		failed: failedFontFiles
	});
	const settled = await registry.dropOnFailure(resolvedFonts, () => registry.leased(async (lease) => {
		const reached = await loadReached(registry, firstReached, reread, {
			tried,
			fetch: fontFileFetch,
			uncachedOf: (needs) => listed && resolvedFonts ? registry.loaders(unseen(needs?.fonts ?? [], cached).flatMap((id) => resolvedFonts[id] ?? []), fetch) : [],
			signal
		}, load(lease));
		const loads = listed && reached?.fonts;
		const subset = loads ? resolvedFonts?.filter((_, id) => loads.includes(id)) : resolvedFonts;
		const kept = subset && registry.without(subset, failedFontFiles);
		if (!fetchMissing && !loadFallbackFonts) return {
			fonts: kept,
			fontFamilies,
			coverage: void 0,
			added: [],
			implicitFamilies: false
		};
		const coverage = listed && kept?.length === subset?.length ? reached : resolvedFonts ? await readLoaded(kept, fontFamilies) : reached ?? await readWithImages();
		const characters = coverage?.missingCharacters ?? [];
		const added = characters.length > 0 ? await loadFallbackFonts?.([...characters]) ?? [] : [];
		signal?.throwIfAborted();
		if (added.length === 0) return {
			fonts: kept,
			fontFamilies,
			coverage,
			added,
			implicitFamilies: false
		};
		const loadable = kept && registry.without(kept, failedFontFiles);
		registry.clearFailures(added, failedFontFiles);
		return registry.dropOnFailure(added, async () => {
			const implicitFamilies = !resolvedFonts && !fontFamilies;
			const families = fontFamilies && [.../* @__PURE__ */ new Set([...fontFamilies, ...await resolveFonts(added, void 0, (registered = []) => registered)])];
			const all = [...loadable ?? [], ...added];
			const read = () => readLoaded(all, families, implicitFamilies);
			return {
				fonts: all,
				fontFamilies: families,
				coverage: await loadReached(registry, await read(), read, {
					tried,
					fetch: fontFileFetch,
					signal
				}, load(lease)),
				added,
				implicitFamilies
			};
		});
	}));
	warnUndrawn(settled.coverage?.missingCharacters ?? [], settled.coverage?.unresolvedFamilies ?? [], failedImages);
	return {
		source,
		layout,
		fonts: settled.fonts && registry.without(settled.fonts, failedFontFiles),
		loadedFonts: [...(listed ? resolvedFonts?.filter((_, id) => cached.has(id)) : resolvedFonts) ?? [], ...settled.added],
		fontFamilies: settled.fontFamilies,
		implicitFamilies: settled.implicitFamilies,
		images: entries,
		fontFiles: [...tried].filter((url) => !failedFontFiles.includes(url)),
		failedFontFiles,
		fontFetch,
		reread
	};
}
/** `listed` with each font whose key `failed` lists left as a bare key, so a read reaches the family after it. */
function listedWithout(listed, failed) {
	if (!listed || failed.length === 0) return listed;
	return listed.map((font) => failed.includes(font.key) ? { key: font.key } : font);
}
/**
* Calls `call` with the binding options for rendering `prepared` with `output`. The layout `prepared` holds wins.
*
* @internal
*/
function renderPrepared(registry, prepared, output, call) {
	const state = stateOf(prepared);
	const { signal, ...encoding } = output;
	signal?.throwIfAborted();
	const fetch = {
		...state.fontFetch,
		signal
	};
	const files = state.fontFiles.length > 0 ? {
		urls: state.fontFiles,
		load: async (urls, lease) => {
			const load = {
				lease,
				failed: [...state.failedFontFiles]
			};
			await registry.loadFontFiles(urls, fetch, load);
			if (load.failed.length === state.failedFontFiles.length) return [];
			const tried = /* @__PURE__ */ new Set([...state.fontFiles, ...load.failed]);
			await loadReached(registry, await state.reread(load.failed), state.reread, {
				tried,
				fetch,
				signal
			}, load);
			return load.failed.slice(state.failedFontFiles.length);
		}
	} : void 0;
	return registry.resolveResources(state.fonts && registry.loaders(state.fonts, fetch), state.images, state.fontFamilies, ({ images, fontFamilies, fontScope: { listed, failed = [] } }) => {
		signal?.throwIfAborted();
		return call(state.source, {
			...encoding,
			...state.layout,
			images,
			fontFamilies,
			fontScope: fontScope(listed, [...state.failedFontFiles, ...failed])
		}, signal);
	}, {
		files,
		implicitFamilies: state.implicitFamilies
	}).finally(() => registry.dropUnkept(state.loadedFonts));
}
var Renderer = class {
	inner;
	fonts;
	constructor(options) {
		this.inner = new Renderer$1(options);
		this.fonts = new FontRegistry(this.inner);
	}
	/** Reads what `source` needs under `options`, then loads its font subsets and fetches its images. */
	prepare(source, options) {
		const { extras, layout } = splitExtras(options ?? {});
		const native = toNativeSource(source);
		return prepareSource(this.fonts, native, layout, extras, (request) => this.inner.needs(native, ...needsArgs(layout, request)));
	}
	async render(source, options = {}) {
		return renderPrepared(this.fonts, source instanceof Prepared ? source : await this.read(source, options), source instanceof Prepared ? options : { signal: options.signal }, (native, opts) => this.inner.render(native, opts));
	}
	async renderAsDataUrl(source, options = {}) {
		return renderPrepared(this.fonts, source instanceof Prepared ? source : await this.read(source, options), source instanceof Prepared ? options : { signal: options.signal }, (native, opts) => this.inner.renderAsDataUrl(native, opts));
	}
	async renderSvg(source, options = {}) {
		return renderPrepared(this.fonts, source instanceof Prepared ? source : await this.read(source, options), source instanceof Prepared ? options : { signal: options.signal }, (native, opts) => this.inner.renderSvg(native, opts));
	}
	async measure(source, options = {}) {
		return renderPrepared(this.fonts, source instanceof Prepared ? source : await this.read(source, options), source instanceof Prepared ? options : { signal: options.signal }, (native, opts) => this.inner.measure(native, opts));
	}
	/** `source` read under `options` without fetching, for {@link render} and its siblings. */
	read(source, options) {
		const { extras, layout } = splitExtras(options);
		const native = toNativeSource(source);
		return readSource(this.fonts, native, layout, extras, (request) => this.inner.needs(native, ...needsArgs(layout, request)));
	}
	/** Reads what every scene needs under `options`, then loads their font subsets and fetches their images. */
	prepareAnimation(options) {
		return this.readAnimation(options, prepareSource);
	}
	async renderAnimation(source, options = {}) {
		const prepared = source instanceof Prepared ? source : await this.readAnimation(source, readSource);
		return renderPrepared(this.fonts, prepared, { signal: source instanceof Prepared ? options.signal : source.signal }, (scenes, opts) => this.inner.renderAnimation({
			...opts,
			scenes
		}));
	}
	/** The scenes of `options` read with `collect`, which fetches their images when it prepares them. */
	readAnimation(options, collect) {
		const { extras, layout: { scenes, ...layout } } = splitExtras(options);
		const sources = scenes.map((scene) => ({
			...scene,
			node: toNativeSource(scene.node)
		}));
		return collect(this.fonts, sources, layout, extras, (request) => this.inner.animationNeeds(...needsArgs({
			...layout,
			scenes: sources
		}, request)));
	}
	registerFont(font) {
		return this.fonts.register(font);
	}
	/**
	* Removes every face registered under the family `name`, from any `registerFont` call and each
	* `unicodeRange` subset alike; returns whether it had any. Takes a family `registerFont` returned
	* as well. A later render that lists one of its fonts registers it again.
	*/
	unregisterFont(family) {
		return this.inner.unregisterFont(family.name);
	}
	/** What the renderer's caches hold and how their lookups went since it was created. */
	cacheStats() {
		return this.inner.cacheStats();
	}
	/** Removes every registered font, leaving the bundled fallback font. */
	clearFonts() {
		this.inner.clearFonts();
	}
	/** Releases the underlying wasm renderer's memory. */
	free() {
		this.inner.free();
	}
	/** Releases the underlying wasm renderer's memory at the end of a `using` block. */
	[Symbol.dispose]() {
		this.free();
	}
};
// node_modules/.pnpm/takumi-js@2.22.1_csstype@3.2.4_react@19.3.1/node_modules/takumi-js/dist/wasm-init-CpKtl0aL.mjs
/** A load every caller shares until it fails, after which the next caller runs it again. */
var SharedLoad = class {
	promise;
	get(load) {
		this.promise ??= load().catch((error) => {
			this.promise = void 0;
			throw error;
		});
		return this.promise;
	}
};
var initialized = new SharedLoad();
/** Initializes the WASM bindings once, from `module`, else the binary the import condition picks. */
function initWasm(module, fallback) {
	return initialized.get(() => instantiate(module ?? fallback));
}
async function instantiate(source) {
	const resolved = typeof source === "function" ? await source() : await source;
	const input = resolved !== null && typeof resolved === "object" && "default" in resolved ? resolved.default : resolved;
	await __wbg_init(input ? { module_or_path: input } : void 0);
	return {
		Renderer,
		setGlyphCacheMaxBytes
	};
}
// node_modules/.pnpm/@takumi-rs+wasm@2.22.1_csstype@3.2.4_react@19.3.1/node_modules/@takumi-rs/wasm/bundlers/workerd.js
var workerd_default = module;
// node_modules/.pnpm/takumi-js@2.22.1_csstype@3.2.4_react@19.3.1/node_modules/takumi-js/dist/backend/wasm.mjs
var loadBackend = (module) => initWasm(module, workerd_default);
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/utils-D6Qvv1Dw.mjs
var n = !1;
function r({ nodes: e, css: t }) {
	let r = {
		node: i(e),
		css: t,
		get stylesheets() {
			return n || (n = !0, console.warn("takumi: the `stylesheets` result field is deprecated, use `css` instead.")), t;
		}
	};
	return Object.defineProperty(r, "stylesheets", { enumerable: !1 }), r;
}
function i(n) {
	return n.length === 1 && n[0] ? n[0] : n.length === 0 ? n$2({}) : n$2({
		children: n,
		style: {
			display: `block`,
			width: o$3(100),
			height: o$3(100)
		}
	});
}
var a = {
	html: { display: `block` },
	head: { display: `none` },
	meta: { display: `none` },
	title: { display: `none` },
	link: { display: `none` },
	style: { display: `none` },
	script: { display: `none` },
	noscript: { display: `none` },
	datalist: { display: `none` },
	template: { display: `none` },
	body: {
		margin: 8,
		display: `block`
	},
	p: {
		marginTop: `1em`,
		marginBottom: `1em`,
		display: `block`
	},
	blockquote: {
		marginTop: `1em`,
		marginBottom: `1em`,
		marginLeft: 40,
		marginRight: 40,
		display: `block`
	},
	figure: {
		marginTop: `1em`,
		marginBottom: `1em`,
		marginLeft: 40,
		marginRight: 40,
		display: `block`
	},
	figcaption: { display: `block` },
	address: {
		fontStyle: `italic`,
		display: `block`
	},
	article: { display: `block` },
	aside: { display: `block` },
	footer: { display: `block` },
	header: { display: `block` },
	hgroup: { display: `block` },
	main: { display: `block` },
	nav: { display: `block` },
	section: { display: `block` },
	center: {
		textAlign: `center`,
		display: `block`
	},
	hr: {
		marginTop: `0.5em`,
		marginBottom: `0.5em`,
		marginLeft: `auto`,
		marginRight: `auto`,
		borderWidth: 1,
		display: `block`
	},
	ul: {
		marginTop: `1em`,
		marginBottom: `1em`,
		paddingInlineStart: 40,
		display: `block`,
		listStyleType: `disc`
	},
	ol: {
		marginTop: `1em`,
		marginBottom: `1em`,
		paddingInlineStart: 40,
		display: `block`,
		listStyleType: `decimal`
	},
	menu: {
		marginTop: `1em`,
		marginBottom: `1em`,
		paddingInlineStart: 40,
		display: `block`,
		listStyleType: `disc`
	},
	li: { display: `list-item` },
	dl: {
		marginTop: `1em`,
		marginBottom: `1em`,
		display: `block`
	},
	dt: { display: `block` },
	dd: {
		marginLeft: 40,
		display: `block`
	},
	form: { display: `block` },
	fieldset: {
		marginLeft: 2,
		marginRight: 2,
		paddingTop: `0.35em`,
		paddingRight: `0.75em`,
		paddingBottom: `0.625em`,
		paddingLeft: `0.75em`,
		borderWidth: 2,
		display: `block`
	},
	legend: {
		paddingLeft: 2,
		paddingRight: 2,
		display: `block`
	},
	details: { display: `block` },
	summary: { display: `block` },
	search: { display: `block` },
	h1: {
		fontSize: `2em`,
		marginTop: `0.67em`,
		marginBottom: `0.67em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	h2: {
		fontSize: `1.5em`,
		marginTop: `0.83em`,
		marginBottom: `0.83em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	h3: {
		fontSize: `1.17em`,
		marginTop: `1em`,
		marginBottom: `1em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	h4: {
		marginTop: `1.33em`,
		marginBottom: `1.33em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	h5: {
		fontSize: `0.83em`,
		marginTop: `1.67em`,
		marginBottom: `1.67em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	h6: {
		fontSize: `0.67em`,
		marginTop: `2.33em`,
		marginBottom: `2.33em`,
		marginLeft: 0,
		marginRight: 0,
		fontWeight: `bold`,
		display: `block`
	},
	u: { textDecoration: `underline` },
	ins: { textDecoration: `underline` },
	strong: { fontWeight: `bolder` },
	b: { fontWeight: `bolder` },
	i: { fontStyle: `italic` },
	em: { fontStyle: `italic` },
	cite: { fontStyle: `italic` },
	dfn: { fontStyle: `italic` },
	code: { fontFamily: `monospace` },
	kbd: { fontFamily: `monospace` },
	samp: { fontFamily: `monospace` },
	pre: {
		fontFamily: `monospace`,
		whiteSpace: `pre`,
		margin: `1em 0`,
		display: `block`
	},
	br: { whiteSpace: `pre` },
	mark: {
		backgroundColor: `yellow`,
		color: `black`
	},
	big: { fontSize: `larger` },
	small: { fontSize: `smaller` },
	s: { textDecoration: `line-through` },
	del: { textDecoration: `line-through` },
	sub: {
		fontSize: `smaller`,
		verticalAlign: `sub`
	},
	sup: {
		fontSize: `smaller`,
		verticalAlign: `super`
	},
	div: { display: `block` },
	table: {
		display: `table`,
		boxSizing: `border-box`,
		borderSpacing: `2px`
	},
	thead: {
		display: `table-header-group`,
		breakInside: `avoid`
	},
	tbody: { display: `table-row-group` },
	tfoot: {
		display: `table-footer-group`,
		breakInside: `avoid`
	},
	tr: { display: `table-row` },
	td: {
		display: `table-cell`,
		padding: 1
	},
	th: {
		display: `table-cell`,
		padding: 1,
		fontWeight: `bold`,
		textAlign: `center`
	},
	caption: {
		display: `table-caption`,
		textAlign: `center`
	},
	colgroup: { display: `table-column-group` },
	col: { display: `table-column` }
};
var o = /* @__PURE__ */ new Set([
	`children`,
	`className`,
	`class`,
	`id`,
	`style`,
	`ref`,
	`key`,
	`dangerouslySetInnerHTML`,
	`suppressHydrationWarning`
]);
var s = /* @__PURE__ */ new Set([
	`string`,
	`number`,
	`bigint`,
	`boolean`
]);
var c$1 = class {
	presets;
	tailwindClassesProperty;
	constructor(e) {
		this.presets = e?.defaultStyles === !1 ? void 0 : e?.defaultStyles ?? a, this.tailwindClassesProperty = e?.tailwindClassesProperty ?? `tw`;
	}
	read(e, t, n, r) {
		let i = t[this.tailwindClassesProperty];
		return {
			tagName: e,
			className: n,
			id: t.id,
			dir: t.dir,
			lang: t.lang,
			attributes: this.attributes(t),
			tw: typeof i == `string` ? i : void 0,
			style: r,
			preset: this.preset(e)
		};
	}
	preset(e) {
		return this.presets && e !== void 0 && e in this.presets ? this.presets[e] : void 0;
	}
	attributes(e) {
		let t;
		for (let [n, r] of Object.entries(e)) o.has(n) || n === this.tailwindClassesProperty || r !== !1 && s.has(typeof r) && (t ??= {}, t[n] = r === !0 ? `` : String(r));
		return t;
	}
};
var l$1 = /* @__PURE__ */ new Set([
	`head`,
	`meta`,
	`link`,
	`style`,
	`script`
]);
function u$1(e) {
	return l$1.has(e);
}
function d$1(e) {
	return /^[\t\n\f\r ]*$/.test(e);
}
function f$1(e, t) {
	return e.type === t && `props` in e;
}
function p$1(e) {
	return e.replace(/([A-Z])/g, `-$1`).toLowerCase();
}
function m$1(e) {
	return typeof e == `object` && !!e && `type` in e;
}
function h$1(e) {
	return typeof e == `function`;
}
function g$2(e) {
	return typeof e == `function` && typeof e.prototype == `object` && e.prototype !== null && `isReactComponent` in e.prototype;
}
function _$2(e) {
	return g$2(e) ? (t) => {
		let n = v$2(t, e.defaultProps), r = new e(n);
		if (r.props = n, e.getDerivedStateFromProps) {
			let t = e.getDerivedStateFromProps(n, r.state);
			t != null && (r.state = {
				...r.state,
				...t
			});
		}
		return r.render();
	} : h$1(e) ? e : void 0;
}
function v$2(e, t) {
	if (!t) return e;
	let n = { ...e };
	for (let [e, r] of Object.entries(t)) n[e] === void 0 && (n[e] = r);
	return n;
}
var y$2 = Symbol.for(`react.forward_ref`);
var b$2 = Symbol.for(`react.memo`);
function x$2(e, t) {
	return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === t;
}
function S$2(e) {
	return x$2(e, y$2) && `render` in e && typeof e.render == `function`;
}
function C$2(e) {
	return x$2(e, b$2) && `type` in e;
}
function w$2(e) {
	return typeof e.type == `symbol`;
}
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/jsx.mjs
var g$1;
function _$1(e, t) {
	return typeof e == `object` && e && t in e ? e[t] : void 0;
}
function v$1(e) {
	return typeof e == `object` && !!e && `then` in e && typeof e.then == `function`;
}
function y$1(e) {
	let t = _$1(e, `__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`);
	if (typeof t == `object` && t && `H` in t) return b$1(t, `H`);
	let n = _$1(_$1(e, `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`), `ReactCurrentDispatcher`);
	return typeof n == `object` && n && `current` in n ? b$1(n, `current`) : null;
}
function b$1(e, t) {
	return {
		get: () => e[t],
		set: (n) => {
			e[t] = n;
		}
	};
}
function ee() {
	return g$1 ??= import("./react-Ze6f9met.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)).then((e) => y$1(e.default ?? e)).catch(() => null), g$1;
}
function x$1(e, t) {
	return e.contexts.has(t) ? e.contexts.get(t) : _$1(t, `_currentValue`);
}
var S$1 = () => {};
function C$1(e, t) {
	let n = (t) => x$1(e, t), r = 0;
	return {
		readContext: n,
		useContext: n,
		use: (e) => {
			if (v$1(e)) {
				if (e.status === `fulfilled`) return e.value;
				throw e.status === `rejected` ? e.reason : e;
			}
			return n(e);
		},
		useState: (e) => [typeof e == `function` ? e() : e, S$1],
		useReducer: (e, t, n) => [n ? n(t) : t, S$1],
		useMemo: (e) => e(),
		useCallback: (e) => e,
		useRef: (e) => ({ current: e }),
		useEffect: S$1,
		useLayoutEffect: S$1,
		useInsertionEffect: S$1,
		useImperativeHandle: S$1,
		useDebugValue: S$1,
		useDeferredValue: (e) => e,
		useTransition: () => [!1, S$1],
		useOptimistic: (e) => [e, S$1],
		useActionState: (e, t) => [
			t,
			S$1,
			!1
		],
		useSyncExternalStore: (e, t, n) => (n ?? t)(),
		useId: () => `:t${t}-${r++}:`,
		useCacheRefresh: () => S$1,
		useHostTransitionStatus: () => ({
			pending: !1,
			data: null,
			method: null,
			action: null
		})
	};
}
async function w$1(e, t, n) {
	let r = await ee();
	if (!r) return e(t);
	let i = n.ids.current++;
	for (let a = 0;; a++) {
		let o = r.get();
		r.set(C$1(n, i));
		let s;
		try {
			return e(t);
		} catch (e) {
			s = e;
		} finally {
			r.set(o);
		}
		if (!v$1(s) || a >= 64) throw s;
		await T$1(s);
	}
}
async function T$1(e) {
	try {
		e.value = await e, e.status = `fulfilled`;
	} catch (t) {
		e.reason = t, e.status = `rejected`;
	}
}
var E$1 = `:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\u{10000}-\\u{EFFFF}`;
var D$1 = RegExp(`^[${E$1}][${E$1}\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`, `u`);
var O$1 = /^(?:--|-?[A-Za-z_\u0080-\u{10FFFF}])[\w\u0080-\u{10FFFF}-]*$/u;
var k$1 = /* @__PURE__ */ new Map([
	[`(`, `)`],
	[`[`, `]`],
	[`{`, `}`]
]);
var A$1 = /* @__PURE__ */ new Set(/* @__PURE__ */ `stopColor.stopOpacity.strokeWidth.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.fillRule.clipRule.colorInterpolationFilters.floodColor.floodOpacity.accentHeight.alignmentBaseline.arabicForm.baselineShift.capHeight.clipPath.colorInterpolation.colorProfile.colorRendering.dominantBaseline.enableBackground.fillOpacity.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.horizAdvX.horizOriginX.imageRendering.letterSpacing.lightingColor.markerEnd.markerMid.markerStart.overlinePosition.overlineThickness.paintOrder.pointerEvents.renderingIntent.shapeRendering.strikethroughPosition.strikethroughThickness.strokeMiterlimit.strokeOpacity.textAnchor.textDecoration.textRendering.transformOrigin.underlinePosition.underlineThickness.unicodeBidi.unicodeRange.unitsPerEm.vectorEffect.vertAdvY.vertOriginX.vertOriginY.vAlphabetic.vHanging.vIdeographic.vMathematical.wordSpacing.writingMode.xHeight`.split(`.`));
function j$1(e) {
	let { xmlns: t, ...n } = e.props;
	return M$1(t == null ? {
		...e,
		props: {
			...n,
			xmlns: `http://www.w3.org/2000/svg`
		}
	} : e);
}
function M$1(e) {
	return typeof e == `string` || typeof e == `number` ? z$1(String(e)) : Array.isArray(e) ? e.map((e) => M$1(e)).join(``) : m$1(e) ? N$1(e) : ``;
}
function N$1(e) {
	let { type: t } = e, n = e.props || {}, r = _$2(t);
	return r ? M$1(r(e.props)) : typeof t == `symbol` ? M$1(n.children) : S$2(t) ? M$1(t.render(e.props, null)) : C$2(t) ? N$1({
		...e,
		type: t.type
	}) : typeof t == `string` ? (R$1(t, `element`), `<${t}${P$1(n)}>${M$1(n.children)}</${t}>`) : ``;
}
function P$1(e) {
	let t = ``;
	for (let [n, r] of Object.entries(e)) {
		if (n === `children` || r == null) continue;
		let e = F$1(n);
		R$1(e, `attribute`);
		let i = n === `style` && typeof r == `object` ? I$1(r) : String(r);
		t += ` ${e}="${z$1(i)}"`;
	}
	return t;
}
function F$1(e) {
	return e === `className` ? `class` : A$1.has(e) ? p$1(e) : e;
}
function I$1(e) {
	return Object.entries(e).map(([e, t]) => {
		let n = p$1(e), r = String(t).trim();
		if (!O$1.test(n)) throw Error(`Invalid SVG style property: ${JSON.stringify(e)}`);
		if (!L$1(r)) throw Error(`Invalid SVG style value: ${JSON.stringify(r)}`);
		return `${n}:${r}`;
	}).join(`;`);
}
function L$1(e) {
	let t = [], n;
	for (let r = 0; r < e.length; r++) {
		let i = e.charAt(r);
		if (i === `\\`) {
			if (r === e.length - 1) return !1;
			r++;
			continue;
		}
		if (n) {
			i === n && (n = void 0);
			continue;
		}
		if (i === `"` || i === `'`) {
			n = i;
			continue;
		}
		if (i === `/` && e.charAt(r + 1) === `*`) {
			let t = e.indexOf(`*/`, r + 2);
			if (t === -1) return !1;
			r = t + 1;
			continue;
		}
		let a = k$1.get(i);
		if (a) t.push(a);
		else if (i === `)` || i === `]` || i === `}`) {
			if (t.pop() !== i) return !1;
		} else if (i === `;` && t.length === 0) return /^[;\s]*$/.test(e.slice(r));
	}
	return n === void 0 && t.length === 0;
}
function R$1(e, t) {
	if (!D$1.test(e)) throw Error(`Invalid SVG ${t} name: ${JSON.stringify(e)}`);
}
function z$1(e) {
	return e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`).replace(/'/g, `&#x27;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
}
async function V$1(e, t) {
	return r(await new q(new c$1(t), /* @__PURE__ */ new Map(), { current: 0 }).build(e));
}
var H = Symbol.for(`react.context`);
var U = Symbol.for(`react.provider`);
var W = Symbol.for(`react.consumer`);
function G() {
	return {
		nodes: [],
		css: []
	};
}
function K(e) {
	return {
		nodes: [e],
		css: []
	};
}
var q = class a {
	metadata;
	contexts;
	ids;
	constructor(e, t, n) {
		this.metadata = e, this.contexts = t, this.ids = n;
	}
	async build(e) {
		return e == null || e === !1 ? G() : e instanceof Promise ? this.build(await e) : typeof e == `object` && Symbol.iterator in e ? this.iterable(e) : m$1(e) ? this.element(e) : K(r$3({
			text: String(e),
			preset: this.metadata.presets?.span
		}));
	}
	async element(r) {
		let i = this.tryContext(r);
		if (i !== void 0) return i;
		let a = _$2(r.type);
		if (a) return this.functionComponent(a, r.props);
		let o = this.tryWrapper(r);
		if (o !== void 0) return o;
		if (w$2(r)) return this.children(r);
		if (f$1(r, `style`)) {
			let e = $(X(r));
			return {
				nodes: [],
				css: e && e.length > 0 ? [e] : []
			};
		}
		if (f$1(r, `head`)) return {
			nodes: [],
			css: (await this.children(r)).css
		};
		if (typeof r.type != `string` || u$1(r.type)) return G();
		let d = this.elementMetadata(r);
		if (f$1(r, `br`)) return K(r$3({
			text: `
`,
			preset: this.metadata.presets?.br,
			...d
		}));
		if (f$1(r, `img`)) {
			if (!r.props.src) throw Error(`Image element must have a 'src' prop.`);
			return K(i$3({
				src: r.props.src,
				...J(r.props),
				...d
			}));
		}
		if (f$1(r, `svg`)) return K(i$3({
			src: j$1(r),
			...J(r.props),
			...d
		}));
		let f = Z(r);
		if (f !== void 0) return K(r$3({
			text: f,
			...d
		}));
		let p = await this.children(r);
		return {
			nodes: [n$2({
				children: p.nodes,
				...d
			})],
			css: p.css
		};
	}
	tryContext(e) {
		let t = e.type;
		if (typeof t != `object` || !t) return;
		let n = _$1(t, `$$typeof`);
		if (n === U) return this.childrenWithContext(e, _$1(t, `_context`));
		if (n === W) return this.consumer(e, _$1(t, `_context`) ?? t);
		if (n === H) return typeof X(e) == `function` ? this.consumer(e, t) : this.childrenWithContext(e, t);
	}
	tryWrapper(e) {
		if (S$2(e.type)) {
			let { render: t } = e.type;
			return this.functionComponent((e) => t(e, null), e.props);
		}
		if (C$2(e.type)) {
			let t = e.type.type, n = _$2(t);
			return n ? this.functionComponent(n, e.props) : this.element({
				...e,
				type: t
			});
		}
	}
	childrenWithContext(e, t) {
		let n = new Map(this.contexts);
		return n.set(t, _$1(e.props, `value`)), new a(this.metadata, n, this.ids).children(e);
	}
	consumer(e, t) {
		let n = X(e);
		return h$1(n) ? this.build(n(x$1(this, t))) : this.children(e);
	}
	async functionComponent(e, t) {
		return this.build(await w$1(e, t, this));
	}
	children(e) {
		let t = X(e);
		return t === void 0 ? Promise.resolve(G()) : this.build(t);
	}
	async iterable(e) {
		let t = [], n = /* @__PURE__ */ new Set(), r = 0;
		for (let i of e) {
			let e = r++, a = this.build(i).then((n) => {
				t[e] = n;
			}).finally(() => n.delete(a));
			n.add(a), n.size >= 8 && await Promise.race(n);
		}
		return await Promise.all(n), {
			nodes: t.flatMap((e) => e.nodes),
			css: t.flatMap((e) => e.css)
		};
	}
	elementMetadata(e) {
		let t = e.props, n = t.style;
		return this.metadata.read(typeof e.type == `string` ? e.type : void 0, t, t.className ?? t.class, typeof n == `object` && n ? n : void 0);
	}
};
function J({ width: e, height: t }) {
	return {
		width: Y(e),
		height: Y(t)
	};
}
function Y(e) {
	return typeof e == `number` && Number.isFinite(e) && e >= 0 ? e : void 0;
}
function X(e) {
	return _$1(e.props, `children`);
}
function Z(e) {
	let t = Q(e);
	return t === void 0 || d$1(t) ? void 0 : t;
}
function Q(e) {
	let t = X(e);
	if (typeof t == `string`) return t;
	if (typeof t == `number`) return String(t);
	if (typeof t == `object` && t && Symbol.iterator in t) return te(t);
	if (m$1(t) && w$2(t)) return Q(t);
}
function te(e) {
	let t;
	for (let n of e) {
		if (typeof n != `string` && typeof n != `number`) return;
		t = (t ?? ``) + n;
	}
	return t;
}
function $(e) {
	if (typeof e == `string`) return e;
	if (typeof e == `number`) return String(e);
	if (e == null || typeof e == `boolean` || typeof e == `symbol`) return ``;
	if (typeof e == `object` && Symbol.iterator in e) return ne(e);
	if (m$1(e)) return $(X(e));
}
function ne(e) {
	let t = [];
	for (let n of e) {
		let e = $(n);
		if (e === void 0) return;
		t.push(e);
	}
	return t.join(``);
}
// node_modules/.pnpm/@takumi-rs+helpers@2.22.1_react@19.3.1/node_modules/@takumi-rs/helpers/dist/html.mjs
var c = Symbol(`Fragment`);
var l = /* @__PURE__ */ new Set([
	`area`,
	`base`,
	`br`,
	`col`,
	`embed`,
	`hr`,
	`img`,
	`input`,
	`keygen`,
	`link`,
	`meta`,
	`param`,
	`source`,
	`track`,
	`wbr`
]);
var u = /* @__PURE__ */ new Set([`script`, `style`]);
var d = /(?:<(\/?)([a-zA-Z][a-zA-Z0-9\:-]*)(?:\s([^>]*?))?((?:\s*\/)?)>|(<\!\-\-)([\s\S]*?)(\-\->)|(<\!)([\s\S]*?)(>))/gm;
var f = 64;
var p = 46;
var m = 45;
var h = 58;
var g = 95;
var _ = 61;
var v = 34;
var y = 39;
var b = 92;
function x(e) {
	return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57 || e === f || e === p || e === m || e === h || e === g;
}
function S(e) {
	let t = {};
	if (e) {
		let n = `none`, r, i = ``, a;
		for (let o = 0; o < e.length; o++) {
			let s = e.charCodeAt(o);
			if (n === `none`) x(s) ? (r && (t[r] = i, r = void 0, i = ``), a = o, n = `key`) : s === _ && r && (n = `value`);
			else if (n === `key`) x(s) || (r = e.substring(a, o), n = s === _ ? `value` : `none`);
			else if (s === v || s === y) {
				let t = s === v ? `"` : `'`, r = o + 1, a = e.indexOf(t, r);
				for (; a > 0 && e.charCodeAt(a - 1) === b;) a = e.indexOf(t, a + 1);
				if (a === -1) break;
				i = e.substring(r, a), o = a, n = `none`;
			}
		}
		n === `key` && a != null && a < e.length && (r = e.substring(a, e.length)), r && (t[r] = i);
	}
	return t;
}
function C(e) {
	let t = typeof e == `string` ? e : e.value, n, r, i, a, o, s, c, f, p, m = [];
	d.lastIndex = 0, r = n = {
		type: 0,
		children: []
	};
	let h = 0;
	function g() {
		a = t.substring(h, d.lastIndex - i[0].length), a && r.children.push({
			type: 2,
			value: a,
			parent: r
		});
	}
	for (; i = d.exec(t);) if (s = i[5] || i[8], c = i[6] || i[9], f = i[7] || i[10], u.has(r.name) && i[2] !== r.name) o = d.lastIndex - i[0].length, r.children.length > 0 && (r.children[0].value += i[0]);
	else {
		if (s === `<!--`) {
			if (o = d.lastIndex - i[0].length, u.has(r.name)) continue;
			p = {
				type: 3,
				value: c,
				parent: r,
				loc: [{
					start: o,
					end: o + s.length
				}, {
					start: d.lastIndex - f.length,
					end: d.lastIndex
				}]
			}, m.push(p), p.parent.children.push(p);
		} else if (s === `<!`) o = d.lastIndex - i[0].length, p = {
			type: 4,
			value: c,
			parent: r,
			loc: [{
				start: o,
				end: o + s.length
			}, {
				start: d.lastIndex - f.length,
				end: d.lastIndex
			}]
		}, m.push(p), p.parent.children.push(p);
		else if (i[1] !== `/`) {
			if (g(), u.has(r.name)) {
				h = d.lastIndex, g();
				continue;
			}
			p = {
				type: 1,
				name: i[2] + ``,
				attributes: S(i[3]),
				parent: r,
				children: [],
				loc: [{
					start: d.lastIndex - i[0].length,
					end: d.lastIndex
				}]
			}, m.push(p), p.parent.children.push(p), i[4] && i[4].indexOf(`/`) > -1 || l.has(p.name) ? (p.loc[1] = p.loc[0], p.isSelfClosingTag = !0) : r = p;
		} else g(), i[2] + `` === r.name ? (p = r, r = p.parent, p.loc.push({
			start: d.lastIndex - i[0].length,
			end: d.lastIndex
		}), a = t.substring(p.loc[0].end, p.loc[1].start), p.children.length === 0 && p.children.push({
			type: 2,
			value: a,
			parent: r
		})) : i[2] + `` === m[m.length - 1].name && m[m.length - 1].isSelfClosingTag === !0 && (p = m[m.length - 1], p.loc.push({
			start: d.lastIndex - i[0].length,
			end: d.lastIndex
		}));
		h = d.lastIndex;
	}
	return a = t.slice(h), r.children.push({
		type: 2,
		value: a,
		parent: r
	}), n;
}
var w = Symbol(`HTMLString`);
var T = Symbol(`RenderFn`);
function E(e, t = [w]) {
	let n = { value: e };
	for (let e of t) Object.defineProperty(n, e, {
		value: !0,
		enumerable: !1,
		writable: !1
	});
	return n;
}
var D = {
	"&": `&amp;`,
	"<": `&lt;`,
	">": `&gt;`
};
function O(e) {
	return e.replace(/[&<>]/g, (e) => D[e] || e);
}
function k(e) {
	let t = ``;
	for (let [n, r] of Object.entries(e)) t += ` ${n}="${r}"`;
	return t;
}
function A(e) {
	if (e.children.length === 0) {
		let t = e;
		for (; t = t.parent;) if (t.name === `svg`) return !0;
	}
	return !1;
}
function j(e) {
	let { name: t, attributes: n = {} } = e, r = e.children.map((e) => M(e)).join(``);
	if (T in e) {
		let t = e[T](n, E(r));
		return t && t[w] ? t.value : O(String(t));
	}
	if (t === c) return r;
	let i = A(e);
	return i || l.has(t) ? `<${e.name}${k(n)}${i ? ` /` : ``}>` : `<${e.name}${k(n)}>${r}</${e.name}>`;
}
function M(e) {
	switch (e.type) {
		case 0: return e.children.map((e) => M(e)).join(``);
		case 1: return j(e);
		case 2: return `${e.value}`;
		case 3: return `<!--${e.value}-->`;
		case 4: return `<!${e.value}>`;
	}
}
function N(e) {
	return new P(new c$1()).build(C(e));
}
var P = class {
	metadata;
	css = [];
	constructor(e) {
		this.metadata = e;
	}
	build(e) {
		return {
			nodes: this.nodes(e.children),
			css: this.css
		};
	}
	nodes(e) {
		let t = [];
		for (let n of e) this.append(n, t);
		return t;
	}
	append(r, a) {
		if (r.type === 3) return;
		if (r.type === 2) {
			let e = t$1(r.value ?? ``);
			e && a.push(r$3({
				text: e,
				preset: this.metadata.presets?.span
			}));
			return;
		}
		if (r.type === 0) {
			for (let e of r.children) this.append(e, a);
			return;
		}
		if (r.type !== 1) return;
		let c = r;
		if (c.name === `style`) {
			let e = ``;
			for (let t of c.children) t.type === 2 && typeof t.value == `string` && (e += t.value);
			e && this.css.push(e);
			return;
		}
		if (c.name === `head`) {
			this.nodes(c.children);
			return;
		}
		let l = this.elementMetadata(c);
		if (c.name === `br`) {
			a.push(r$3({
				text: `
`,
				preset: this.metadata.presets?.br,
				...l
			}));
			return;
		}
		if (c.name === `img`) {
			let t = c.attributes?.src;
			if (!t) throw Error(`Image element must have a 'src' prop.`);
			a.push(i$3({
				src: t$1(t),
				...l
			}));
			return;
		}
		if (u$1(c.name)) return;
		if (c.name === `svg`) {
			a.push(i$3({
				src: M(c),
				...l
			}));
			return;
		}
		let u = !0, d = ``;
		for (let e of c.children) if (e.type !== 3) {
			if (e.type !== 2) {
				u = !1;
				break;
			}
			d += e.value ?? ``;
		}
		let f = u ? t$1(d) : ``;
		d$1(f) ? a.push(n$2({
			children: this.nodes(c.children),
			...l
		})) : a.push(r$3({
			text: f,
			...l
		}));
	}
	elementMetadata(e) {
		let t = e.attributes ? F(e.attributes) : {};
		return this.metadata.read(e.name, t, t.class, typeof t.style == `string` ? I(t.style) : void 0);
	}
};
function F(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = t$1(r));
	}
	return t;
}
function I(e) {
	let t = {}, n = 0, r = -1, i = 0, a = (i) => {
		if (r < 0) return;
		let a = e.slice(n, r).trim(), o = e.slice(r + 1, i).trim();
		a && o && (t[z(a)] = o);
	};
	for (let t = 0; t < e.length; t += 1) {
		let o = e[t];
		if (o === `\\`) t += 1;
		else if (o === `"` || o === `'`) t = L(e, t);
		else if (o === `/` && e[t + 1] === `*`) t = R(e, t);
		else if (o === `(`) i += 1;
		else if (o === `)`) i = Math.max(0, i - 1);
		else if (i > 0) continue;
		else o === `:` && r < 0 ? r = t : o === `;` && (a(t), n = t + 1, r = -1);
	}
	return a(e.length), Object.keys(t).length > 0 ? t : void 0;
}
function L(e, t) {
	let n = e[t];
	for (let r = t + 1; r < e.length; r += 1) if (e[r] === `\\`) r += 1;
	else if (e[r] === n) return r;
	return e.length;
}
function R(e, t) {
	let n = e.indexOf(`*/`, t + 2);
	return n < 0 ? e.length : n + 1;
}
function z(e) {
	return e.startsWith(`--`) ? e : e.replace(/-([a-z])/g, (e, t) => t.toUpperCase());
}
var B = (e) => e !== void 0 && `text` in e && typeof e.text == `string` && e.text.trim() === ``;
function V(e) {
	let t = N(e);
	for (; B(t.nodes[0]);) t.nodes.shift();
	for (; B(t.nodes.at(-1));) t.nodes.pop();
	return r(t);
}
var RendererProvider = class {
	load;
	backend = new SharedLoad();
	renderer;
	constructor(load) {
		this.load = load;
	}
	/** What the renderer's cache holds, none before the renderer exists. */
	cacheStats() {
		return this.renderer?.cacheStats();
	}
	async get(module) {
		const backend = await this.backend.get(() => this.load(module));
		return this.renderer ??= new backend.Renderer();
	}
};
var defaultRenderer = new RendererProvider(async (module) => {
	return await (module === void 0 ? loadBackend() : initWasm(module));
});
function isTakumiNode(element) {
	if (typeof element !== "object" || element === null || !("type" in element)) return false;
	return element.type === "container" || element.type === "text" || element.type === "image";
}
async function transformElement(element, options) {
	if (isTakumiNode(element)) return {
		node: element,
		css: []
	};
	if (typeof element === "string") return V(element);
	return V$1(element, options?.jsx);
}
/** Resolves a caller-supplied renderer or the default provider. */
async function resolveRenderer(options) {
	if (options && "renderer" in options && options.renderer) return options.renderer;
	return defaultRenderer.get(options?.module);
}
/** Turns an input into what a renderer takes, splitting out its emoji unless the renderer's fonts draw them. */
async function resolveContent(element, options) {
	if (typeof element === "string" && options?.emoji === "from-font") return {
		node: element,
		css: []
	};
	const { node: originalNode, css } = await transformElement(element, options);
	const emojiType = options?.emoji ?? "twemoji";
	return {
		node: emojiType !== "from-font" ? _$3(originalNode, emojiType) : originalNode,
		css
	};
}
/** A render's options without the ones this pipeline reads itself, with `css` merged. */
function bindingOptions(options, css) {
	const { renderer: _renderer, jsx: _jsx, module: _module, emoji: _emoji, images: _images, signal: _signal, css: _css, stylesheets: _stylesheets, ...rest } = options ?? {};
	return {
		...rest,
		css
	};
}
var warnedStylesheets = false;
function warnStylesheetsDeprecated() {
	if (warnedStylesheets) return;
	warnedStylesheets = true;
	console.warn("takumi: the `stylesheets` option is deprecated, use `css` instead.");
}
/** Narrows the `css` option, which takes one entry or a list of them. */
function isCssList(css) {
	return Array.isArray(css);
}
function mergeCss(options, extra) {
	if (options?.css !== void 0 && options?.stylesheets !== void 0) throw new Error("pass either `css` or `stylesheets`, not both");
	if (options?.stylesheets !== void 0) warnStylesheetsDeprecated();
	return [...options?.css !== void 0 ? isCssList(options.css) ? options.css : [options.css] : options?.stylesheets ?? [], ...extra];
}
/** Readies a single scene for its render, fetching what the renderer reads after the cascade. */
async function prepareScene(element, options) {
	options?.signal?.throwIfAborted();
	const renderer = await resolveRenderer(options);
	const { node, css } = await resolveContent(element, options);
	const layout = bindingOptions(options, mergeCss(options, css));
	const prepared = await renderer.prepare(node, {
		...layout,
		images: options?.images,
		signal: options?.signal
	});
	const { loadFallbackFonts: _, ...output } = layout;
	return {
		renderer,
		prepared,
		output: {
			...output,
			signal: options?.signal
		}
	};
}
/**
* Renders a React element, HTML string, or node tree into an image, on the native renderer in
* Node.js and WebAssembly elsewhere, fetching its fonts, images, and emoji.
*
* @example
* ```tsx
* import { render } from "takumi-js";
*
* const buffer = await render(
*   <div tw="bg-blue-500 text-white p-4">Hello World</div>,
*   { width: 1200, height: 630 }
* );
* ```
*/
async function render(element, options) {
	const scene = await prepareScene(element, options);
	return scene.renderer.render(scene.prepared, scene.output);
}
// node_modules/.pnpm/takumi-js@2.22.1_csstype@3.2.4_react@19.3.1/node_modules/takumi-js/dist/response.mjs
var contentTypeMap = {
	png: "image/png",
	jpeg: "image/jpeg",
	webp: "image/webp",
	ico: "image/x-icon",
	raw: "application/octet-stream"
};
function defaultErrorHandler(error) {
	console.error("Failed to render image.");
	console.error(error);
}
/** Streams the rendered image; `ready` settles once the render finishes or fails. */
function renderStream(element, options) {
	let resolveReady;
	let rejectReady;
	const ready = new Promise((resolve, reject) => {
		resolveReady = resolve;
		rejectReady = reject;
	});
	ready.catch(() => {});
	return {
		stream: new ReadableStream({ async start(controller) {
			try {
				const image = await render(element, options);
				controller.enqueue(image);
				controller.close();
				resolveReady();
			} catch (error) {
				controller.error(error);
				rejectReady(error);
				await (options?.onError ?? defaultErrorHandler)(error);
			}
		} }),
		ready
	};
}
/**
* A `Response` with a rendered image, compatible with `next/og`'s `ImageResponse`.
*
* @example
* ```tsx
* import { ImageResponse } from "takumi-js/response";
*
* export function GET() {
*   return new ImageResponse(
*     <div tw="flex h-full w-full items-center justify-center bg-white">
*       <h1 tw="text-6xl font-bold">Hello World</h1>
*     </div>,
*     { width: 1200, height: 630 }
*   );
* }
* ```
*/
var ImageResponse = class extends Response {
	/** Settles when the render succeeds or fails. The body streams, so await this to send a fallback on failure. */
	ready;
	constructor(component, options) {
		const { stream, ready } = renderStream(component, options);
		const headers = new Headers(options?.headers);
		if (!headers.get("content-type")) headers.set("content-type", contentTypeMap[options?.format ?? "png"]);
		super(stream, {
			headers,
			status: options?.status,
			statusText: options?.statusText
		});
		this.ready = ready;
	}
};
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/og/takumi.js
function generateOGImage(options) {
	const { title, description, icon, site, primaryColor, primaryTextColor, ...rest } = options;
	return new ImageResponse(generate({
		title,
		description,
		icon,
		site,
		primaryTextColor,
		primaryColor
	}), {
		width: 1200,
		height: 630,
		...rest
	});
}
function generate({ primaryColor = "rgba(255,150,255,0.3)", primaryTextColor = "rgb(255,150,255)", icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "56",
	height: "56",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "2",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	className: "lucide lucide-book-icon lucide-book",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
		cx: "12",
		cy: "12",
		r: "11",
		stroke: primaryTextColor,
		strokeWidth: "2"
	})
}), ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			display: "flex",
			flexDirection: "column",
			width: "100%",
			height: "100%",
			color: "white",
			padding: "4rem",
			backgroundColor: "#0c0c0c",
			borderBottom: `18px solid ${primaryColor}`
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				style: {
					fontWeight: 800,
					fontSize: "82px",
					margin: 0
				},
				children: props.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				style: {
					fontSize: "52px",
					color: "rgba(240,240,240,0.8)",
					margin: 0,
					marginTop: "16px",
					paddingBottom: "28px",
					borderBottom: `10px dashed ${primaryColor}`
				},
				children: props.description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					flexDirection: "row",
					alignItems: "center",
					gap: "20px",
					marginTop: "auto",
					color: primaryTextColor
				},
				children: [icon, props.site && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: {
						fontSize: "56px",
						fontWeight: 600,
						margin: 0
					},
					children: props.site
				})]
			})
		]
	});
}
// src/routes/og/index.ts
var Route$4 = createFileRoute("/og/")({ server: { handlers: { GET: async () => {
	return generateOGImage({
		title: profile.name,
		description: profile.role,
		site: appName,
		primaryColor: "#1d4ed8",
		primaryTextColor: "#ffffff",
		format: "webp"
	});
} } } });
// src/routes/og/$.ts
var Route$3 = createFileRoute("/og/$")({ server: { handlers: { GET: async () => {
	return generateOGImage({
		title: profile.name,
		description: profile.role,
		site: appName,
		primaryColor: "#1d4ed8",
		primaryTextColor: "#ffffff",
		format: "webp"
	});
} } } });
// src/routes/work/index.tsx
var $$splitComponentImporter = () => import("./work-BecUKPbO.js");
var Route$2 = createFileRoute("/work/")({
	head: () => ({ meta: [{ title: sections.work.title }, {
		name: "description",
		content: sections.work.description
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
// src/routes/work/{$slug}[.]md.ts
var Route$1 = createFileRoute("/work/{$slug}.md")({ server: { handlers: { GET: async ({ request }) => await docsLlms.serve(new URL(request.url).pathname) ?? new Response(null, { status: 404 }) } } });
// src/routes/og/work/$.ts
var Route = createFileRoute("/og/work/$")({ server: { handlers: { GET: async ({ request }) => {
	const segments = new URL(request.url).pathname.split("/").filter(Boolean).slice(2);
	const page = source.getPage(segments.slice(0, -1));
	if (!page) return new Response(null, { status: 404 });
	return generateOGImage({
		title: page.data.title,
		description: page.data.description,
		site: appName,
		format: "webp"
	});
} } } });
// src/routeTree.gen.ts
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var LlmsFullDottxtRoute = Route$9.update({
	id: "/llms-full.txt",
	path: "/llms-full.txt",
	getParentRoute: () => Route$10
});
var LlmsDottxtRoute = Route$8.update({
	id: "/llms.txt",
	path: "/llms.txt",
	getParentRoute: () => Route$10
});
var WorkRouteRoute = Route$7.update({
	id: "/work",
	path: "/work",
	getParentRoute: () => Route$10
});
var ApiChatRoute = Route$6.update({
	id: "/api/chat",
	path: "/api/chat",
	getParentRoute: () => Route$10
});
var ApiSearchRoute = Route$5.update({
	id: "/api/search",
	path: "/api/search",
	getParentRoute: () => Route$10
});
var OgIndexRoute = Route$4.update({
	id: "/og/",
	path: "/og/",
	getParentRoute: () => Route$10
});
var OgSplatRoute = Route$3.update({
	id: "/og/$",
	path: "/og/$",
	getParentRoute: () => Route$10
});
var WorkIndexRoute = Route$2.update({
	id: "/",
	path: "/",
	getParentRoute: () => WorkRouteRoute
});
var WorkSlugRoute = Route$12.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => WorkRouteRoute
});
var WorkChar123slugChar125DotmdRoute = Route$1.update({
	id: "/{$slug}.md",
	path: "/{$slug}.md",
	getParentRoute: () => WorkRouteRoute
});
var OgWorkSplatRoute = Route.update({
	id: "/og/work/$",
	path: "/og/work/$",
	getParentRoute: () => Route$10
});
var WorkRouteRouteChildren = {
	WorkSlugRoute,
	WorkChar123slugChar125DotmdRoute,
	WorkIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	WorkRouteRoute: WorkRouteRoute._addFileChildren(WorkRouteRouteChildren),
	LlmsFullDottxtRoute,
	LlmsDottxtRoute,
	ApiChatRoute,
	ApiSearchRoute,
	OgSplatRoute,
	OgIndexRoute,
	OgWorkSplatRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
// src/router.tsx
function getRouter() {
	return createRouter({
		routeTree,
		defaultPreload: "intent",
		scrollRestoration: true,
		defaultNotFoundComponent: NotFound
	});
}
export { getRouter };

//# sourceMappingURL=router-BXSQgbn0.js.map