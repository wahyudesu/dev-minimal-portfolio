import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { t as require_react } from "./react-D_cYyMSg.js";
import { t as require_jsx_runtime } from "./jsx-runtime-Br5k7N3E.js";
import { c as useRouter, n as TranslationProvider, s as usePathname } from "./dist-CuAlpIaY.js";
import { d as createPopupOpenState, n as popupStoreSelectors, o as PopupTriggerMap, r as ReactStore, t as createInitialPopupStoreState } from "./store-u-TFE7hu.js";
// node_modules/.pnpm/@fumadocs+base-ui@16.19.7_@types+mdx@2.0.14_@types+react@19.3.3_fumadocs-core@16.19.7_@_855994d0afb67e5fa17fba600f8fd12b/node_modules/@fumadocs/base-ui/dist/contexts/i18n.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LocaleContext = (0, import_react.createContext)({});
function useI18n() {
	return (0, import_react.use)(LocaleContext);
}
var Empty = {};
function I18nProvider({ locales = [], locale, defaultLanguage, hideLocale = "never", onLocaleChange, children, translations = Empty }) {
	const router = useRouter();
	const pathname = usePathname();
	const onChange = (value) => {
		if (onLocaleChange) return onLocaleChange(value);
		let path = pathname;
		if (hideLocale === "never" || hideLocale === "default-locale" && locale !== defaultLanguage) {
			const end = pathname.indexOf("/", 1);
			path = end === -1 ? "/" : pathname.slice(end);
		}
		if (hideLocale !== "default-locale" || value !== defaultLanguage) path = `/${value}${path === "/" ? "" : path}`;
		router.push(path);
	};
	const onChangeRef = (0, import_react.useRef)(onChange);
	onChangeRef.current = onChange;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocaleContext, {
		value: (0, import_react.useMemo)(() => ({
			locale,
			locales,
			onChange: (v) => onChangeRef.current(v)
		}), [locale, locales]),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TranslationProvider, {
			translations,
			children
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/utils/NullStore.mjs
/**
* A `ReactStore` whose state never changes.
*
* Useful for fallback stores that need to support normal store reads while detached from the
* component that owns real state. Context values may still contain mutable refs or maps.
*/
var NullStore = class extends ReactStore {
	setState(_newState) {}
	update(_changes) {}
	set(_key, _value) {}
	notifyAll() {}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@types+react@19.3.3_react-dom@19.3.1_react@19.3.1__react@19.3.1/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
var selectors = {
	...popupStoreSelectors,
	modal: (state) => state.modal,
	nested: (state) => state.nested,
	nestedOpenDialogCount: (state) => state.nestedOpenDialogCount,
	nestedOpenDrawerCount: (state) => state.nestedOpenDrawerCount,
	disablePointerDismissal: (state) => state.disablePointerDismissal,
	openMethod: (state) => state.openMethod,
	descriptionElementId: (state) => state.descriptionElementId,
	titleElementId: (state) => state.titleElementId,
	viewportElement: (state) => state.viewportElement,
	role: (state) => state.role
};
/**
* The subset of `DialogStore` that detached handle-backed triggers rely on. Both the real
* `DialogStore` and the inert fallback store satisfy it, so a trigger can read from whichever
* store the handle currently exposes.
*/
var DialogStore = class extends ReactStore {
	constructor(initialState, floatingId, nested) {
		const triggerElements = new PopupTriggerMap();
		const state = createInitialState(initialState, triggerElements, floatingId, nested);
		super(state, createInitialContext(triggerElements), selectors);
	}
	setOpen = (nextOpen, eventDetails) => {
		eventDetails.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", true);
		};
		if (!nextOpen && eventDetails.trigger == null && this.state.activeTriggerId != null) eventDetails.trigger = this.state.activeTriggerElement ?? void 0;
		this.context.onOpenChange?.(nextOpen, eventDetails);
		if (eventDetails.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(nextOpen, eventDetails);
		this.update(createPopupOpenState(this.state, nextOpen, eventDetails.trigger));
	};
};
/**
* Creates the inert fallback store used by detached handle-backed triggers while no
* `Dialog.Root` is attached. It preserves a dialog-specific trigger registry in context so
* detached triggers can register before migrating to the live root store.
*/
function createNullDialogStore() {
	const triggerElements = new PopupTriggerMap();
	return new NullStore(Object.freeze(createInitialState(void 0, triggerElements)), Object.freeze(createInitialContext(triggerElements)), selectors);
}
function createInitialState(initialState, triggerElements, floatingId, nested = false) {
	return {
		...createInitialPopupStoreState(triggerElements, floatingId, nested),
		modal: true,
		disablePointerDismissal: false,
		viewportElement: null,
		descriptionElementId: void 0,
		titleElementId: void 0,
		openMethod: null,
		nested: false,
		nestedOpenDialogCount: 0,
		nestedOpenDrawerCount: 0,
		role: "dialog",
		...initialState
	};
}
function createInitialContext(triggerElements) {
	return {
		popupRef: /*#__PURE__*/ import_react.createRef(),
		backdropRef: /*#__PURE__*/ import_react.createRef(),
		internalBackdropRef: /*#__PURE__*/ import_react.createRef(),
		outsidePressEnabledRef: { current: true },
		triggerElements,
		onOpenChange: void 0,
		onOpenChangeComplete: void 0
	};
}
export { useI18n as i, createNullDialogStore as n, I18nProvider as r, DialogStore as t };

//# sourceMappingURL=DialogStore-CDdIInhh.js.map