import { t as removeUndefined } from "./remove-undefined-C_sjLeQT-Bv3oZF9p.js";
var RESERVED_VECTOR_INDEX_KEY = "__vector";
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/tokenizer/languages.js
var SUPPORTED_LANGUAGE_LOCALES = {
	arabic: "ar",
	armenian: "hy",
	bulgarian: "bg",
	czech: "cs",
	danish: "da",
	dutch: "nl",
	english: "en",
	finnish: "fi",
	french: "fr",
	german: "de",
	greek: "el",
	hungarian: "hu",
	indian: "hi",
	indonesian: "id",
	irish: "ga",
	italian: "it",
	lithuanian: "lt",
	nepali: "ne",
	norwegian: "no",
	portuguese: "pt",
	romanian: "ro",
	russian: "ru",
	serbian: "sr",
	slovak: "sk",
	slovenian: "sl",
	spanish: "es",
	swedish: "sv",
	tamil: "ta",
	turkish: "tr",
	ukrainian: "uk",
	vietnamese: "vi",
	sanskrit: "sa"
};
var MULTILINGUAL_LANGUAGE = "multilingual";
var FOLDABLE_LETTERS = "\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u017F";
var SPLITTERS = Object.fromEntries(Object.entries({
	dutch: "A-Za-zàèéìòóù0-9_'-",
	english: "A-Za-zàèéìòóù0-9_'-",
	french: "a-z0-9äâàéèëêïîöôùüûœç-",
	italian: "A-Za-zàèéìòóù0-9_'-",
	norwegian: "a-z0-9_æøåÆØÅäÄöÖüÜ",
	portuguese: "a-z0-9à-úÀ-Ú",
	russian: "a-z0-9а-яА-ЯёЁ",
	spanish: "a-z0-9A-Zá-úÁ-ÚñÑüÜ",
	swedish: "a-z0-9_åÅäÄöÖüÜ-",
	german: "a-z0-9A-ZäöüÄÖÜß",
	finnish: "a-z0-9äöÄÖ",
	danish: "a-z0-9æøåÆØÅ",
	hungarian: "a-z0-9áéíóöőúüűÁÉÍÓÖŐÚÜŰ",
	romanian: "a-z0-9ăâîșțĂÂÎȘȚ",
	serbian: "a-z0-9čćžšđČĆŽŠĐ",
	turkish: "a-z0-9çÇğĞıİöÖşŞüÜ",
	lithuanian: "a-z0-9ąčęėįšųūžĄČĘĖĮŠŲŪŽ",
	arabic: "a-z0-9ء-ي\\u0671",
	nepali: "a-z0-9अ-ह",
	irish: "a-z0-9áéíóúÁÉÍÓÚ",
	indian: "a-z0-9अ-ह",
	armenian: "a-z0-9ա-ֆ",
	greek: "a-z0-9α-ωά-ώ",
	indonesian: "a-z0-9",
	ukrainian: "a-z0-9а-яА-ЯіїєІЇЄ",
	slovenian: "a-z0-9čžšČŽŠ",
	bulgarian: "a-z0-9а-яА-Я",
	tamil: "a-z0-9அ-ஹ",
	sanskrit: "a-z0-9A-Zāīūṛḷṃṁḥśṣṭḍṇṅñḻḹṝ",
	vietnamese: "a-z0-9A-ZáàảãạăắằẳẵặâấầẩẫậéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵđÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴĐ_",
	czech: "A-Z0-9a-zěščřžýáíéúůóťďĚŠČŘŽÝÁÍÉÓÚŮŤĎ-",
	slovak: "A-Z0-9a-záäčďéíĺľňóôŕšťúýžÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ-"
}).map(([language, alphabet]) => [language, new RegExp(`[^\\p{L}\\p{M}${FOLDABLE_LETTERS}${alphabet}]+`, "gimu")]));
var SUPPORTED_LANGUAGES = Object.keys(SUPPORTED_LANGUAGE_LOCALES);
function getLocale(language) {
	return language !== void 0 && SUPPORTED_LANGUAGES.includes(language) ? SUPPORTED_LANGUAGE_LOCALES[language] : void 0;
}
var LANGUAGES_WITH_SIGNIFICANT_DIACRITICS = /* @__PURE__ */ new Set(["vietnamese"]);
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/utils.js
var baseId = Date.now().toString().slice(5);
var lastId = 0;
var nano = BigInt(1e3);
var milli = BigInt(1e6);
var second = BigInt(1e9);
function getNodeProcess() {
	return globalThis.process;
}
/**
* This value can be increased up to 100_000
* But i don't know if this value change from nodejs to nodejs
* So I will keep a safer value here.
*/
var MAX_ARGUMENT_FOR_STACK = 65535;
/**
* This method is needed to used because of issues like: https://github.com/oramasearch/orama/issues/301
* that issue is caused because the array that is pushed is huge (>100k)
*
* @example
* ```ts
* safeArrayPush(myArray, [1, 2])
* ```
*/
function safeArrayPush(arr, newArr) {
	if (newArr.length < 65535) Array.prototype.push.apply(arr, newArr);
	else {
		const newArrLength = newArr.length;
		for (let i = 0; i < newArrLength; i += MAX_ARGUMENT_FOR_STACK) Array.prototype.push.apply(arr, newArr.slice(i, i + MAX_ARGUMENT_FOR_STACK));
	}
}
function sprintf(template, ...args) {
	return template.replace(/%(?:(?<position>\d+)\$)?(?<width>-?\d*\.?\d*)(?<type>[dfs])/g, function(...replaceArgs) {
		const { width: rawWidth, type, position } = replaceArgs[replaceArgs.length - 1];
		const replacement = position ? args[Number.parseInt(position) - 1] : args.shift();
		const width = rawWidth === "" ? 0 : Number.parseInt(rawWidth);
		switch (type) {
			case "d": return replacement.toString().padStart(width, "0");
			case "f": {
				let value = replacement;
				const [padding, precision] = rawWidth.split(".").map((w) => Number.parseFloat(w));
				if (typeof precision === "number" && precision >= 0) value = value.toFixed(precision);
				return typeof padding === "number" && padding >= 0 ? value.toString().padStart(width, "0") : value.toString();
			}
			case "s": return width < 0 ? replacement.toString().padEnd(-width, " ") : replacement.toString().padStart(width, " ");
			default: return replacement;
		}
	});
}
function isInsideWebWorker() {
	return typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
}
function isInsideNode() {
	return getNodeProcess()?.release?.name === "node";
}
function getNanosecondTimeViaPerformance() {
	return BigInt(Math.floor(performance.now() * 1e6));
}
function formatNanoseconds(value) {
	if (typeof value === "number") value = BigInt(value);
	if (value < nano) return `${value}ns`;
	else if (value < milli) return `${value / nano}μs`;
	else if (value < second) return `${value / milli}ms`;
	return `${value / second}s`;
}
function getNanosecondsTime() {
	if (isInsideWebWorker()) return getNanosecondTimeViaPerformance();
	if (isInsideNode()) {
		const nodeProcess = getNodeProcess();
		if (nodeProcess?.hrtime?.bigint) return nodeProcess.hrtime.bigint();
	}
	const nodeProcess = getNodeProcess();
	if (typeof nodeProcess?.hrtime?.bigint === "function") return nodeProcess.hrtime.bigint();
	if (typeof performance !== "undefined") return getNanosecondTimeViaPerformance();
	return BigInt(0);
}
function uniqueId() {
	return `${baseId}-${lastId++}`;
}
function sortTokenScorePredicate(a, b) {
	if (b[1] === a[1]) return a[0] - b[0];
	return b[1] - a[1];
}
function sortTokenScores(tokenScores) {
	const length = tokenScores.length;
	for (let i = 0; i < length; i++) {
		const score = tokenScores[i][1];
		if (score !== score) return tokenScores.sort(sortTokenScorePredicate);
	}
	let movesLeft = length + 32;
	for (let i = 1; i < length; i++) {
		const item = tokenScores[i];
		let j = i - 1;
		if (!(sortTokenScorePredicate(tokenScores[j], item) > 0)) continue;
		do {
			tokenScores[j + 1] = tokenScores[j];
			j--;
			movesLeft--;
		} while (j >= 0 && sortTokenScorePredicate(tokenScores[j], item) > 0);
		tokenScores[j + 1] = item;
		if (movesLeft < 0) return tokenScores.sort(sortTokenScorePredicate);
	}
	return tokenScores;
}
function intersect(arrays) {
	if (arrays.length === 0) return [];
	else if (arrays.length === 1) return arrays[0];
	for (let i = 1; i < arrays.length; i++) if (arrays[i].length < arrays[0].length) {
		const tmp = arrays[0];
		arrays[0] = arrays[i];
		arrays[i] = tmp;
	}
	const set = /* @__PURE__ */ new Map();
	for (const elem of arrays[0]) set.set(elem, 1);
	for (let i = 1; i < arrays.length; i++) {
		let found = 0;
		for (const elem of arrays[i]) {
			const count = set.get(elem);
			if (count === i) {
				set.set(elem, count + 1);
				found++;
			}
		}
		if (found === 0) return [];
	}
	return arrays[0].filter((e) => {
		const count = set.get(e);
		if (count !== void 0) set.set(e, 0);
		return count === arrays.length;
	});
}
function getDocumentProperties(doc, paths) {
	const properties = {};
	const pathsLength = paths.length;
	for (let i = 0; i < pathsLength; i++) {
		const path = paths[i];
		const pathTokens = path.split(".");
		let current = doc;
		const pathTokensLength = pathTokens.length;
		for (let j = 0; j < pathTokensLength; j++) {
			current = current[pathTokens[j]];
			if (typeof current === "object") {
				if (current !== null && "lat" in current && "lon" in current && typeof current.lat === "number" && typeof current.lon === "number") {
					current = properties[path] = current;
					break;
				} else if (!Array.isArray(current) && current !== null && j === pathTokensLength - 1) {
					current = void 0;
					break;
				}
			} else if ((current === null || typeof current !== "object") && j < pathTokensLength - 1) {
				current = void 0;
				break;
			}
		}
		if (typeof current !== "undefined") properties[path] = current;
	}
	return properties;
}
function getNested(obj, path) {
	return getDocumentProperties(obj, [path])[path];
}
var mapDistanceToMeters = {
	cm: .01,
	m: 1,
	km: 1e3,
	ft: .3048,
	yd: .9144,
	mi: 1609.344
};
function convertDistanceToMeters(distance, unit) {
	const ratio = mapDistanceToMeters[unit];
	if (ratio === void 0) throw new Error(createError("INVALID_DISTANCE_SUFFIX", distance).message);
	return distance * ratio;
}
var viewInstances = /* @__PURE__ */ new WeakMap();
function hasClassCode(proto) {
	for (let current = proto; current !== null && current !== Object.prototype; current = Object.getPrototypeOf(current)) for (const key of Reflect.ownKeys(current)) {
		const descriptor = Reflect.getOwnPropertyDescriptor(current, key);
		if (key !== "constructor" && (descriptor.get || descriptor.set || typeof descriptor.value === "function")) return true;
	}
	return false;
}
function findClassProperty(proto, key) {
	for (let current = proto; current !== null && current !== Object.prototype; current = Object.getPrototypeOf(current)) {
		const descriptor = Reflect.getOwnPropertyDescriptor(current, key);
		if (descriptor) return descriptor;
	}
}
function isSerializedRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value) && !ArrayBuffer.isView(value) && !(value instanceof Map) && !(value instanceof Set);
}
function filterSerialized(serialized, copy, instance) {
	if (!isSerializedRecord(serialized)) return serialized;
	const filtered = { ...serialized };
	for (const key of Object.keys(filtered)) {
		const descriptor = Reflect.getOwnPropertyDescriptor(copy, key);
		if (descriptor === void 0) {
			if (Object.hasOwn(instance, key)) delete filtered[key];
			continue;
		}
		if (isPlaceholder(descriptor)) {
			const value = descriptor.get();
			if (value === void 0) delete filtered[key];
			else filtered[key] = value;
			continue;
		}
		if ("value" in descriptor) {
			const original = Reflect.getOwnPropertyDescriptor(instance, key);
			if (original === void 0 || !("value" in original) || original.value !== descriptor.value) filtered[key] = descriptor.value;
		}
	}
	return filtered;
}
function createDocumentView(copy, instance) {
	let boundMethods;
	const view = new Proxy(copy, { get(target, key, receiver) {
		if (Object.hasOwn(target, key)) return Reflect.get(target, key, receiver);
		const proto = Reflect.getPrototypeOf(target);
		const descriptor = findClassProperty(proto, key);
		if (descriptor === void 0) return proto === null ? void 0 : Reflect.get(proto, key, receiver);
		if (descriptor.get || descriptor.set) return descriptor.get ? Reflect.apply(descriptor.get, instance, []) : void 0;
		const value = descriptor.value;
		if (typeof value !== "function" || key === "constructor") return value;
		boundMethods ??= /* @__PURE__ */ new WeakMap();
		let method = boundMethods.get(value);
		if (method === void 0) {
			method = key === "toJSON" ? (...args) => filterSerialized(Reflect.apply(value, instance, args), target, instance) : value.bind(instance);
			boundMethods.set(value, method);
		}
		return method;
	} });
	viewInstances.set(view, instance);
	return view;
}
/**
* A copy of the document `obj` with the own properties `descriptors`, keeping the prototype of `obj`.
*
* When the class of `obj` has accessors or methods, a plain copy may break them: they can read `#private` fields
* (or internal slots) that only the instance has. The copy is then wrapped in a view that reads what it inherits
* from the instance (see `createDocumentView`), so its getters and methods keep working. The view keeps the instance
* referenced, with all its data, including the properties the copy leaves out: for such documents, leaving
* properties out of the documents store hides them but does not save memory. Plain objects, and instances of
* classes without accessors or methods, are copied without a view and do not keep the original referenced.
*/
function copyDocument(obj, descriptors) {
	const proto = Object.getPrototypeOf(obj);
	const copy = Object.create(proto, descriptors);
	return hasClassCode(proto) ? createDocumentView(copy, viewInstances.get(obj) ?? obj) : copy;
}
function cloneWithDataProperty(obj, key, value) {
	const descriptors = Object.getOwnPropertyDescriptors(obj);
	const previous = getPathValue(descriptors, key);
	setOwnValue(descriptors, key, {
		value,
		writable: true,
		enumerable: previous === void 0 || isPlaceholder(previous) ? true : previous.enumerable,
		configurable: true
	});
	return copyDocument(obj, descriptors);
}
/**
* Reads the property `key` of `obj` as a segment of a document path. `__proto__` is read only when it is an own
* property (a document parsed from JSON can have one): otherwise it is the prototype of `obj`, which walking a path
* must never reach.
*/
function getPathValue(obj, key) {
	return key === "__proto__" && !Object.hasOwn(obj, key) ? void 0 : obj[key];
}
/**
* Sets `obj[key]` to `value` as an own data property. Unlike an assignment, a `__proto__` key never sets the
* prototype of `obj`.
*/
function setOwnValue(obj, key, value) {
	if (key === "__proto__") Object.defineProperty(obj, key, {
		value,
		writable: true,
		enumerable: true,
		configurable: true
	});
	else obj[key] = value;
}
var placeholderGetters = /* @__PURE__ */ new WeakSet();
function readsUndefined() {}
placeholderGetters.add(readsUndefined);
/**
* The descriptor of an own property that a copy of a document defines in place of an inherited one, so that reading
* it gives `value` (`undefined` hides the inherited value). Like the inherited properties of a class, it is not
* enumerable: it stays out of `Object.keys`, JSON and snapshots, and `cloneWithDataProperty` treats it as absent.
*/
function placeholderProperty(value) {
	let get = readsUndefined;
	if (value !== void 0) {
		get = () => value;
		placeholderGetters.add(get);
	}
	return {
		get,
		enumerable: false,
		configurable: true
	};
}
function isPlaceholder(descriptor) {
	return descriptor.get !== void 0 && placeholderGetters.has(descriptor.get);
}
function cloneWithValueAtPath(obj, path, value) {
	const [key, ...rest] = path;
	if (rest.length === 0) return cloneWithDataProperty(obj, key, value);
	const next = getPathValue(obj, key);
	return cloneWithDataProperty(obj, key, cloneWithValueAtPath(next != null && typeof next === "object" ? next : {}, rest, value));
}
/**
* Checks if the provided input is an async function or if the input is an array
* containing at least one async function.
*
* @param func - A single function or an array of functions to check.
*               Non-function values are ignored.
* @returns `true` if the input is an async function or an array containing at least
*          one async function, otherwise `false`.
*/
function isAsyncFunction(func) {
	if (Array.isArray(func)) return func.some((item) => isAsyncFunction(item));
	return func?.constructor?.name === "AsyncFunction";
}
var withIntersection = "intersection" in /* @__PURE__ */ new Set();
function setIntersection(...sets) {
	if (sets.length === 0) return /* @__PURE__ */ new Set();
	if (sets.length === 1) return sets[0];
	if (sets.length === 2) {
		const set1 = sets[0];
		const set2 = sets[1];
		if (withIntersection) return set1.intersection(set2);
		const result = /* @__PURE__ */ new Set();
		const base = set1.size < set2.size ? set1 : set2;
		const other = base === set1 ? set2 : set1;
		for (const value of base) if (other.has(value)) result.add(value);
		return result;
	}
	const min = {
		index: 0,
		size: sets[0].size
	};
	for (let i = 1; i < sets.length; i++) if (sets[i].size < min.size) {
		min.index = i;
		min.size = sets[i].size;
	}
	if (withIntersection) {
		let base = sets[min.index];
		for (let i = 0; i < sets.length; i++) {
			if (i === min.index) continue;
			base = base.intersection(sets[i]);
		}
		return base;
	}
	const base = new Set(sets[min.index]);
	for (let i = 0; i < sets.length; i++) {
		if (i === min.index) continue;
		const other = sets[i];
		for (const value of base) if (!other.has(value)) base.delete(value);
	}
	return base;
}
"union" in /* @__PURE__ */ new Set();
var pendingYields = [];
var yieldChannel;
function drainPendingYields() {
	pendingYields.shift()?.();
}
function yieldToEventLoop() {
	const scheduler = globalThis.scheduler;
	if (typeof scheduler?.yield === "function") return scheduler.yield();
	const setImmediateFn = globalThis.setImmediate;
	if (typeof setImmediateFn === "function") return new Promise((resolve) => {
		setImmediateFn(resolve);
	});
	if (typeof MessageChannel !== "undefined") {
		if (!yieldChannel) {
			yieldChannel = new MessageChannel();
			yieldChannel.port1.onmessage = drainPendingYields;
		}
		return new Promise((resolve) => {
			pendingYields.push(resolve);
			yieldChannel.port2.postMessage(null);
		});
	}
	return new Promise((resolve) => {
		setTimeout(resolve, 0);
	});
}
function uniqueTokens(tokens) {
	return tokens.length > 1 ? Array.from(new Set(tokens)) : tokens;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/errors.js
var errors = {
	NO_LANGUAGE_WITH_CUSTOM_TOKENIZER: "Do not pass the language option to create when using a custom tokenizer.",
	LANGUAGE_NOT_SUPPORTED: `Language "%s" is not supported.\nSupported languages are:\n - ${[...SUPPORTED_LANGUAGES, MULTILINGUAL_LANGUAGE].join("\n - ")}`,
	INVALID_STEMMER_FUNCTION_TYPE: `config.stemmer property must be a function.`,
	MISSING_STEMMER: `As of version 1.0.0 zbsearch does not ship non English stemmers by default. To solve this, please explicitly import and specify the "%s" stemmer from the package @zbsearch/stemmers. See https://docs.zbsearch.com/docs/zbsearch-js/text-analysis/stemming for more information.`,
	CUSTOM_STOP_WORDS_MUST_BE_FUNCTION_OR_ARRAY: "Custom stop words array must only contain strings.",
	INVALID_NORMALIZATION_CACHE_SIZE: "config.normalizationCacheSize must be a non-negative integer, received %s.",
	UNSUPPORTED_COMPONENT: `Unsupported component "%s".`,
	COMPONENT_MUST_BE_FUNCTION: `The component "%s" must be a function.`,
	COMPONENT_MUST_BE_FUNCTION_OR_ARRAY_FUNCTIONS: `The component "%s" must be a function or an array of functions.`,
	INVALID_SCHEMA_TYPE: `Unsupported schema type "%s" at "%s". Expected "string", "boolean" or "number" or array of them.`,
	DOCUMENT_ID_MUST_BE_STRING: `Document id must be of type "string". Got "%s" instead.`,
	DOCUMENT_ALREADY_EXISTS: `A document with id "%s" already exists.`,
	DOCUMENT_DOES_NOT_EXIST: `A document with id "%s" does not exists.`,
	MISSING_DOCUMENT_PROPERTY: `Missing searchable property "%s".`,
	INVALID_DOCUMENT_PROPERTY: `Invalid document property "%s": expected "%s", got "%s"`,
	UNKNOWN_INDEX: `Invalid property name "%s". Expected a wildcard string ("*") or array containing one of the following properties: %s`,
	INVALID_BOOST_VALUE: `Boost value must be a number greater than, or less than 0.`,
	INVALID_FILTER_OPERATION: `You can only use one operation per filter, you requested %d.`,
	SCHEMA_VALIDATION_FAILURE: `Cannot insert document due schema validation failure on "%s" property.`,
	INVALID_BATCH_SIZE: `Batch size must be an integer greater than 0. Got "%s" instead.`,
	INVALID_SORT_SCHEMA_TYPE: `Unsupported sort schema type "%s" at "%s". Expected "string" or "number".`,
	CANNOT_SORT_BY_ARRAY: `Cannot configure sort for "%s" because it is an array (%s).`,
	UNABLE_TO_SORT_ON_UNKNOWN_FIELD: `Unable to sort on unknown field "%s". Allowed fields: %s`,
	SORT_DISABLED: `Sort is disabled. Please read the documentation at https://docs.zbsearch.com/docs/zbsearch-js for more information.`,
	UNKNOWN_GROUP_BY_PROPERTY: `Unknown groupBy property "%s".`,
	INVALID_GROUP_BY_PROPERTY: `Invalid groupBy property "%s". Allowed types: "%s", but given "%s".`,
	UNKNOWN_FILTER_PROPERTY: `Unknown filter property "%s".`,
	UNKNOWN_VECTOR_PROPERTY: `Unknown vector property "%s". Make sure the property exists in the schema and is configured as a vector.`,
	INVALID_VECTOR_SIZE: `Vector size must be a number greater than 0. Got "%s" instead.`,
	INVALID_VECTOR_VALUE: `Vector value must be a number greater than 0. Got "%s" instead.`,
	INVALID_INPUT_VECTOR: `Property "%s" was declared as a %s-dimensional vector, but got a %s-dimensional vector instead.\nInput vectors must be of the size declared in the schema, as calculating similarity between vectors of different sizes can lead to unexpected results.`,
	WRONG_SEARCH_PROPERTY_TYPE: `Property "%s" is not searchable. Only "string" properties are searchable.`,
	FACET_NOT_SUPPORTED: `Facet doens't support the type "%s".`,
	INVALID_DISTANCE_SUFFIX: `Invalid distance suffix "%s". Valid suffixes are: cm, m, km, mi, yd, ft.`,
	INVALID_SEARCH_MODE: `Invalid search mode "%s". Valid modes are: "fulltext", "vector", "hybrid".`,
	MISSING_VECTOR_AND_SECURE_PROXY: `No vector was provided and no secure proxy was configured. Please provide a vector or configure an ZBSearch Secure Proxy to perform hybrid search.`,
	MISSING_TERM: `"term" is a required parameter when performing hybrid search. Please provide a search term.`,
	INVALID_VECTOR_INPUT: `Invalid "vector" property. Expected an object with "value" and "property" properties, but got "%s" instead.`,
	PLUGIN_CRASHED: `A plugin crashed during initialization. Please check the error message for more information:`,
	PLUGIN_SECURE_PROXY_NOT_FOUND: `Could not find '@zbsearch/secure-proxy-plugin' installed in your ZBSearch instance.\nPlease install it before proceeding with creating an answer session.\nRead more at https://docs.zbsearch.com/docs/zbsearch-js/plugins/plugin-secure-proxy#plugin-secure-proxy\n`,
	PLUGIN_SECURE_PROXY_MISSING_CHAT_MODEL: `Could not find a chat model defined in the secure proxy plugin configuration.\nPlease provide a chat model before proceeding with creating an answer session.\nRead more at https://docs.zbsearch.com/docs/zbsearch-js/plugins/plugin-secure-proxy#plugin-secure-proxy\n`,
	ANSWER_SESSION_LAST_MESSAGE_IS_NOT_ASSISTANT: `The last message in the session is not an assistant message. Cannot regenerate non-assistant messages.`,
	PLUGIN_COMPONENT_CONFLICT: `The component "%s" is already defined. The plugin "%s" is trying to redefine it.`,
	IVF_INDEX_REQUIRES_FACTORY: `Vector index "%s" was serialized as IVF. Import ivf from "zbsearch/trees/vector-ivf" and pass indexes.%s at create().`,
	INVALID_BINARY_SNAPSHOT: `Invalid binary snapshot: %s.`,
	UNSUPPORTED_BINARY_SNAPSHOT_VERSION: `Unsupported binary snapshot version %s. This build of ZBSearch reads versions 1 to %s.`,
	BINARY_SNAPSHOT_CHECKSUM_MISMATCH: `Binary snapshot checksum mismatch in %s: the data is corrupted or truncated.`,
	BINARY_SNAPSHOT_COMPONENT_MISMATCH: `The binary snapshot stores the %s of the built-in component, but this database uses a custom %s component.`,
	BINARY_SNAPSHOT_ASYNC_COMPONENT: `The %s component saves asynchronously. Use saveBinary instead of saveBinarySync.`,
	VECTOR_INDEX_KIND_MISMATCH: `Vector index "%s" was serialized as "%s", but the index configured for it is "%s". Pass a matching factory in indexes.%s at create().`,
	VECTOR_INDEX_BINARY_UNSUPPORTED: `Vector index "%s" was saved as a binary snapshot, but its "%s" factory has no fromBinarySnapshot.`,
	RESERVED_SCHEMA_PROPERTY: `"%s" is a reserved property name and cannot be used in the schema.`,
	INVALID_STORE_CONFIG: `Invalid "store" option: %s.`,
	PROPERTY_NOT_STORED: `Property "%s" is excluded from the documents store (store.exclude), so it cannot be used for %s.`,
	VECTOR_NOT_STORED: `Vector property "%s" is not in the documents store (store.vectors is off), so it cannot be used for %s.`,
	UNSTORED_PROPERTIES_NOT_SUPPORTED: `The configured index component cannot remove values that are not in the documents store, so "store.exclude" cannot name the searchable property "%s". Keep it stored, or use an index component that implements "removeUnstored".`,
	SUGGEST_NOT_SUPPORTED: `The configured index component does not support "suggest", as it cannot expand a query token into the indexed words it matches.`,
	FREEZE_NOT_SUPPORTED: `Freezing needs the built-in index component: the configured index component cannot be frozen.`,
	INVALID_FREEZE_CONFIG: `Invalid "freeze" option: %s.`
};
function createError(code, ...args) {
	const error = new Error(sprintf(errors[code] ?? `Unsupported ZBSearch Error code: ${code}`, ...args));
	error.code = code;
	const errorCtor = Error;
	if (typeof errorCtor.captureStackTrace === "function") errorCtor.captureStackTrace(error);
	return error;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/defaults.js
function formatElapsedTime(n) {
	return {
		raw: Number(n),
		formatted: formatNanoseconds(n)
	};
}
function getDocumentIndexId(doc) {
	if (doc.id) {
		if (typeof doc.id !== "string") throw createError("DOCUMENT_ID_MUST_BE_STRING", typeof doc.id);
		return doc.id;
	}
	return uniqueId();
}
function assertSchemaHasNoReservedKeys(schema, prefix = "") {
	for (const [prop, type] of Object.entries(schema)) {
		if (prop === "__vector") throw createError("RESERVED_SCHEMA_PROPERTY", `${prefix}${prop}`);
		if (typeof type === "object" && type !== null && !Array.isArray(type)) assertSchemaHasNoReservedKeys(type, `${prefix}${prop}.`);
	}
}
function validateSchema(doc, schema) {
	for (const [prop, type] of Object.entries(schema)) {
		const value = doc[prop];
		if (typeof value === "undefined") continue;
		if (type === "geopoint" && typeof value === "object" && typeof value.lon === "number" && typeof value.lat === "number") continue;
		if (type === "enum" && (typeof value === "string" || typeof value === "number")) continue;
		if (type === "enum[]" && Array.isArray(value)) {
			const valueLength = value.length;
			for (let i = 0; i < valueLength; i++) if (typeof value[i] !== "string" && typeof value[i] !== "number") return prop + "." + i;
			continue;
		}
		if (isVectorType(type)) {
			const vectorSize = getVectorSize(type);
			if (!Array.isArray(value) || value.length !== vectorSize) throw createError("INVALID_INPUT_VECTOR", prop, vectorSize, value.length);
			continue;
		}
		if (isArrayType(type)) {
			if (!Array.isArray(value)) return prop;
			const expectedType = getInnerType(type);
			const valueLength = value.length;
			for (let i = 0; i < valueLength; i++) if (typeof value[i] !== expectedType) return prop + "." + i;
			continue;
		}
		if (typeof type === "object") {
			if (!value || typeof value !== "object") return prop;
			const subProp = validateSchema(value, type);
			if (subProp) return prop + "." + subProp;
			continue;
		}
		if (typeof value !== type) return prop;
	}
}
var IS_ARRAY_TYPE = {
	string: false,
	number: false,
	boolean: false,
	enum: false,
	geopoint: false,
	"string[]": true,
	"number[]": true,
	"boolean[]": true,
	"enum[]": true
};
var INNER_TYPE = {
	"string[]": "string",
	"number[]": "number",
	"boolean[]": "boolean",
	"enum[]": "enum"
};
function isGeoPointType(type) {
	return type === "geopoint";
}
function isVectorType(type) {
	return typeof type === "string" && /^vector\[\d+\]$/.test(type);
}
function isArrayType(type) {
	return typeof type === "string" && IS_ARRAY_TYPE[type];
}
function getInnerType(type) {
	return INNER_TYPE[type];
}
function getVectorSize(type) {
	const size = Number(type.slice(7, -1));
	switch (true) {
		case isNaN(size): throw createError("INVALID_VECTOR_VALUE", type);
		case size <= 0: throw createError("INVALID_VECTOR_SIZE", type);
		default: return size;
	}
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/internal-document-id-store.js
function createInternalDocumentIDStore() {
	return {
		idToInternalId: /* @__PURE__ */ new Map(),
		internalIdToId: [],
		save: save$5,
		load: load$5
	};
}
function save$5(store) {
	return { internalIdToId: store.internalIdToId };
}
function load$5(zbsearch, raw) {
	const { internalIdToId } = raw;
	zbsearch.internalDocumentIDStore.idToInternalId.clear();
	zbsearch.internalDocumentIDStore.internalIdToId = [];
	const internalIdToIdLength = internalIdToId.length;
	for (let i = 0; i < internalIdToIdLength; i++) {
		const internalIdItem = internalIdToId[i];
		zbsearch.internalDocumentIDStore.idToInternalId.set(internalIdItem, i + 1);
		zbsearch.internalDocumentIDStore.internalIdToId.push(internalIdItem);
	}
}
function getInternalDocumentId(store, id) {
	if (typeof id === "string") {
		const internalId = store.idToInternalId.get(id);
		if (internalId) return internalId;
		const currentId = store.idToInternalId.size + 1;
		store.idToInternalId.set(id, currentId);
		store.internalIdToId.push(id);
		return currentId;
	}
	if (id > store.internalIdToId.length) return getInternalDocumentId(store, id.toString());
	return id;
}
function getDocumentIdFromInternalId(store, internalId) {
	if (store.internalIdToId.length < internalId) throw new Error(`Invalid internalId ${internalId}`);
	return store.internalIdToId[internalId - 1];
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/documents-store.js
function create$4(_, sharedInternalDocumentStore) {
	return {
		sharedInternalDocumentStore,
		docs: {},
		count: 0
	};
}
function get(store, id) {
	const internalId = getInternalDocumentId(store.sharedInternalDocumentStore, id);
	return store.docs[internalId];
}
function getMultiple(store, ids) {
	const idsLength = ids.length;
	const found = Array.from({ length: idsLength });
	for (let i = 0; i < idsLength; i++) {
		const internalId = getInternalDocumentId(store.sharedInternalDocumentStore, ids[i]);
		found[i] = store.docs[internalId];
	}
	return found;
}
function getAll(store) {
	return store.docs;
}
function store(store, id, internalId, doc) {
	if (typeof store.docs[internalId] !== "undefined") return false;
	store.docs[internalId] = doc;
	store.count++;
	return true;
}
function remove$2(store, id) {
	const internalId = getInternalDocumentId(store.sharedInternalDocumentStore, id);
	if (typeof store.docs[internalId] === "undefined") return false;
	delete store.docs[internalId];
	store.count--;
	return true;
}
function count$1(store) {
	return store.count;
}
function load$4(sharedInternalDocumentStore, raw) {
	const rawDocument = raw;
	return {
		docs: rawDocument.docs,
		count: rawDocument.count,
		sharedInternalDocumentStore
	};
}
function save$4(store) {
	return {
		docs: store.docs,
		count: store.count
	};
}
function createDocumentsStore() {
	return {
		create: create$4,
		get,
		getMultiple,
		getAll,
		store,
		remove: remove$2,
		count: count$1,
		load: load$4,
		save: save$4
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/hooks.js
var OBJECT_COMPONENTS = [
	"tokenizer",
	"index",
	"documentsStore",
	"sorter",
	"pinning"
];
var FUNCTION_COMPONENTS = [
	"validateSchema",
	"getDocumentIndexId",
	"getDocumentProperties",
	"formatElapsedTime"
];
function runSingleHook(hooks, zbsearch, id, doc) {
	if (!hooks.length) return;
	if (hooks.some(isAsyncFunction)) return (async () => {
		for (const hook of hooks) await hook(zbsearch, id, doc);
	})();
	else for (const hook of hooks) hook(zbsearch, id, doc);
}
function runMultipleHook(hooks, zbsearch, docsOrIds) {
	if (!hooks.length) return;
	if (hooks.some(isAsyncFunction)) return (async () => {
		for (const hook of hooks) await hook(zbsearch, docsOrIds);
	})();
	else for (const hook of hooks) hook(zbsearch, docsOrIds);
}
function runAfterSearch(hooks, db, params, language, results) {
	if (hooks.some(isAsyncFunction)) return (async () => {
		for (const hook of hooks) await hook(db, params, language, results);
	})();
	else for (const hook of hooks) hook(db, params, language, results);
}
function runBeforeSearch(hooks, db, params, language) {
	if (hooks.some(isAsyncFunction)) return (async () => {
		for (const hook of hooks) await hook(db, params, language);
	})();
	else for (const hook of hooks) hook(db, params, language);
}
function runAfterCreate(hooks, db) {
	if (hooks.some(isAsyncFunction)) return (async () => {
		for (const hook of hooks) await hook(db);
	})();
	else for (const hook of hooks) hook(db);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/avl.js
var AVLNode = class AVLNode {
	k;
	v;
	l = null;
	r = null;
	h = 1;
	constructor(key, value) {
		this.k = key;
		this.v = new Set(value);
	}
	updateHeight() {
		const leftHeight = this.l ? this.l.h : 0;
		const rightHeight = this.r ? this.r.h : 0;
		this.h = leftHeight >= rightHeight ? leftHeight + 1 : rightHeight + 1;
	}
	static getHeight(node) {
		return node ? node.h : 0;
	}
	getBalanceFactor() {
		return (this.l ? this.l.h : 0) - (this.r ? this.r.h : 0);
	}
	rotateLeft() {
		const newRoot = this.r;
		this.r = newRoot.l;
		newRoot.l = this;
		this.updateHeight();
		newRoot.updateHeight();
		return newRoot;
	}
	rotateRight() {
		const newRoot = this.l;
		this.l = newRoot.r;
		newRoot.r = this;
		this.updateHeight();
		newRoot.updateHeight();
		return newRoot;
	}
	toJSON() {
		return {
			k: this.k,
			v: Array.from(this.v),
			l: this.l ? this.l.toJSON() : null,
			r: this.r ? this.r.toJSON() : null,
			h: this.h
		};
	}
	static fromJSON(json) {
		const node = new AVLNode(json.k, json.v);
		node.l = json.l ? AVLNode.fromJSON(json.l) : null;
		node.r = json.r ? AVLNode.fromJSON(json.r) : null;
		node.h = json.h;
		return node;
	}
};
var AVLTree = class AVLTree {
	root = null;
	insertCount = 0;
	constructor(key, value) {
		if (key !== void 0 && value !== void 0) this.root = new AVLNode(key, value);
	}
	insert(key, value, rebalanceThreshold = 1e3) {
		this.root = this.insertNode(this.root, key, value, rebalanceThreshold);
	}
	insertMultiple(key, value, rebalanceThreshold = 1e3) {
		for (let i = 0; i < value.length; i++) this.insert(key, value[i], rebalanceThreshold);
	}
	rebalance() {
		if (this.root) this.root = this.rebalanceNode(this.root);
	}
	toJSON() {
		return {
			root: this.root ? this.root.toJSON() : null,
			insertCount: this.insertCount
		};
	}
	static fromJSON(json) {
		const tree = new AVLTree();
		tree.root = json.root ? AVLNode.fromJSON(json.root) : null;
		tree.insertCount = json.insertCount || 0;
		return tree;
	}
	insertNode(node, key, value, rebalanceThreshold) {
		if (node === null) return new AVLNode(key, [value]);
		const willRebalance = rebalanceThreshold === 1 || (this.insertCount + 1) % rebalanceThreshold === 0;
		const pathNodes = [];
		const pathParents = willRebalance ? [] : [];
		let current = node;
		let parent = null;
		while (current !== null) {
			pathNodes.push(current);
			if (willRebalance) pathParents.push(parent);
			const currentKey = current.k;
			if (key < currentKey) {
				const left = current.l;
				if (left === null) {
					const newNode = new AVLNode(key, [value]);
					current.l = newNode;
					pathNodes.push(newNode);
					if (willRebalance) pathParents.push(current);
					break;
				}
				parent = current;
				current = left;
			} else if (key > currentKey) {
				const right = current.r;
				if (right === null) {
					const newNode = new AVLNode(key, [value]);
					current.r = newNode;
					pathNodes.push(newNode);
					if (willRebalance) pathParents.push(current);
					break;
				}
				parent = current;
				current = right;
			} else {
				current.v.add(value);
				return node;
			}
		}
		this.insertCount++;
		if (willRebalance) for (let i = pathNodes.length - 1; i >= 0; i--) {
			const currentNode = pathNodes[i];
			const nodeParent = pathParents[i];
			currentNode.updateHeight();
			const balanceFactor = currentNode.getBalanceFactor();
			if (balanceFactor > 1 || balanceFactor < -1) {
				const rebalancedNode = this.rebalanceNode(currentNode);
				if (nodeParent) {
					if (nodeParent.l === currentNode) nodeParent.l = rebalancedNode;
					else nodeParent.r = rebalancedNode;
				} else node = rebalancedNode;
			}
		}
		else for (let i = pathNodes.length - 1; i >= 0; i--) pathNodes[i].updateHeight();
		return node;
	}
	rebalanceNode(node) {
		const balanceFactor = node.getBalanceFactor();
		if (balanceFactor > 1) {
			const left = node.l;
			if (left && left.getBalanceFactor() >= 0) return node.rotateRight();
			if (left) {
				node.l = left.rotateLeft();
				return node.rotateRight();
			}
		}
		if (balanceFactor < -1) {
			const right = node.r;
			if (right && right.getBalanceFactor() <= 0) return node.rotateLeft();
			if (right) {
				node.r = right.rotateRight();
				return node.rotateLeft();
			}
		}
		return node;
	}
	find(key) {
		const node = this.findNodeByKey(key);
		return node ? node.v : null;
	}
	contains(key) {
		let node = this.root;
		while (node !== null) {
			const nodeKey = node.k;
			if (key < nodeKey) node = node.l;
			else if (key > nodeKey) node = node.r;
			else return true;
		}
		return false;
	}
	getSize() {
		let count = 0;
		const stack = [];
		let current = this.root;
		while (current || stack.length > 0) {
			while (current) {
				stack.push(current);
				current = current.l;
			}
			current = stack.pop();
			count++;
			current = current.r;
		}
		return count;
	}
	isBalanced() {
		if (!this.root) return true;
		const stack = [this.root];
		while (stack.length > 0) {
			const node = stack.pop();
			const balanceFactor = node.getBalanceFactor();
			if (balanceFactor > 1 || balanceFactor < -1) return false;
			if (node.l) stack.push(node.l);
			if (node.r) stack.push(node.r);
		}
		return true;
	}
	remove(key) {
		this.root = this.removeNode(this.root, key);
	}
	removeDocument(key, id) {
		const node = this.findNodeByKey(key);
		if (!node) return;
		if (node.v.size === 1) this.root = this.removeNode(this.root, key);
		else node.v.delete(id);
	}
	findNodeByKey(key) {
		let node = this.root;
		while (node !== null) {
			const nodeKey = node.k;
			if (key < nodeKey) node = node.l;
			else if (key > nodeKey) node = node.r;
			else return node;
		}
		return null;
	}
	removeNode(node, key) {
		if (node === null) return null;
		const path = [];
		let current = node;
		while (current !== null && current.k !== key) {
			path.push(current);
			if (key < current.k) current = current.l;
			else current = current.r;
		}
		if (current === null) return node;
		if (current.l === null || current.r === null) {
			const child = current.l ?? current.r;
			if (path.length === 0) node = child;
			else {
				const parent = path[path.length - 1];
				if (parent.l === current) parent.l = child;
				else parent.r = child;
			}
		} else {
			path.push(current);
			let successorParent = current;
			let successor = current.r;
			while (successor.l !== null) {
				successorParent = successor;
				path.push(successor);
				successor = successor.l;
			}
			current.k = successor.k;
			current.v = successor.v;
			if (successorParent.l === successor) successorParent.l = successor.r;
			else successorParent.r = successor.r;
		}
		for (let i = path.length - 1; i >= 0; i--) {
			const currentNode = path[i];
			currentNode.updateHeight();
			const balanceFactor = currentNode.getBalanceFactor();
			if (balanceFactor > 1 || balanceFactor < -1) {
				const rebalancedNode = this.rebalanceNode(currentNode);
				if (i > 0) {
					const parent = path[i - 1];
					if (parent.l === currentNode) parent.l = rebalancedNode;
					else parent.r = rebalancedNode;
				} else node = rebalancedNode;
			}
		}
		return node;
	}
	rangeSearch(min, max) {
		const result = /* @__PURE__ */ new Set();
		const stack = [];
		let current = this.root;
		while (current || stack.length > 0) {
			while (current) if (current.k < min) current = current.r;
			else {
				stack.push(current);
				current = current.l;
			}
			current = stack.pop();
			if (current.k > max) break;
			for (const value of current.v) result.add(value);
			current = current.r;
		}
		return result;
	}
	greaterThan(key, inclusive = false) {
		const result = /* @__PURE__ */ new Set();
		const stack = [];
		let current = this.root;
		while (current || stack.length > 0) {
			while (current) if (inclusive ? current.k < key : current.k <= key) current = current.r;
			else {
				stack.push(current);
				current = current.r;
			}
			if (stack.length === 0) break;
			current = stack.pop();
			if (inclusive && current.k >= key || !inclusive && current.k > key) {
				for (const value of current.v) result.add(value);
				current = current.l;
			} else break;
		}
		return result;
	}
	lessThan(key, inclusive = false) {
		const result = /* @__PURE__ */ new Set();
		const stack = [];
		let current = this.root;
		while (current || stack.length > 0) {
			while (current) if (inclusive ? current.k > key : current.k >= key) current = current.l;
			else {
				stack.push(current);
				current = current.l;
			}
			if (stack.length === 0) break;
			current = stack.pop();
			if (inclusive && current.k <= key || !inclusive && current.k < key) {
				for (const value of current.v) result.add(value);
				current = current.r;
			} else break;
		}
		return result;
	}
};
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/bkd.js
var EARTH_RADIUS = 6371e3;
var BKDNode = class BKDNode {
	point;
	docIDs;
	left;
	right;
	parent;
	constructor(point, docIDs) {
		this.point = point;
		this.docIDs = new Set(docIDs);
		this.left = null;
		this.right = null;
		this.parent = null;
	}
	toJSON() {
		return {
			point: this.point,
			docIDs: Array.from(this.docIDs),
			left: this.left ? this.left.toJSON() : null,
			right: this.right ? this.right.toJSON() : null
		};
	}
	static fromJSON(json, parent = null) {
		const node = new BKDNode(json.point, json.docIDs);
		node.parent = parent;
		if (json.left) node.left = BKDNode.fromJSON(json.left, node);
		if (json.right) node.right = BKDNode.fromJSON(json.right, node);
		return node;
	}
};
var BKDTree = class BKDTree {
	root;
	nodeMap;
	constructor() {
		this.root = null;
		this.nodeMap = /* @__PURE__ */ new Map();
	}
	getPointKey(point) {
		return point.lon + "," + point.lat;
	}
	insert(point, docIDs) {
		const lon = point.lon;
		const lat = point.lat;
		const pointKey = lon + "," + lat;
		const existingNode = this.nodeMap.get(pointKey);
		if (existingNode) {
			for (let i = 0; i < docIDs.length; i++) existingNode.docIDs.add(docIDs[i]);
			return;
		}
		const newNode = new BKDNode(point, docIDs);
		this.nodeMap.set(pointKey, newNode);
		const root = this.root;
		if (root == null) {
			this.root = newNode;
			return;
		}
		let node = root;
		let depth = 0;
		while (true) {
			const axis = depth & 1;
			const nodePoint = node.point;
			if ((axis ? lat : lon) < (axis ? nodePoint.lat : nodePoint.lon)) {
				const left = node.left;
				if (left == null) {
					node.left = newNode;
					newNode.parent = node;
					return;
				}
				node = left;
			} else {
				const right = node.right;
				if (right == null) {
					node.right = newNode;
					newNode.parent = node;
					return;
				}
				node = right;
			}
			depth++;
		}
	}
	contains(point) {
		return this.nodeMap.has(point.lon + "," + point.lat);
	}
	getDocIDsByCoordinates(point) {
		const pointKey = this.getPointKey(point);
		const node = this.nodeMap.get(pointKey);
		if (node) return Array.from(node.docIDs);
		return null;
	}
	removeDocByID(point, docID) {
		const pointKey = this.getPointKey(point);
		const node = this.nodeMap.get(pointKey);
		if (node) {
			node.docIDs.delete(docID);
			if (node.docIDs.size === 0) {
				this.nodeMap.delete(pointKey);
				this.deleteNode(node);
			}
		}
	}
	deleteNode(node) {
		const parent = node.parent;
		const child = node.left ? node.left : node.right;
		if (child) child.parent = parent;
		if (parent) {
			if (parent.left === node) parent.left = child;
			else if (parent.right === node) parent.right = child;
		} else {
			this.root = child;
			if (this.root) this.root.parent = null;
		}
	}
	searchByRadius(center, radius, inclusive = true, sort = "asc", highPrecision = false) {
		const root = this.root;
		if (root == null) return [];
		const distanceFn = highPrecision ? BKDTree.vincentyDistance : BKDTree.haversineDistance;
		const axisDistanceFn = highPrecision ? BKDTree.vincentyAxisDistance : BKDTree.haversineAxisDistance;
		const result = [];
		const sortedEntries = [];
		const isAsc = sort == null || sort.toLowerCase() === "asc";
		if (inclusive) {
			const stack = [root];
			const depths = [0];
			while (stack.length > 0) {
				const node = stack.pop();
				const depth = depths.pop();
				const dist = distanceFn(center, node.point);
				if (dist <= radius) {
					const entry = {
						point: node.point,
						docIDs: Array.from(node.docIDs)
					};
					if (sort) sortedEntries.push([dist, entry]);
					else result.push(entry);
				}
				const axis = depth & 1;
				const searchLeft = (axis === 0 ? center.lon : center.lat) < (axis === 0 ? node.point.lon : node.point.lat);
				const near = searchLeft ? node.left : node.right;
				const far = searchLeft ? node.right : node.left;
				if (near != null) {
					stack.push(near);
					depths.push(depth + 1);
				}
				if (far != null && axisDistanceFn(center, node.point, axis) <= radius) {
					stack.push(far);
					depths.push(depth + 1);
				}
			}
		} else {
			const stack = [root];
			while (stack.length > 0) {
				const node = stack.pop();
				const dist = distanceFn(center, node.point);
				if (dist > radius) {
					const entry = {
						point: node.point,
						docIDs: Array.from(node.docIDs)
					};
					if (sort) sortedEntries.push([dist, entry]);
					else result.push(entry);
				}
				if (node.left != null) stack.push(node.left);
				if (node.right != null) stack.push(node.right);
			}
		}
		if (sort && sortedEntries.length > 0) {
			sortedEntries.sort((a, b) => isAsc ? a[0] - b[0] : b[0] - a[0]);
			return sortedEntries.map(([, entry]) => entry);
		}
		return result;
	}
	searchByPolygon(polygon, inclusive = true, sort = null, highPrecision = false) {
		const root = this.root;
		if (root == null) return [];
		const bounds = BKDTree.getPolygonBounds(polygon);
		const result = [];
		const sortedEntries = [];
		const isAsc = sort == null || sort.toLowerCase() === "asc";
		const centroid = sort ? BKDTree.calculatePolygonCentroid(polygon) : null;
		const distanceFn = sort != null ? highPrecision ? BKDTree.vincentyDistance : BKDTree.haversineDistance : null;
		if (inclusive) {
			const stack = [root];
			const depths = [0];
			while (stack.length > 0) {
				const node = stack.pop();
				const depth = depths.pop();
				const axis = depth & 1;
				if (axis === 0 ? bounds.minLon < node.point.lon : bounds.minLat < node.point.lat) {
					const left = node.left;
					if (left != null) {
						stack.push(left);
						depths.push(depth + 1);
					}
				}
				if (axis === 0 ? bounds.maxLon >= node.point.lon : bounds.maxLat >= node.point.lat) {
					const right = node.right;
					if (right != null) {
						stack.push(right);
						depths.push(depth + 1);
					}
				}
				const point = node.point;
				if (point.lon >= bounds.minLon && point.lon <= bounds.maxLon && point.lat >= bounds.minLat && point.lat <= bounds.maxLat && BKDTree.isPointInPolygon(polygon, point)) {
					const entry = {
						point,
						docIDs: Array.from(node.docIDs)
					};
					if (sort && distanceFn && centroid) sortedEntries.push([distanceFn(centroid, point), entry]);
					else result.push(entry);
				}
			}
		} else {
			const stack = [{
				node: root,
				depth: 0
			}];
			while (stack.length > 0) {
				const { node, depth } = stack.pop();
				if (node == null) continue;
				if (node.left != null) stack.push({
					node: node.left,
					depth: depth + 1
				});
				if (node.right != null) stack.push({
					node: node.right,
					depth: depth + 1
				});
				const point = node.point;
				if (!(point.lon >= bounds.minLon && point.lon <= bounds.maxLon && point.lat >= bounds.minLat && point.lat <= bounds.maxLat && BKDTree.isPointInPolygon(polygon, point))) {
					const entry = {
						point,
						docIDs: Array.from(node.docIDs)
					};
					if (sort && distanceFn && centroid) sortedEntries.push([distanceFn(centroid, point), entry]);
					else result.push(entry);
				}
			}
		}
		if (sort && sortedEntries.length > 0) {
			sortedEntries.sort((a, b) => isAsc ? a[0] - b[0] : b[0] - a[0]);
			return sortedEntries.map(([, entry]) => entry);
		}
		return result;
	}
	toJSON() {
		return { root: this.root ? this.root.toJSON() : null };
	}
	static fromJSON(json) {
		const tree = new BKDTree();
		if (json.root) {
			tree.root = BKDNode.fromJSON(json.root);
			tree.buildNodeMap(tree.root);
		}
		return tree;
	}
	buildNodeMap(node) {
		if (node == null) return;
		const pointKey = this.getPointKey(node.point);
		this.nodeMap.set(pointKey, node);
		if (node.left) this.buildNodeMap(node.left);
		if (node.right) this.buildNodeMap(node.right);
	}
	static getPolygonBounds(polygon) {
		let minLon = polygon[0].lon;
		let maxLon = polygon[0].lon;
		let minLat = polygon[0].lat;
		let maxLat = polygon[0].lat;
		for (let i = 1; i < polygon.length; i++) {
			const p = polygon[i];
			if (p.lon < minLon) minLon = p.lon;
			if (p.lon > maxLon) maxLon = p.lon;
			if (p.lat < minLat) minLat = p.lat;
			if (p.lat > maxLat) maxLat = p.lat;
		}
		return {
			minLon,
			maxLon,
			minLat,
			maxLat
		};
	}
	static calculatePolygonCentroid(polygon) {
		let totalArea = 0;
		let centroidX = 0;
		let centroidY = 0;
		const polygonLength = polygon.length;
		for (let i = 0, j = polygonLength - 1; i < polygonLength; j = i++) {
			const xi = polygon[i].lon;
			const yi = polygon[i].lat;
			const xj = polygon[j].lon;
			const yj = polygon[j].lat;
			const areaSegment = xi * yj - xj * yi;
			totalArea += areaSegment;
			centroidX += (xi + xj) * areaSegment;
			centroidY += (yi + yj) * areaSegment;
		}
		totalArea /= 2;
		const centroidCoordinate = 6 * totalArea;
		centroidX /= centroidCoordinate;
		centroidY /= centroidCoordinate;
		return {
			lon: centroidX,
			lat: centroidY
		};
	}
	static isPointInPolygon(polygon, point) {
		let isInside = false;
		const x = point.lon;
		const y = point.lat;
		const polygonLength = polygon.length;
		for (let i = 0, j = polygonLength - 1; i < polygonLength; j = i++) {
			const xi = polygon[i].lon;
			const yi = polygon[i].lat;
			const xj = polygon[j].lon;
			const yj = polygon[j].lat;
			if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) isInside = !isInside;
		}
		return isInside;
	}
	static haversineAxisDistance(center, planePoint, axis) {
		if (axis === 0) return BKDTree.haversineDistance(center, {
			lon: planePoint.lon,
			lat: center.lat
		});
		return BKDTree.haversineDistance(center, {
			lon: center.lon,
			lat: planePoint.lat
		});
	}
	static vincentyAxisDistance(center, planePoint, axis) {
		if (axis === 0) return BKDTree.vincentyDistance(center, {
			lon: planePoint.lon,
			lat: center.lat
		});
		return BKDTree.vincentyDistance(center, {
			lon: center.lon,
			lat: planePoint.lat
		});
	}
	static haversineDistance(coord1, coord2) {
		const P = Math.PI / 180;
		const lat1 = coord1.lat * P;
		const lat2 = coord2.lat * P;
		const deltaLat = (coord2.lat - coord1.lat) * P;
		const deltaLon = (coord2.lon - coord1.lon) * P;
		const a = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
		return EARTH_RADIUS * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
	}
	static vincentyDistance(coord1, coord2) {
		const a = 6378137;
		const f = 1 / 298.257223563;
		const b = .9966471893352525 * a;
		const P = Math.PI / 180;
		const lat1 = coord1.lat * P;
		const lat2 = coord2.lat * P;
		const deltaLon = (coord2.lon - coord1.lon) * P;
		const U1 = Math.atan(.9966471893352525 * Math.tan(lat1));
		const U2 = Math.atan(.9966471893352525 * Math.tan(lat2));
		const sinU1 = Math.sin(U1);
		const cosU1 = Math.cos(U1);
		const sinU2 = Math.sin(U2);
		const cosU2 = Math.cos(U2);
		let lambda = deltaLon;
		let prevLambda;
		let iterationLimit = 1e3;
		let sinSigma;
		let cosSigma;
		let sigma;
		let sinAlpha;
		let cos2Alpha;
		let cos2SigmaM;
		do {
			const sinLambda = Math.sin(lambda);
			const cosLambda = Math.cos(lambda);
			sinSigma = Math.sqrt(cosU2 * sinLambda * (cosU2 * sinLambda) + (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda) * (cosU1 * sinU2 - sinU1 * cosU2 * cosLambda));
			if (sinSigma === 0) return 0;
			cosSigma = sinU1 * sinU2 + cosU1 * cosU2 * cosLambda;
			sigma = Math.atan2(sinSigma, cosSigma);
			sinAlpha = cosU1 * cosU2 * sinLambda / sinSigma;
			cos2Alpha = 1 - sinAlpha * sinAlpha;
			cos2SigmaM = cosSigma - 2 * sinU1 * sinU2 / cos2Alpha;
			if (isNaN(cos2SigmaM)) cos2SigmaM = 0;
			const C = f / 16 * cos2Alpha * (4 + f * (4 - 3 * cos2Alpha));
			prevLambda = lambda;
			lambda = deltaLon + (1 - C) * f * sinAlpha * (sigma + C * sinSigma * (cos2SigmaM + C * cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM)));
		} while (Math.abs(lambda - prevLambda) > 1e-12 && --iterationLimit > 0);
		if (iterationLimit === 0) return NaN;
		const uSquared = cos2Alpha * (a * a - b * b) / (b * b);
		const A = 1 + uSquared / 16384 * (4096 + uSquared * (-768 + uSquared * (320 - 175 * uSquared)));
		const B = uSquared / 1024 * (256 + uSquared * (-128 + uSquared * (74 - 47 * uSquared)));
		const deltaSigma = B * sinSigma * (cos2SigmaM + B / 4 * (cosSigma * (-1 + 2 * cos2SigmaM * cos2SigmaM) - B / 6 * cos2SigmaM * (-3 + 4 * sinSigma * sinSigma) * (-3 + 4 * cos2SigmaM * cos2SigmaM)));
		return b * A * (sigma - deltaSigma);
	}
};
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/bool.js
var BoolNode = class BoolNode {
	true;
	false;
	constructor() {
		this.true = /* @__PURE__ */ new Set();
		this.false = /* @__PURE__ */ new Set();
	}
	insert(value, bool) {
		if (bool) this.true.add(value);
		else this.false.add(value);
	}
	delete(value, bool) {
		if (bool) this.true.delete(value);
		else this.false.delete(value);
	}
	getSize() {
		return this.true.size + this.false.size;
	}
	toJSON() {
		return {
			true: Array.from(this.true),
			false: Array.from(this.false)
		};
	}
	static fromJSON(json) {
		const node = new BoolNode();
		node.true = new Set(json.true);
		node.false = new Set(json.false);
		return node;
	}
};
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/flat.js
var FlatTree = class FlatTree {
	numberToDocumentId;
	constructor() {
		this.numberToDocumentId = /* @__PURE__ */ new Map();
	}
	insert(key, value) {
		if (this.numberToDocumentId.has(key)) this.numberToDocumentId.get(key).add(value);
		else this.numberToDocumentId.set(key, /* @__PURE__ */ new Set([value]));
	}
	find(key) {
		const idSet = this.numberToDocumentId.get(key);
		return idSet ? Array.from(idSet) : null;
	}
	remove(key) {
		this.numberToDocumentId.delete(key);
	}
	removeDocument(id, key) {
		const idSet = this.numberToDocumentId.get(key);
		if (idSet) {
			idSet.delete(id);
			if (idSet.size === 0) this.numberToDocumentId.delete(key);
		}
	}
	contains(key) {
		return this.numberToDocumentId.has(key);
	}
	getSize() {
		let size = 0;
		for (const idSet of this.numberToDocumentId.values()) size += idSet.size;
		return size;
	}
	filter(operation) {
		return Array.from(this.filterSet(operation));
	}
	filterArr(operation) {
		return Array.from(this.filterArrSet(operation));
	}
	filterSet(operation) {
		const operationKeys = Object.keys(operation);
		if (operationKeys.length !== 1) throw new Error("Invalid operation");
		const operationType = operationKeys[0];
		switch (operationType) {
			case "eq": {
				const value = operation[operationType];
				return this.numberToDocumentId.get(value) ?? /* @__PURE__ */ new Set();
			}
			case "in": {
				const values = operation[operationType];
				const resultSet = /* @__PURE__ */ new Set();
				for (const value of values) {
					const idSet = this.numberToDocumentId.get(value);
					if (idSet) for (const id of idSet) resultSet.add(id);
				}
				return resultSet;
			}
			case "nin": {
				const excludeValues = new Set(operation[operationType]);
				const resultSet = /* @__PURE__ */ new Set();
				for (const [key, idSet] of this.numberToDocumentId) if (!excludeValues.has(key)) for (const id of idSet) resultSet.add(id);
				return resultSet;
			}
			default: throw new Error("Invalid operation");
		}
	}
	filterArrSet(operation) {
		const operationKeys = Object.keys(operation);
		if (operationKeys.length !== 1) throw new Error("Invalid operation");
		const operationType = operationKeys[0];
		switch (operationType) {
			case "containsAll": {
				const values = operation[operationType];
				const valuesLength = values.length;
				if (valuesLength === 0) return /* @__PURE__ */ new Set();
				const first = this.numberToDocumentId.get(values[0]);
				if (!first) return /* @__PURE__ */ new Set();
				if (valuesLength === 1) return first;
				const others = [];
				for (let i = 1; i < valuesLength; i++) {
					const idSet = this.numberToDocumentId.get(values[i]);
					if (!idSet) return /* @__PURE__ */ new Set();
					others.push(idSet);
				}
				const intersection = /* @__PURE__ */ new Set();
				const othersLength = others.length;
				for (const id of first) {
					let inAll = true;
					for (let i = 0; i < othersLength; i++) if (!others[i].has(id)) {
						inAll = false;
						break;
					}
					if (inAll) intersection.add(id);
				}
				return intersection;
			}
			case "containsAny": {
				const values = operation[operationType];
				const union = /* @__PURE__ */ new Set();
				for (let i = 0; i < values.length; i++) {
					const idSet = this.numberToDocumentId.get(values[i]);
					if (idSet) for (const id of idSet) union.add(id);
				}
				return union;
			}
			default: throw new Error("Invalid operation");
		}
	}
	static fromJSON(json) {
		if (!json.numberToDocumentId) throw new Error("Invalid Flat Tree JSON");
		const tree = new FlatTree();
		for (const [key, ids] of json.numberToDocumentId) tree.numberToDocumentId.set(key, new Set(ids));
		return tree;
	}
	toJSON() {
		return { numberToDocumentId: Array.from(this.numberToDocumentId.entries()).map(([key, idSet]) => [key, Array.from(idSet)]) };
	}
};
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/levenshtein.js
/**
* Inspired by:
* https://github.com/Yomguithereal/talisman/blob/86ae55cbd040ff021d05e282e0e6c71f2dde21f8/src/metrics/levenshtein.js#L218-L340
*/
function _boundedLevenshtein(term, word, tolerance) {
	if (tolerance < 0) return -1;
	if (term === word) return 0;
	const m = term.length;
	const n = word.length;
	if (m === 0) return n <= tolerance ? n : -1;
	if (n === 0) return m <= tolerance ? m : -1;
	const diff = Math.abs(m - n);
	if (term.startsWith(word)) return diff <= tolerance ? diff : -1;
	if (word.startsWith(term)) return 0;
	if (diff > tolerance) return -1;
	let previousRow = new Array(n + 1);
	let currentRow = new Array(n + 1);
	for (let j = 0; j <= n; j++) previousRow[j] = j;
	for (let i = 1; i <= m; i++) {
		const termChar = term.charCodeAt(i - 1);
		let rowMin = Infinity;
		currentRow[0] = i;
		for (let j = 1; j <= n; j++) {
			let value;
			if (termChar === word.charCodeAt(j - 1)) value = previousRow[j - 1];
			else value = Math.min(previousRow[j] + 1, currentRow[j - 1] + 1, previousRow[j - 1] + 1);
			currentRow[j] = value;
			if (value < rowMin) rowMin = value;
		}
		if (rowMin > tolerance) return -1;
		const swap = previousRow;
		previousRow = currentRow;
		currentRow = swap;
	}
	return previousRow[n] <= tolerance ? previousRow[n] : -1;
}
function syncBoundedLevenshtein(term, w, tolerance) {
	const distance = _boundedLevenshtein(term, w, tolerance);
	return {
		distance,
		isBounded: distance >= 0
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/postings.js
function createPostingsMap() {
	return /* @__PURE__ */ new Map();
}
function clearPostings(postings, word) {
	postings.delete(word);
}
function getDocumentFrequency(postings, word) {
	return postings.get(word)?.length ?? 0;
}
/** Delta-encode sorted doc IDs for compact storage. */
function encodePostings(ids) {
	if (ids.length === 0) return [];
	const sorted = [...ids].sort((a, b) => a - b);
	const out = [sorted[0]];
	for (let i = 1; i < sorted.length; i++) out.push(sorted[i] - sorted[i - 1]);
	return out;
}
function decodePostings$1(encoded) {
	if (encoded.length === 0) return [];
	const out = [encoded[0]];
	for (let i = 1; i < encoded.length; i++) out.push(out[i - 1] + encoded[i]);
	return out;
}
function serializePostingsMap(postings) {
	const out = {};
	for (const [word, ids] of postings) if (ids.length > 0) out[word] = encodePostings(ids);
	return out;
}
function deserializePostingsMap(data) {
	const postings = createPostingsMap();
	if (!data) return postings;
	for (const word of Object.keys(data)) {
		const ids = decodePostings$1(data[word]);
		if (ids.length > 0) postings.set(word, ids);
	}
	return postings;
}
/** Collect doc IDs stored on legacy radix nodes (`d` arrays). */
function collectLegacyNodePostings(nodeJson, postings) {
	if (nodeJson.e && nodeJson.w !== void 0) {
		const ids = nodeJson.d ?? [];
		if (ids.length > 0) postings.set(nodeJson.w, [...ids]);
	}
	const children = nodeJson.c ?? [];
	for (let i = 0; i < children.length; i++) collectLegacyNodePostings(children[i][1], postings);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/radix.js
var EMPTY_POSTINGS = [];
var levenshteinRows$1 = /* @__PURE__ */ new Int32Array(256);
var levenshteinTermCodes = /* @__PURE__ */ new Int32Array(32);
var levenshteinAsciiMasks = /* @__PURE__ */ new Int32Array(128);
var MAX_BIT_PARALLEL_TERM_LENGTH = 30;
var MAX_BIT_PARALLEL_TOLERANCE = 30;
var RadixNode = class RadixNode {
	k;
	s;
	c = /* @__PURE__ */ new Map();
	e;
	w = "";
	d;
	constructor(key, subWord, end) {
		this.k = key;
		this.s = subWord;
		this.e = end;
	}
	updateParent(parent) {
		this.w = parent.w + this.s;
	}
	addDocumentToPostings(postings, docID) {
		let list = this.d;
		if (list) {
			list.push(docID);
			return;
		}
		list = postings.get(this.w);
		if (!list) {
			list = [docID];
			postings.set(this.w, list);
			this.d = list;
			return;
		}
		list.push(docID);
		this.d = list;
	}
	removeDocumentFromPostings(postings, docID) {
		const list = this.d ?? postings.get(this.w);
		if (!list) return false;
		let index = list.indexOf(docID);
		if (index === -1) return false;
		do {
			list.splice(index, 1);
			index = list.indexOf(docID, index);
		} while (index !== -1);
		if (list.length === 0) {
			postings.delete(this.w);
			this.d = void 0;
		} else this.d = list;
		return true;
	}
	getDocumentsFromPostings(postings) {
		if (this.d) return this.d;
		const list = postings.get(this.w);
		if (!list) return EMPTY_POSTINGS;
		this.d = list;
		return list;
	}
	hasDocumentsInPostings(postings) {
		if (this.d) return this.d.length > 0;
		const list = postings.get(this.w);
		return list !== void 0 && list.length > 0;
	}
	findAllWords(output, term, postings, exact, tolerance) {
		const stack = [this];
		while (stack.length > 0) {
			const node = stack.pop();
			if (node.e) {
				const { w } = node;
				if (exact && w !== term) continue;
				if (tolerance) {
					if (Math.abs(term.length - w.length) > tolerance || !syncBoundedLevenshtein(term, w, tolerance).isBounded) continue;
				}
				output[w] = node.getDocumentsFromPostings(postings).slice();
			}
			const children = node.c;
			if (children.size > 0) for (const child of children.values()) stack.push(child);
		}
		return output;
	}
	insertWithPostings(word, docId, postings) {
		let node = this;
		let i = 0;
		const wordLength = word.length;
		while (i < wordLength) {
			const currentCharacter = word[i];
			const childNode = node.c.get(currentCharacter);
			if (childNode) {
				const edgeLabel = childNode.s;
				const edgeLabelLength = edgeLabel.length;
				let j = 0;
				while (j < edgeLabelLength && i + j < wordLength && edgeLabel.charCodeAt(j) === word.charCodeAt(i + j)) j++;
				if (j === edgeLabelLength) {
					node = childNode;
					i += j;
					if (i === wordLength) {
						if (!childNode.e) childNode.e = true;
						childNode.addDocumentToPostings(postings, docId);
						return;
					}
					continue;
				}
				const commonPrefix = edgeLabel.slice(0, j);
				const newEdgeLabel = edgeLabel.slice(j);
				const newWordLabel = word.slice(i + j);
				const inbetweenNode = new RadixNode(commonPrefix[0], commonPrefix, false);
				inbetweenNode.w = node.w + commonPrefix;
				node.c.set(commonPrefix[0], inbetweenNode);
				childNode.s = newEdgeLabel;
				childNode.k = newEdgeLabel[0];
				inbetweenNode.c.set(newEdgeLabel[0], childNode);
				childNode.w = inbetweenNode.w + newEdgeLabel;
				if (newWordLabel) {
					const newNode = new RadixNode(newWordLabel[0], newWordLabel, true);
					newNode.w = inbetweenNode.w + newWordLabel;
					inbetweenNode.c.set(newWordLabel[0], newNode);
					newNode.addDocumentToPostings(postings, docId);
				} else {
					inbetweenNode.e = true;
					inbetweenNode.addDocumentToPostings(postings, docId);
				}
				return;
			} else {
				const suffix = word.slice(i);
				const newNode = new RadixNode(currentCharacter, suffix, true);
				newNode.w = node.w + suffix;
				node.c.set(currentCharacter, newNode);
				newNode.addDocumentToPostings(postings, docId);
				return;
			}
		}
		if (!node.e) node.e = true;
		node.addDocumentToPostings(postings, docId);
	}
	_findLevenshtein(term, tolerance, output, postings) {
		const termLength = term.length;
		if (!termLength) {
			this.findAllWords(output, term, postings, false, 0);
			return;
		}
		if (termLength <= MAX_BIT_PARALLEL_TERM_LENGTH && tolerance > 0 && tolerance <= MAX_BIT_PARALLEL_TOLERANCE && (tolerance | 0) === tolerance) {
			this._findLevenshteinBitParallel(term, tolerance, output, postings);
			return;
		}
		const width = termLength + 1;
		if (levenshteinTermCodes.length < termLength) levenshteinTermCodes = new Int32Array(termLength * 2);
		const termCodes = levenshteinTermCodes;
		for (let i = 0; i < termLength; i++) termCodes[i] = term.charCodeAt(i);
		let rows = levenshteinRows$1;
		if (rows.length < width * 4) rows = levenshteinRows$1 = new Int32Array(width * 8);
		const scratchA = 0;
		const scratchB = width;
		const parentOffset = width * 2;
		for (let i = 0; i <= termLength; i++) rows[parentOffset + width + i] = i;
		const stack = [this];
		while (stack.length > 0) {
			const node = stack.pop();
			const nodeOffset = (3 + stack.length) * width;
			for (let i = 0; i <= termLength; i++) rows[parentOffset + i] = rows[nodeOffset + i];
			if (node.e && rows[parentOffset + termLength] <= tolerance) output[node.w] = node.getDocumentsFromPostings(postings).slice();
			for (const child of node.c.values()) {
				const label = child.s;
				const labelLength = label.length;
				let previous = parentOffset;
				let current = scratchA;
				let pruned = false;
				let prefixMatched = false;
				for (let charIndex = 0; charIndex < labelLength; charIndex++) {
					const charCode = label.charCodeAt(charIndex);
					let diagonal = rows[previous];
					let left = diagonal + 1;
					rows[current] = left;
					let rowMin = left;
					for (let i = 1; i <= termLength; i++) {
						const up = rows[previous + i];
						let value;
						if (termCodes[i - 1] === charCode) value = diagonal;
						else {
							value = up < diagonal ? up : diagonal;
							if (left < value) value = left;
							value++;
						}
						rows[current + i] = value;
						left = value;
						diagonal = up;
						if (value < rowMin) rowMin = value;
					}
					previous = current;
					current = current === scratchA ? scratchB : scratchA;
					if (!left) {
						prefixMatched = true;
						break;
					}
					if (rowMin > tolerance) {
						pruned = true;
						break;
					}
				}
				if (prefixMatched) child.findAllWords(output, term, postings, false, 0);
				else if (!pruned) {
					const childOffset = (3 + stack.length) * width;
					if (childOffset + width > rows.length) {
						const grown = new Int32Array(rows.length * 2);
						grown.set(rows);
						rows = levenshteinRows$1 = grown;
					}
					for (let i = 0; i <= termLength; i++) rows[childOffset + i] = rows[previous + i];
					stack.push(child);
				}
			}
		}
	}
	_findLevenshteinBitParallel(term, tolerance, output, postings) {
		const termLength = term.length;
		const asciiMasks = levenshteinAsciiMasks;
		const otherCodes = [];
		const otherMasks = [];
		for (let i = 0; i < termLength; i++) {
			const code = term.charCodeAt(i);
			const bit = 1 << i + 1;
			if (code < 128) asciiMasks[code] |= bit;
			else {
				const index = otherCodes.indexOf(code);
				if (index === -1) {
					otherCodes.push(code);
					otherMasks.push(bit);
				} else otherMasks[index] |= bit;
			}
		}
		const width = tolerance + 1;
		const allBits = (1 << termLength + 1) - 1;
		const endBit = 1 << termLength;
		let states = levenshteinRows$1;
		if (states.length < width * 4) states = levenshteinRows$1 = new Int32Array(width * 8);
		const scratchA = 0;
		const scratchB = width;
		const parentOffset = width * 2;
		for (let k = 0; k <= tolerance; k++) states[parentOffset + width + k] = k < termLength ? (1 << k + 1) - 1 : allBits;
		const stack = [this];
		while (stack.length > 0) {
			const node = stack.pop();
			const nodeOffset = (3 + stack.length) * width;
			for (let k = 0; k <= tolerance; k++) states[parentOffset + k] = states[nodeOffset + k];
			if (node.e && states[parentOffset + tolerance] & endBit) output[node.w] = node.getDocumentsFromPostings(postings).slice();
			const children = node.c;
			for (const key of children.keys()) {
				let child;
				let label = key;
				let labelLength = 1;
				let previous = parentOffset;
				let current = scratchA;
				let pruned = false;
				let prefixMatched = false;
				for (let charIndex = 0; charIndex < labelLength; charIndex++) {
					const charCode = label.charCodeAt(charIndex);
					let charMask = 0;
					if (charCode < 128) charMask = asciiMasks[charCode];
					else {
						const index = otherCodes.indexOf(charCode);
						if (index !== -1) charMask = otherMasks[index];
					}
					let above = states[previous];
					let next = above << 1 & charMask;
					states[current] = next;
					for (let k = 1; k <= tolerance; k++) {
						const old = states[previous + k];
						next = (old << 1 & charMask | above | above << 1 | next << 1) & allBits;
						states[current + k] = next;
						above = old;
					}
					previous = current;
					current = current === scratchA ? scratchB : scratchA;
					if (states[previous] & endBit) {
						prefixMatched = true;
						break;
					}
					if (!next) {
						pruned = true;
						break;
					}
					if (child === void 0) {
						child = children.get(key);
						label = child.s;
						labelLength = label.length;
					}
				}
				if (child === void 0) {
					if (pruned) continue;
					child = children.get(key);
				}
				if (prefixMatched) child.findAllWords(output, term, postings, false, 0);
				else if (!pruned) {
					const childOffset = (3 + stack.length) * width;
					if (childOffset + width > states.length) {
						const grown = new Int32Array(states.length * 2);
						grown.set(states);
						states = levenshteinRows$1 = grown;
					}
					for (let k = 0; k <= tolerance; k++) states[childOffset + k] = states[previous + k];
					stack.push(child);
				}
			}
		}
		for (let i = 0; i < termLength; i++) {
			const code = term.charCodeAt(i);
			if (code < 128) asciiMasks[code] = 0;
		}
	}
	findWithPostings(params, postings) {
		const { term, exact, tolerance } = params;
		if (tolerance && !exact) {
			const output = {};
			this._findLevenshtein(term, tolerance, output, postings);
			return output;
		}
		let node = this;
		let i = 0;
		const termLength = term.length;
		while (i < termLength) {
			const character = term[i];
			const childNode = node.c.get(character);
			if (childNode) {
				const edgeLabel = childNode.s;
				const edgeLabelLength = edgeLabel.length;
				let j = 0;
				while (j < edgeLabelLength && i + j < termLength && edgeLabel.charCodeAt(j) === term.charCodeAt(i + j)) j++;
				if (j === edgeLabelLength) {
					node = childNode;
					i += j;
				} else if (i + j === termLength) {
					if (j === termLength - i) {
						if (exact) return {};
						const output = {};
						childNode.findAllWords(output, term, postings, exact, tolerance);
						return output;
					}
					return {};
				} else return {};
			} else return {};
		}
		const output = {};
		node.findAllWords(output, term, postings, exact, tolerance);
		return output;
	}
	contains(term) {
		let node = this;
		let i = 0;
		const termLength = term.length;
		while (i < termLength) {
			const character = term[i];
			const childNode = node.c.get(character);
			if (childNode) {
				const edgeLabel = childNode.s;
				const edgeLabelLength = edgeLabel.length;
				let j = 0;
				while (j < edgeLabelLength && i + j < termLength && edgeLabel.charCodeAt(j) === term.charCodeAt(i + j)) j++;
				if (j < edgeLabelLength) return false;
				i += edgeLabelLength;
				node = childNode;
			} else return false;
		}
		return true;
	}
	removeWordWithPostings(term, postings) {
		if (!term) return false;
		let node = this;
		const termLength = term.length;
		const stack = [];
		for (let i = 0; i < termLength; i++) {
			const character = term[i];
			if (node.c.has(character)) {
				const childNode = node.c.get(character);
				stack.push({
					parent: node,
					character
				});
				i += childNode.s.length - 1;
				node = childNode;
			} else return false;
		}
		clearPostings(postings, node.w);
		node.d = void 0;
		node.e = false;
		while (stack.length > 0 && node.c.size === 0 && !node.e && !node.hasDocumentsInPostings(postings)) {
			const { parent, character } = stack.pop();
			parent.c.delete(character);
			node = parent;
		}
		return true;
	}
	removeDocumentByWordWithPostings(term, docID, postings, exact = true) {
		if (!term) return true;
		let node = this;
		const termLength = term.length;
		for (let i = 0; i < termLength; i++) {
			const character = term[i];
			if (node.c.has(character)) {
				const childNode = node.c.get(character);
				i += childNode.s.length - 1;
				node = childNode;
				if (exact && node.w !== term) {} else node.removeDocumentFromPostings(postings, docID);
			} else return false;
		}
		return true;
	}
	toNodeJSON() {
		return {
			w: this.w,
			s: this.s,
			e: this.e,
			k: this.k,
			c: Array.from(this.c.entries()).map(([key, node]) => [key, node.toNodeJSON()])
		};
	}
	static fromNodeJSON(json) {
		const node = new RadixNode(json.k, json.s, json.e);
		node.w = json.w;
		node.c = new Map(json.c?.map(([key, nodeJson]) => [key, RadixNode.fromNodeJSON(nodeJson)]) || []);
		return node;
	}
};
var RadixTree = class RadixTree extends RadixNode {
	postings = createPostingsMap();
	constructor() {
		super("", "", false);
	}
	insert(word, docId) {
		const list = this.postings.get(word);
		if (list !== void 0) {
			list.push(docId);
			return;
		}
		this.insertWithPostings(word, docId, this.postings);
	}
	find(params) {
		if (params.exact) {
			const list = this.postings.get(params.term);
			if (list !== void 0) {
				const output = {};
				output[params.term] = list.slice();
				return output;
			}
		}
		return this.findWithPostings(params, this.postings);
	}
	removeWord(term) {
		return this.removeWordWithPostings(term, this.postings);
	}
	removeDocumentByWord(term, docID, exact = true) {
		return this.removeDocumentByWordWithPostings(term, docID, this.postings, exact);
	}
	getDocumentFrequency(term) {
		return getDocumentFrequency(this.postings, term);
	}
	toJSON() {
		return {
			...this.toNodeJSON(),
			postings: serializePostingsMap(this.postings)
		};
	}
	static fromJSON(json) {
		const tree = new RadixTree();
		tree.w = json.w;
		tree.s = json.s;
		tree.e = json.e;
		tree.k = json.k;
		tree.c = new Map(json.c?.map(([key, nodeJson]) => [key, RadixNode.fromNodeJSON(nodeJson)]) || []);
		if (json.postings) tree.postings = deserializePostingsMap(json.postings);
		else collectLegacyNodePostings(json, tree.postings);
		hydrateNodePostings(tree, tree.postings);
		return tree;
	}
};
function hydrateNodePostings(node, postings) {
	if (node.e) {
		const list = postings.get(node.w);
		if (list) node.d = list;
	}
	for (const child of node.c.values()) hydrateNodePostings(child, postings);
}
function hasBit(bits, id) {
	if (!bits) return false;
	const word = id >>> 5;
	return word < bits.length && (bits[word] & 1 << (id & 31)) !== 0;
}
function setBit(bits, id) {
	bits[id >>> 5] |= 1 << (id & 31);
}
/** Whether the segment holds a live (not tombstoned) copy of document `id`. */
function isLiveDocument(segment, id) {
	return hasBit(segment.docs, id) && !hasBit(segment.tombstones, id);
}
/** Marks the copy of document `id` in the segment as removed. Returns false if the segment had no live copy. */
function tombstoneDocument(segment, id) {
	if (!isLiveDocument(segment, id)) return false;
	segment.tombstones ??= new Uint32Array(segment.docs.length);
	setBit(segment.tombstones, id);
	segment.deleted++;
	return true;
}
/** Calls `fn` with the id of every live document of the segment, in ascending order. */
function forEachLiveDocument(segment, fn) {
	const { docs, tombstones } = segment;
	for (let word = 0; word < docs.length; word++) {
		let bits = docs[word];
		if (tombstones) bits &= ~tombstones[word];
		while (bits !== 0) {
			const bit = 31 - Math.clz32(bits & -bits);
			fn(word * 32 + bit);
			bits &= bits - 1;
		}
	}
}
var Bytes = class {
	buf;
	pos = 0;
	constructor(capacity = 1024) {
		this.buf = new Uint8Array(capacity);
	}
	ensure(n) {
		const needed = this.pos + n;
		if (needed <= this.buf.length) return;
		let capacity = this.buf.length * 2;
		while (capacity < needed) capacity *= 2;
		const next = new Uint8Array(capacity);
		next.set(this.buf.subarray(0, this.pos));
		this.buf = next;
	}
	uvar(value) {
		this.ensure(8);
		const buf = this.buf;
		let pos = this.pos;
		if (value < 2147483648) while (value > 127) {
			buf[pos++] = value & 127 | 128;
			value >>>= 7;
		}
		else while (value > 127) {
			buf[pos++] = value % 128 | 128;
			value = Math.floor(value / 128);
		}
		buf[pos++] = value;
		this.pos = pos;
	}
	f64(value) {
		this.ensure(8);
		f64Scratch[0] = value;
		this.buf.set(f64Bytes, this.pos);
		this.pos += 8;
	}
	raw(bytes) {
		this.ensure(bytes.length);
		this.buf.set(bytes, this.pos);
		this.pos += bytes.length;
	}
};
var f64Scratch = /* @__PURE__ */ new Float64Array(1);
var f64Bytes = new Uint8Array(f64Scratch.buffer);
function zigzag(value) {
	return value >= 0 ? value * 2 : -value * 2 - 1;
}
function unzigzag(value) {
	return value % 2 === 0 ? value / 2 : -(value + 1) / 2;
}
function isIntegerTf(tf) {
	return tf >= 0 && tf < 4294967296 && Math.floor(tf) === tf;
}
/** Builds a segment from terms added in sorted order. */
var FrozenSegmentBuilder = class {
	fieldLengths;
	terms = [];
	df = [];
	offsets = [];
	out = new Bytes(65536);
	block = new Bytes(4096);
	docIds = [];
	maxId = 0;
	constructor(fieldLengths) {
		this.fieldLengths = fieldLengths;
	}
	/** Adds `term` with the `count` postings `ids[0..count)` and their term frequencies. */
	addTerm(term, ids, tfs, count) {
		if (count === 0) return;
		let flags = 0;
		let previous = -1;
		for (let i = 0; i < count; i++) {
			const id = ids[i];
			if (id <= previous) flags |= 1;
			previous = id;
			if (id > this.maxId) this.maxId = id;
			if (!isIntegerTf(tfs[i])) flags |= 2;
			const length = this.fieldLengths[id];
			if (typeof length !== "number" || !(length >= 0) || length === Infinity) flags |= 4;
		}
		const out = this.out;
		this.terms.push(term);
		this.df.push(count);
		this.offsets.push(out.pos);
		out.ensure(1);
		out.buf[out.pos++] = flags;
		const unsorted = (flags & 1) !== 0;
		const floatTfs = (flags & 2) !== 0;
		const noBounds = (flags & 4) !== 0;
		const block = this.block;
		block.pos = 0;
		const blocks = Math.ceil(count / 128);
		const blockEnds = new Array(blocks);
		let previousId = 0;
		let previousLast = 0;
		for (let b = 0; b < blocks; b++) {
			const start = b * 128;
			const end = Math.min(count, start + 128);
			let maxTf = 0;
			let minLength = 4294967295;
			for (let i = start; i < end; i++) {
				const id = ids[i];
				block.uvar(unsorted ? zigzag(id - previousId) : id - previousId);
				previousId = id;
				if (!floatTfs && tfs[i] > maxTf) maxTf = tfs[i];
				if (!noBounds) {
					const length = this.fieldLengths[id];
					if (length < minLength) minLength = Math.floor(length);
				}
			}
			for (let i = start; i < end; i++) if (floatTfs) block.f64(tfs[i]);
			else block.uvar(tfs[i]);
			blockEnds[b] = block.pos;
			const last = ids[end - 1];
			out.uvar(unsorted ? 0 : last - previousLast);
			previousLast = last;
			out.uvar(block.pos - (b === 0 ? 0 : blockEnds[b - 1]));
			out.uvar(maxTf);
			out.uvar(noBounds ? 0 : Math.min(minLength, 4294967295));
		}
		out.raw(block.buf.subarray(0, block.pos));
	}
	/** Adds a document of the segment (one that has the property, whether or not it has any term). */
	addDocument(id) {
		this.docIds.push(id);
		if (id > this.maxId) this.maxId = id;
	}
	finish() {
		const docs = new Uint32Array((this.maxId >>> 5) + 1);
		let docCount = 0;
		for (const id of this.docIds) if (!hasBit(docs, id)) {
			setBit(docs, id);
			docCount++;
		}
		const offsets = new Uint32Array(this.terms.length + 1);
		for (let i = 0; i < this.offsets.length; i++) offsets[i] = this.offsets[i];
		offsets[this.terms.length] = this.out.pos;
		const segment = {
			terms: this.terms,
			df: Uint32Array.from(this.df),
			offsets,
			data: this.out.buf.slice(0, this.out.pos),
			docs,
			docCount,
			tombstones: void 0,
			deleted: 0
		};
		this.df = [];
		this.offsets = [];
		return segment;
	}
};
/** Number of blocks of a term with `df` postings. */
function blockCount(df) {
	return Math.ceil(df / 128);
}
/**
* Decodes the postings of term `ordinal` into `ids` / `tfs` from position `at`, skipping the tombstoned documents
* unless `includeDead`. Returns the number of postings written.
*/
function decodePostings(segment, ordinal, ids, tfs, at = 0, includeDead = false) {
	const data = segment.data;
	const df = segment.df[ordinal];
	let pos = segment.offsets[ordinal];
	const flags = data[pos++];
	const unsorted = (flags & 1) !== 0;
	const floatTfs = (flags & 2) !== 0;
	const tombstones = includeDead ? void 0 : segment.tombstones;
	const blocks = blockCount(df);
	for (let i = 0; i < blocks * 4; i++) while (data[pos++] & 128);
	let written = at;
	let previousId = 0;
	for (let b = 0; b < blocks; b++) {
		const start = b * 128;
		const n = Math.min(df, start + 128) - start;
		const first = written;
		let keepAll = true;
		for (let i = 0; i < n; i++) {
			let value = data[pos++];
			if (value & 128) {
				value &= 127;
				let shift = 7;
				let byte;
				do {
					byte = data[pos++];
					value += (byte & 127) * 2 ** shift;
					shift += 7;
				} while (byte & 128);
			}
			const id = unsorted ? previousId + unzigzag(value) : previousId + value;
			previousId = id;
			ids[written + i] = id;
			if (tombstones && hasBit(tombstones, id)) keepAll = false;
		}
		if (tfs) for (let i = 0; i < n; i++) if (floatTfs) {
			for (let j = 0; j < 8; j++) f64Bytes[j] = data[pos++];
			tfs[written + i] = f64Scratch[0];
		} else {
			let value = data[pos++];
			if (value & 128) {
				value &= 127;
				let shift = 7;
				let byte;
				do {
					byte = data[pos++];
					value += (byte & 127) * 2 ** shift;
					shift += 7;
				} while (byte & 128);
			}
			tfs[written + i] = value;
		}
		else if (floatTfs) pos += 8 * n;
		else for (let i = 0; i < n; i++) while (data[pos++] & 128);
		if (keepAll) written += n;
		else {
			let kept = first;
			for (let i = first; i < first + n; i++) {
				const id = ids[i];
				if (!hasBit(tombstones, id)) {
					ids[kept] = id;
					if (tfs) tfs[kept] = tfs[i];
					kept++;
				}
			}
			written = kept;
		}
	}
	return written - at;
}
/** The number of live postings of term `ordinal`. */
function liveDocumentFrequency(segment, ordinal) {
	const df = segment.df[ordinal];
	if (!segment.deleted) return df;
	if (segment.deadCountsDeleted !== segment.deleted || !segment.deadCounts) {
		segment.deadCounts = /* @__PURE__ */ new Map();
		segment.deadCountsDeleted = segment.deleted;
	}
	let dead = segment.deadCounts.get(ordinal);
	if (dead === void 0) {
		const ids = decodeScratch(df);
		decodePostings(segment, ordinal, ids, void 0, 0, true);
		dead = 0;
		for (let i = 0; i < df; i++) if (hasBit(segment.tombstones, ids[i])) dead++;
		segment.deadCounts.set(ordinal, dead);
	}
	return df - dead;
}
var scratchIds = /* @__PURE__ */ new Uint32Array(1024);
function decodeScratch(size) {
	if (scratchIds.length < size) scratchIds = new Uint32Array(Math.max(size, scratchIds.length * 2));
	return scratchIds;
}
/** Index of the first term >= `term`. */
function lowerBound(terms, term, from = 0) {
	let low = from;
	let high = terms.length;
	while (low < high) {
		const mid = low + high >>> 1;
		if (terms[mid] < term) low = mid + 1;
		else high = mid;
	}
	return low;
}
/** Index of the first term from `from` on that is greater than every term starting with `prefix`. */
function prefixEnd(terms, prefix, from) {
	let low = from;
	let high = terms.length;
	while (low < high) {
		const mid = low + high >>> 1;
		const t = terms[mid];
		if (t < prefix || t.startsWith(prefix)) low = mid + 1;
		else high = mid;
	}
	return low;
}
/** Ordinal of `term`, or -1. */
function termOrdinal(segment, term) {
	const i = lowerBound(segment.terms, term);
	return i < segment.terms.length && segment.terms[i] === term ? i : -1;
}
var levenshteinRows = /* @__PURE__ */ new Int32Array(1024);
/**
* Ordinals of the terms that the radix tree's `find({ term, exact, tolerance })` returns for the same set of words:
* `term` itself when `exact`; the words within `tolerance` edits of `term`, plus every word that starts with `term`,
* when `tolerance` is set; every word that starts with `term` otherwise.
*/
function findOrdinals(segment, term, exact, tolerance) {
	const terms = segment.terms;
	const out = [];
	if (tolerance && !exact) {
		findWithinTolerance(terms, term, tolerance, out);
		return out;
	}
	if (exact) {
		const ordinal = termOrdinal(segment, term);
		if (ordinal !== -1) out.push(ordinal);
		return out;
	}
	const start = lowerBound(terms, term);
	const end = prefixEnd(terms, term, start);
	for (let i = start; i < end; i++) out.push(i);
	return out;
}
function findWithinTolerance(terms, term, tolerance, out) {
	const termLength = term.length;
	const n = terms.length;
	if (!termLength) {
		for (let i = 0; i < n; i++) out.push(i);
		return;
	}
	const width = termLength + 1;
	let rows = levenshteinRows;
	if (width > rows.length) rows = levenshteinRows = new Int32Array(Math.max(rows.length * 2, width * 8));
	for (let i = 0; i <= termLength; i++) rows[i] = i;
	let previous = "";
	let valid = 0;
	let i = 0;
	while (i < n) {
		const word = terms[i];
		const wordLength = word.length;
		let common = 0;
		const limit = Math.min(valid, wordLength, previous.length);
		while (common < limit && word.charCodeAt(common) === previous.charCodeAt(common)) common++;
		if ((wordLength + 1) * width > rows.length) {
			const grown = new Int32Array(Math.max(rows.length * 2, (wordLength + 1) * width));
			grown.set(rows);
			rows = levenshteinRows = grown;
		}
		let skipTo = -1;
		let depth = common;
		for (; depth < wordLength; depth++) {
			const code = word.charCodeAt(depth);
			const above = depth * width;
			const current = above + width;
			let diagonal = rows[above];
			let left = diagonal + 1;
			rows[current] = left;
			let rowMin = left;
			for (let j = 1; j <= termLength; j++) {
				const up = rows[above + j];
				let value;
				if (term.charCodeAt(j - 1) === code) value = diagonal;
				else {
					value = up < diagonal ? up : diagonal;
					if (left < value) value = left;
					value++;
				}
				rows[current + j] = value;
				left = value;
				diagonal = up;
				if (value < rowMin) rowMin = value;
			}
			if (!left) {
				const end = prefixEnd(terms, word.slice(0, depth + 1), i);
				for (let k = i; k < end; k++) out.push(k);
				skipTo = end;
				break;
			}
			if (rowMin > tolerance) {
				skipTo = prefixEnd(terms, word.slice(0, depth + 1), i);
				break;
			}
		}
		previous = word;
		if (skipTo !== -1) {
			valid = depth;
			i = skipTo;
			continue;
		}
		valid = wordLength;
		if (rows[wordLength * width + termLength] <= tolerance) out.push(i);
		i++;
	}
}
/**
* Builds one segment with the live postings of `segments` (in order) followed by those of `mutable`. Documents
* keep the posting order they had: a document that is both tombstoned in a segment and present later (it was
* updated) moves to its later position, as it would in the mutable index.
*/
function mergeSegments(segments, mutable, fieldLengths) {
	const builder = new FrozenSegmentBuilder(fieldLengths);
	const mutableTerms = mutable ? Array.from(mutable.postings.keys()).sort() : [];
	const cursors = new Int32Array(segments.length);
	let ids = /* @__PURE__ */ new Uint32Array(1024);
	let tfs = /* @__PURE__ */ new Float64Array(1024);
	let m = 0;
	for (;;) {
		let term;
		for (let s = 0; s < segments.length; s++) {
			const t = segments[s].terms[cursors[s]];
			if (t !== void 0 && (term === void 0 || t < term)) term = t;
		}
		if (m < mutableTerms.length && (term === void 0 || mutableTerms[m] < term)) term = mutableTerms[m];
		if (term === void 0) break;
		let size = 0;
		for (let s = 0; s < segments.length; s++) {
			const segment = segments[s];
			if (segment.terms[cursors[s]] === term) size += segment.df[cursors[s]];
		}
		const mutableIds = m < mutableTerms.length && mutableTerms[m] === term ? mutable.postings.get(term) : void 0;
		size += mutableIds ? mutableIds.length : 0;
		if (ids.length < size) {
			ids = new Uint32Array(size * 2);
			tfs = new Float64Array(size * 2);
		}
		let count = 0;
		for (let s = 0; s < segments.length; s++) {
			const segment = segments[s];
			if (segment.terms[cursors[s]] === term) {
				count += decodePostings(segment, cursors[s], ids, tfs, count);
				cursors[s]++;
			}
		}
		if (mutableIds) {
			for (let i = 0; i < mutableIds.length; i++) {
				ids[count] = mutableIds[i];
				tfs[count] = mutable.tf(mutableIds[i], term);
				count++;
			}
			m++;
		}
		builder.addTerm(term, ids, tfs, count);
	}
	for (const segment of segments) forEachLiveDocument(segment, (id) => builder.addDocument(id));
	if (mutable) for (const id of mutable.documents) builder.addDocument(id);
	return builder.finish();
}
var BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var base64Codes;
function bytesToBase64$1(bytes) {
	const parts = [];
	const CHUNK = 12288;
	for (let start = 0; start < bytes.length; start += CHUNK) {
		const end = Math.min(bytes.length, start + CHUNK);
		let s = "";
		let i = start;
		for (; i + 2 < end; i += 3) {
			const n = bytes[i] << 16 | bytes[i + 1] << 8 | bytes[i + 2];
			s += BASE64[n >>> 18] + BASE64[n >>> 12 & 63] + BASE64[n >>> 6 & 63] + BASE64[n & 63];
		}
		if (i < end) {
			const n = bytes[i] << 16 | (i + 1 < end ? bytes[i + 1] << 8 : 0);
			s += BASE64[n >>> 18] + BASE64[n >>> 12 & 63] + (i + 1 < end ? BASE64[n >>> 6 & 63] : "=") + "=";
		}
		parts.push(s);
	}
	return parts.join("");
}
function base64ToBytes$1(text) {
	if (!base64Codes) {
		base64Codes = (/* @__PURE__ */ new Int16Array(128)).fill(-1);
		for (let i = 0; i < 64; i++) base64Codes[BASE64.charCodeAt(i)] = i;
	}
	const codes = base64Codes;
	let length = text.length;
	while (length > 0 && text.charCodeAt(length - 1) === 61) length--;
	const out = new Uint8Array(Math.floor(length * 3 / 4));
	let pos = 0;
	let buffer = 0;
	let bits = 0;
	for (let i = 0; i < length; i++) {
		const code = text.charCodeAt(i);
		const value = code < 128 ? codes[code] : -1;
		if (value < 0) throw new Error("Invalid base64 in a frozen segment");
		buffer = buffer << 6 | value;
		bits += 6;
		if (bits >= 8) {
			bits -= 8;
			out[pos++] = buffer >>> bits & 255;
		}
	}
	return out;
}
function uint32ToBase64(array) {
	const bytes = new Uint8Array(array.length * 4);
	for (let i = 0; i < array.length; i++) {
		const v = array[i];
		bytes[i * 4] = v & 255;
		bytes[i * 4 + 1] = v >>> 8 & 255;
		bytes[i * 4 + 2] = v >>> 16 & 255;
		bytes[i * 4 + 3] = v >>> 24;
	}
	return bytesToBase64$1(bytes);
}
function base64ToUint32(text) {
	const bytes = base64ToBytes$1(text);
	const array = new Uint32Array(bytes.length >>> 2);
	for (let i = 0; i < array.length; i++) array[i] = (bytes[i * 4] | bytes[i * 4 + 1] << 8 | bytes[i * 4 + 2] << 16 | bytes[i * 4 + 3] << 24) >>> 0;
	return array;
}
function serializeFrozenSegment(segment) {
	return {
		terms: segment.terms,
		df: uint32ToBase64(segment.df),
		offsets: uint32ToBase64(segment.offsets),
		data: bytesToBase64$1(segment.data),
		docs: uint32ToBase64(segment.docs),
		docCount: segment.docCount,
		tombstones: segment.tombstones ? uint32ToBase64(segment.tombstones) : null,
		deleted: segment.deleted
	};
}
function deserializeFrozenSegment(raw) {
	return validateFrozenSegment({
		terms: raw.terms,
		df: base64ToUint32(raw.df),
		offsets: base64ToUint32(raw.offsets),
		data: base64ToBytes$1(raw.data),
		docs: base64ToUint32(raw.docs),
		docCount: raw.docCount,
		tombstones: raw.tombstones ? base64ToUint32(raw.tombstones) : void 0,
		deleted: raw.deleted
	});
}
/** Checks the consistency of the arrays of a segment read from a snapshot. */
function validateFrozenSegment(segment) {
	const { terms, df, offsets, data, docs, tombstones } = segment;
	if (!(Array.isArray(terms) && df.length === terms.length && offsets.length === terms.length + 1 && offsets[terms.length] === data.length && (!tombstones || tombstones.length === docs.length) && Number.isSafeInteger(segment.docCount) && Number.isSafeInteger(segment.deleted))) throw new Error("Invalid frozen segment");
	for (let i = 0; i < terms.length; i++) if (typeof terms[i] !== "string" || offsets[i] > offsets[i + 1] || i > 0 && !(terms[i - 1] < terms[i])) throw new Error("Invalid frozen segment");
	return segment;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/vector-math.js
function normalizeVector(vector, vectorLength) {
	let magnitudeSq = 0;
	for (let i = 0; i < vectorLength; i++) magnitudeSq += vector[i] * vector[i];
	const magnitude = Math.sqrt(magnitudeSq);
	if (magnitude === 0) return 0;
	const invMagnitude = 1 / magnitude;
	for (let i = 0; i < vectorLength; i++) vector[i] *= invMagnitude;
	return magnitude;
}
function dotProduct(targetVector, vector, length) {
	let sum = 0;
	let i = 0;
	const limit = length - 3;
	for (; i < limit; i += 4) sum += targetVector[i] * vector[i] + targetVector[i + 1] * vector[i + 1] + targetVector[i + 2] * vector[i + 2] + targetVector[i + 3] * vector[i + 3];
	for (; i < length; i++) sum += targetVector[i] * vector[i];
	return sum > 1 ? 1 : sum < -1 ? -1 : sum;
}
function nearestCentroidIndex(vector, centroids, length) {
	let bestIndex = 0;
	let bestScore = -Infinity;
	for (let i = 0; i < centroids.length; i++) {
		const score = dotProduct(vector, centroids[i], length);
		if (score > bestScore) {
			bestScore = score;
			bestIndex = i;
		}
	}
	return bestIndex;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/vector-kmeans.js
function initializeCentroids(vectors, nlist, dim) {
	const centroids = Array.from({ length: nlist }, () => new Float32Array(dim));
	const count = vectors.length;
	if (count === 0) return centroids;
	centroids[0] = new Float32Array(vectors[Math.floor(Math.random() * count)]);
	normalizeVector(centroids[0], dim);
	const distances = new Float32Array(count).fill(Infinity);
	for (let c = 1; c < nlist; c++) {
		let distanceSum = 0;
		const newest = centroids[c - 1];
		for (let i = 0; i < count; i++) {
			const distance = 1 - dotProduct(vectors[i], newest, dim);
			if (distance < distances[i]) distances[i] = distance;
			distanceSum += distances[i];
		}
		let threshold = Math.random() * distanceSum;
		let chosen = count - 1;
		for (let i = 0; i < count; i++) {
			threshold -= distances[i];
			if (threshold <= 0) {
				chosen = i;
				break;
			}
		}
		centroids[c] = new Float32Array(vectors[chosen]);
		normalizeVector(centroids[c], dim);
	}
	return centroids;
}
function trainCentroids(vectors, nlist, dim) {
	const count = vectors.length;
	const centroids = initializeCentroids(vectors, nlist, dim);
	const assignments = new Uint32Array(count);
	for (let iter = 0; iter < 20; iter++) {
		let changed = false;
		for (let i = 0; i < count; i++) {
			const cluster = nearestCentroidIndex(vectors[i], centroids, dim);
			if (assignments[i] !== cluster) {
				assignments[i] = cluster;
				changed = true;
			}
		}
		if (!changed) break;
		const counts = new Array(nlist).fill(0);
		const sums = Array.from({ length: nlist }, () => new Float32Array(dim));
		for (let i = 0; i < count; i++) {
			const cluster = assignments[i];
			counts[cluster]++;
			const vector = vectors[i];
			const sum = sums[cluster];
			for (let d = 0; d < dim; d++) sum[d] += vector[d];
		}
		for (let c = 0; c < nlist; c++) {
			if (counts[c] === 0) continue;
			const inv = 1 / counts[c];
			const centroid = centroids[c];
			const sum = sums[c];
			for (let d = 0; d < dim; d++) centroid[d] = sum[d] * inv;
			normalizeVector(centroid, dim);
		}
	}
	return centroids;
}
function getProbeCentroids(queryVector, centroids, nprobe, dim) {
	const scores = centroids.map((centroid, index) => [index, dotProduct(queryVector, centroid, dim)]);
	scores.sort((a, b) => b[1] - a[1]);
	return scores.slice(0, Math.min(nprobe, scores.length)).map(([index]) => index);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/vector-quantization.js
function align4(bytes) {
	return bytes + 3 & -4;
}
function createCodeBuffer(byteLength) {
	const buffer = new ArrayBuffer(align4(byteLength));
	return {
		u8: new Uint8Array(buffer),
		i8: new Int8Array(buffer),
		u32: new Uint32Array(buffer),
		f32: new Float32Array(buffer)
	};
}
function codeStride(quantizer) {
	return align4(quantizer.codeSize);
}
function clampSimilarity(value) {
	return value > 1 ? 1 : value < -1 ? -1 : value;
}
var Float32Quantizer = class {
	dim;
	kind = "float32";
	ready = true;
	codeSize;
	constructor(dim) {
		this.dim = dim;
		this.codeSize = dim * 4;
	}
	encode(vector, codes, offset) {
		codes.f32.set(vector.subarray(0, this.dim), offset >> 2);
	}
	prepareQuery(query) {
		return query;
	}
	score(query, codes, offset) {
		const f32 = codes.f32;
		const base = offset >> 2;
		const dim = this.dim;
		let sum = 0;
		let i = 0;
		for (; i < dim - 3; i += 4) sum += query[i] * f32[base + i] + query[i + 1] * f32[base + i + 1] + query[i + 2] * f32[base + i + 2] + query[i + 3] * f32[base + i + 3];
		for (; i < dim; i++) sum += query[i] * f32[base + i];
		return clampSimilarity(sum);
	}
	decode(codes, offset, out) {
		const base = offset >> 2;
		out.set(codes.f32.subarray(base, base + this.dim));
	}
	toSnapshot() {
		return {
			meta: {
				kind: this.kind,
				dim: this.dim
			},
			arrays: {}
		};
	}
};
/**
* Per-vector affine int8 quantization: `x[i] ≈ scale * q[i] + offset` with `q[i]` in [-128, 127].
*
* Per-vector parameters (rather than per-dimension ones) need no training and stay correct when the data drifts,
* which suits an index that accepts inserts at any time. For L2 normalized embeddings the per-vector range is
* narrow, so the step is about 1/255 of it and the dot-product error is far below typical similarity gaps.
*
* The query stays in float32 (asymmetric scoring): `q · x ≈ scale * Σ q[i] * code[i] + offset * Σ q[i]`.
*/
var Int8Quantizer = class {
	dim;
	kind = "int8";
	ready = true;
	codeSize;
	paramsOffset;
	constructor(dim) {
		this.dim = dim;
		this.paramsOffset = align4(dim);
		this.codeSize = this.paramsOffset + 8;
	}
	encode(vector, codes, offset) {
		const dim = this.dim;
		let min = Infinity;
		let max = -Infinity;
		for (let i = 0; i < dim; i++) {
			const value = vector[i];
			if (value < min) min = value;
			if (value > max) max = value;
		}
		const i8 = codes.i8;
		const scale = max > min ? (max - min) / 255 : 0;
		const inv = scale > 0 ? 1 / scale : 0;
		for (let i = 0; i < dim; i++) {
			let q = Math.round((vector[i] - min) * inv) - 128;
			if (q > 127) q = 127;
			else if (q < -128) q = -128;
			i8[offset + i] = q;
		}
		const params = offset + this.paramsOffset >> 2;
		codes.f32[params] = scale;
		codes.f32[params + 1] = min + 128 * scale;
	}
	prepareQuery(query) {
		let sum = 0;
		for (let i = 0; i < this.dim; i++) sum += query[i];
		return {
			vector: query,
			sum
		};
	}
	score(query, codes, offset) {
		const q = query.vector;
		const i8 = codes.i8;
		const dim = this.dim;
		let dot = 0;
		let i = 0;
		for (; i < dim - 3; i += 4) dot += q[i] * i8[offset + i] + q[i + 1] * i8[offset + i + 1] + q[i + 2] * i8[offset + i + 2] + q[i + 3] * i8[offset + i + 3];
		for (; i < dim; i++) dot += q[i] * i8[offset + i];
		const params = offset + this.paramsOffset >> 2;
		return clampSimilarity(codes.f32[params] * dot + codes.f32[params + 1] * query.sum);
	}
	decode(codes, offset, out) {
		const params = offset + this.paramsOffset >> 2;
		const scale = codes.f32[params];
		const shift = codes.f32[params + 1];
		for (let i = 0; i < this.dim; i++) out[i] = scale * codes.i8[offset + i] + shift;
	}
	toSnapshot() {
		return {
			meta: {
				kind: this.kind,
				dim: this.dim
			},
			arrays: {}
		};
	}
};
function popcount32(value) {
	value = value - (value >>> 1 & 1431655765);
	value = (value & 858993459) + (value >>> 2 & 858993459);
	return (value + (value >>> 4) & 252645135) * 16843009 >>> 24;
}
/**
* Sign-bit quantization: bit `i` is set when `x[i] > 0`, packed in 32-bit words (32x smaller than float32).
*
* The score is the angle estimate of random-hyperplane hashing, `cos(π · hamming / dim)`, so it is monotonic in
* the Hamming distance and roughly on the cosine scale used by `similarity`. Use `rescore: 'int8' | 'float32'` to
* rescore the best Hamming candidates exactly.
*/
var BinaryQuantizer = class {
	dim;
	kind = "binary";
	ready = true;
	codeSize;
	words;
	constructor(dim) {
		this.dim = dim;
		this.words = Math.ceil(dim / 32);
		this.codeSize = this.words * 4;
	}
	pack(vector, out, base) {
		for (let w = 0; w < this.words; w++) {
			let word = 0;
			const start = w * 32;
			const end = Math.min(start + 32, this.dim);
			for (let i = start; i < end; i++) if (vector[i] > 0) word |= 1 << i - start;
			out[base + w] = word >>> 0;
		}
	}
	encode(vector, codes, offset) {
		this.pack(vector, codes.u32, offset >> 2);
	}
	prepareQuery(query) {
		const packed = new Uint32Array(this.words);
		this.pack(query, packed, 0);
		return packed;
	}
	hamming(query, codes, offset) {
		const u32 = codes.u32;
		const base = offset >> 2;
		let distance = 0;
		for (let w = 0; w < this.words; w++) distance += popcount32((query[w] ^ u32[base + w]) >>> 0);
		return distance;
	}
	score(query, codes, offset) {
		return Math.cos(Math.PI * this.hamming(query, codes, offset) / this.dim);
	}
	decode(codes, offset, out) {
		const base = offset >> 2;
		const value = 1 / Math.sqrt(this.dim);
		for (let i = 0; i < this.dim; i++) {
			const word = codes.u32[base + (i >>> 5)];
			out[i] = word >>> (i & 31) & 1 ? value : -value;
		}
	}
	toSnapshot() {
		return {
			meta: {
				kind: this.kind,
				dim: this.dim
			},
			arrays: {}
		};
	}
};
function builtinFactory(kind, create) {
	return {
		kind,
		create,
		fromSnapshot: (snapshot) => create(Number(snapshot.meta.dim))
	};
}
var builtinQuantizers = {
	float32: builtinFactory("float32", (dim) => new Float32Quantizer(dim)),
	int8: builtinFactory("int8", (dim) => new Int8Quantizer(dim)),
	binary: builtinFactory("binary", (dim) => new BinaryQuantizer(dim))
};
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var BASE64_LOOKUP = /* @__PURE__ */ (() => {
	const lookup = /* @__PURE__ */ new Uint8Array(128);
	for (let i = 0; i < 64; i++) lookup[BASE64_ALPHABET.charCodeAt(i)] = i;
	return lookup;
})();
/** Base64 without depending on `Buffer` or `btoa`, so it runs in browsers, Node, Deno and Gecko. */
function bytesToBase64(bytes) {
	const chunks = [];
	const chunkSize = 24576;
	for (let start = 0; start < bytes.length; start += chunkSize) {
		const end = Math.min(start + chunkSize, bytes.length);
		let out = "";
		let i = start;
		for (; i + 2 < end; i += 3) {
			const n = bytes[i] << 16 | bytes[i + 1] << 8 | bytes[i + 2];
			out += BASE64_ALPHABET[n >>> 18] + BASE64_ALPHABET[n >>> 12 & 63] + BASE64_ALPHABET[n >>> 6 & 63] + BASE64_ALPHABET[n & 63];
		}
		const rest = end - i;
		if (rest === 1) {
			const n = bytes[i] << 16;
			out += BASE64_ALPHABET[n >>> 18] + BASE64_ALPHABET[n >>> 12 & 63] + "==";
		} else if (rest === 2) {
			const n = bytes[i] << 16 | bytes[i + 1] << 8;
			out += BASE64_ALPHABET[n >>> 18] + BASE64_ALPHABET[n >>> 12 & 63] + BASE64_ALPHABET[n >>> 6 & 63] + "=";
		}
		chunks.push(out);
	}
	return chunks.join("");
}
function base64ToBytes(text) {
	let length = text.length;
	while (length > 0 && text[length - 1] === "=") length--;
	const out = new Uint8Array(Math.floor(length * 3 / 4));
	let o = 0;
	let i = 0;
	for (; i + 3 < length; i += 4) {
		const n = BASE64_LOOKUP[text.charCodeAt(i)] << 18 | BASE64_LOOKUP[text.charCodeAt(i + 1)] << 12 | BASE64_LOOKUP[text.charCodeAt(i + 2)] << 6 | BASE64_LOOKUP[text.charCodeAt(i + 3)];
		out[o++] = n >>> 16;
		out[o++] = n >>> 8 & 255;
		out[o++] = n & 255;
	}
	const rest = length - i;
	if (rest >= 2) {
		const n = BASE64_LOOKUP[text.charCodeAt(i)] << 18 | BASE64_LOOKUP[text.charCodeAt(i + 1)] << 12;
		out[o++] = n >>> 16;
		if (rest === 3) out[o++] = (n | BASE64_LOOKUP[text.charCodeAt(i + 2)] << 6) >>> 8 & 255;
	}
	return out;
}
var TYPED_ARRAYS = {
	Float32Array,
	Float64Array,
	Int8Array,
	Uint8Array,
	Int32Array,
	Uint32Array
};
function typedArrayName(array) {
	for (const name of Object.keys(TYPED_ARRAYS)) if (array instanceof TYPED_ARRAYS[name]) return name;
	throw new Error("Unsupported typed array in vector snapshot.");
}
function snapshotToJSON(snapshot) {
	const arrays = {};
	for (const [name, array] of Object.entries(snapshot.arrays)) arrays[name] = {
		type: typedArrayName(array),
		base64: bytesToBase64(new Uint8Array(array.buffer, array.byteOffset, array.byteLength))
	};
	return {
		meta: snapshot.meta,
		arrays
	};
}
function snapshotFromJSON(json) {
	const arrays = {};
	for (const [name, encoded] of Object.entries(json.arrays)) {
		const Ctor = TYPED_ARRAYS[encoded.type];
		if (!Ctor) throw new Error(`Unsupported typed array "${encoded.type}" in vector snapshot.`);
		const bytes = base64ToBytes(encoded.base64);
		const elementSize = TYPED_ARRAYS[encoded.type].BYTES_PER_ELEMENT;
		arrays[name] = new Ctor(bytes.buffer, 0, bytes.byteLength / elementSize);
	}
	return {
		meta: json.meta,
		arrays
	};
}
/** Prefixes the arrays of a nested snapshot, e.g. a quantizer inside an index snapshot. */
function prefixArrays(prefix, arrays) {
	const out = {};
	for (const [name, array] of Object.entries(arrays)) out[`${prefix}${name}`] = array;
	return out;
}
function unprefixArrays(prefix, arrays) {
	const out = {};
	for (const [name, array] of Object.entries(arrays)) if (name.startsWith(prefix)) out[name.slice(prefix.length)] = array;
	return out;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/vector-quantized.js
var QUANTIZED_VECTOR_INDEX_FORMAT = "zbsearch-quantized-vector-index@1";
var EMPTY_SLOT = 4294967295;
var DEFAULT_OVERSAMPLE = 10;
var DEFAULT_RESCORE_MARGIN = .15;
var QUANTIZER_PREFIX = "quantizer.";
var RESCORE_PREFIX = "rescore.";
/** Fixed-size min-heap of (slot, score) pairs used to keep the best rescoring candidates. */
var TopCandidates = class {
	capacity;
	slots;
	scores;
	size = 0;
	constructor(capacity) {
		this.capacity = capacity;
		this.slots = new Uint32Array(capacity);
		this.scores = new Float64Array(capacity);
	}
	push(slot, score) {
		if (this.size < this.capacity) {
			let i = this.size++;
			while (i > 0) {
				const parent = i - 1 >> 1;
				if (this.scores[parent] <= score) break;
				this.slots[i] = this.slots[parent];
				this.scores[i] = this.scores[parent];
				i = parent;
			}
			this.slots[i] = slot;
			this.scores[i] = score;
			return;
		}
		if (score <= this.scores[0]) return;
		let i = 0;
		const size = this.size;
		for (;;) {
			const left = 2 * i + 1;
			if (left >= size) break;
			const right = left + 1;
			const child = right < size && this.scores[right] < this.scores[left] ? right : left;
			if (this.scores[child] >= score) break;
			this.slots[i] = this.slots[child];
			this.scores[i] = this.scores[child];
			i = child;
		}
		this.slots[i] = slot;
		this.scores[i] = score;
	}
};
function removeFromList(list, id) {
	const index = list.indexOf(id);
	if (index === -1) return;
	const lastIndex = list.length - 1;
	if (index !== lastIndex) list[index] = list[lastIndex];
	list.pop();
}
/**
* A vector index that stores quantized codes in one contiguous buffer, optionally partitioned with IVF.
*
* Until the quantizer is trained (and, with IVF, until the centroids are trained) vectors are kept as float32 and
* searched exactly. Once enough vectors have been collected, the quantizer is fitted, the centroids trained, and
* every buffered vector encoded.
*/
var QuantizedVectorIndex = class QuantizedVectorIndex {
	size;
	oversample;
	rescoreMargin;
	ivf;
	quantizer;
	lanes;
	capacity = 0;
	used = 0;
	freeSlots = [];
	slotIds = /* @__PURE__ */ new Uint32Array(0);
	slotClusters = /* @__PURE__ */ new Uint32Array(0);
	idToSlot = /* @__PURE__ */ new Map();
	pending = /* @__PURE__ */ new Map();
	centroids = [];
	lists = [];
	ivfTrained = false;
	constructor(options) {
		this.size = options.dim;
		this.quantizer = options.quantizer;
		this.oversample = options.oversample ?? DEFAULT_OVERSAMPLE;
		this.rescoreMargin = options.rescoreMargin ?? DEFAULT_RESCORE_MARGIN;
		this.ivf = options.ivf;
		if (options.quantizer.dim !== options.dim || options.rescorer && options.rescorer.dim !== options.dim) throw new Error(`Vector quantizer dimension does not match the vector property size (${options.dim}).`);
		this.lanes = [this.createLane(options.quantizer, 0)];
		if (options.rescorer) this.lanes.push(this.createLane(options.rescorer, 0));
		if (this.ivf) this.lists = Array.from({ length: this.ivf.nlist }, () => []);
	}
	get quantization() {
		return this.quantizer.kind;
	}
	get rescore() {
		return this.lanes[1]?.quantizer.kind ?? "none";
	}
	/** Number of vectors stored, encoded or still waiting for training. */
	get count() {
		return this.idToSlot.size + this.pending.size;
	}
	/** True once vectors are encoded (the quantizer is trained and, with IVF, centroids are trained). */
	get ready() {
		return this.quantizer.ready && (!this.ivf || this.ivfTrained);
	}
	/** Bytes held by encoded vectors, rescoring copies and vectors waiting for training (excludes the id map). */
	get byteLength() {
		let bytes = 0;
		for (const lane of this.lanes) bytes += lane.codes.u8.byteLength;
		bytes += this.slotIds.byteLength + this.slotClusters.byteLength;
		bytes += this.pending.size * this.size * 4;
		bytes += this.centroids.length * this.size * 4;
		return bytes;
	}
	getQuantizer() {
		return this.quantizer;
	}
	createLane(quantizer, capacity) {
		const stride = codeStride(quantizer);
		return {
			quantizer,
			stride,
			codes: createCodeBuffer(stride * capacity)
		};
	}
	ensureCapacity(required) {
		if (required <= this.capacity) return;
		this.resize(Math.max(required, Math.ceil(this.capacity * 1.125) + 1024));
	}
	/** Releases the spare capacity kept for future inserts, e.g. after a bulk load. */
	shrinkToFit() {
		if (this.capacity > this.used) this.resize(this.used);
	}
	resize(capacity) {
		for (const lane of this.lanes) {
			const codes = createCodeBuffer(lane.stride * capacity);
			codes.u8.set(lane.codes.u8.subarray(0, lane.stride * Math.min(capacity, this.capacity)));
			lane.codes = codes;
		}
		const kept = Math.min(capacity, this.capacity);
		const slotIds = new Uint32Array(capacity).fill(EMPTY_SLOT);
		slotIds.set(this.slotIds.subarray(0, kept));
		this.slotIds = slotIds;
		if (this.ivf) {
			const slotClusters = new Uint32Array(capacity);
			slotClusters.set(this.slotClusters.subarray(0, kept));
			this.slotClusters = slotClusters;
		}
		this.capacity = capacity;
	}
	allocateSlot(id) {
		let slot = this.freeSlots.pop();
		if (slot === void 0) {
			this.ensureCapacity(this.used + 1);
			slot = this.used++;
		}
		this.slotIds[slot] = id;
		this.idToSlot.set(id, slot);
		return slot;
	}
	encodeInto(id, vector) {
		const slot = this.allocateSlot(id);
		for (const lane of this.lanes) lane.quantizer.encode(vector, lane.codes, slot * lane.stride);
		if (this.ivf) {
			const cluster = nearestCentroidIndex(vector, this.centroids, this.size);
			this.slotClusters[slot] = cluster;
			this.lists[cluster].push(id);
		}
	}
	add(internalDocumentId, value) {
		const stored = new Float32Array(value);
		normalizeVector(stored, this.size);
		this.remove(internalDocumentId);
		if (!this.ready) {
			this.pending.set(internalDocumentId, stored);
			this.maybeTrain();
			return;
		}
		this.encodeInto(internalDocumentId, stored);
	}
	remove(internalDocumentId) {
		if (this.pending.delete(internalDocumentId)) return;
		const slot = this.idToSlot.get(internalDocumentId);
		if (slot === void 0) return;
		this.idToSlot.delete(internalDocumentId);
		this.slotIds[slot] = EMPTY_SLOT;
		this.freeSlots.push(slot);
		if (this.ivf) removeFromList(this.lists[this.slotClusters[slot]], internalDocumentId);
	}
	trainingThreshold() {
		let threshold = 0;
		if (!this.quantizer.ready) threshold = Math.max(threshold, this.quantizer.trainingSize ?? 1);
		if (this.ivf && !this.ivfTrained) threshold = Math.max(threshold, this.ivf.trainMin);
		return threshold;
	}
	maybeTrain() {
		if (this.pending.size >= this.trainingThreshold()) this.train();
	}
	/** Fits the quantizer and the IVF centroids on the buffered vectors, then encodes them. */
	train() {
		if (this.pending.size === 0) return;
		const vectors = Array.from(this.pending.values());
		if (!this.quantizer.ready) {
			if (!this.quantizer.fit) throw new Error(`Vector quantizer "${this.quantizer.kind}" is not ready and has no fit() method.`);
			this.quantizer.fit(vectors);
		}
		if (this.ivf && !this.ivfTrained) {
			this.centroids = trainCentroids(vectors, this.ivf.nlist, this.size);
			this.ivfTrained = true;
		}
		const entries = Array.from(this.pending.entries());
		this.pending.clear();
		for (const [id, vector] of entries) this.encodeInto(id, vector);
	}
	/**
	* Re-trains the quantizer and re-encodes every vector. Vectors are taken from `sample` for training when given,
	* otherwise from the rescoring copy (when kept) or from the decoded codes.
	*/
	refit(sample) {
		if (!this.quantizer.fit) return;
		const sources = this.collectVectors();
		const training = sample ? Array.from(sample, (vector) => {
			const stored = new Float32Array(vector);
			normalizeVector(stored, this.size);
			return stored;
		}) : sources.map(([, vector]) => vector);
		if (training.length === 0) return;
		this.quantizer.fit(training);
		this.resetStorage();
		for (const [id, vector] of sources) this.pending.set(id, vector);
		this.train();
	}
	/**
	* The normalized vector stored for a document, at the best precision available: the buffered float32 vector
	* before training, else the rescoring copy when one is kept, else the decoded code. Returns `undefined` for
	* unknown ids or quantizers that cannot decode. Used to rebuild vectors for `includeVectors`.
	*/
	getVector(internalDocumentId) {
		const pending = this.pending.get(internalDocumentId);
		if (pending) return pending.slice();
		const slot = this.idToSlot.get(internalDocumentId);
		if (slot === void 0) return;
		const lane = this.lanes[1] ?? this.lanes[0];
		if (!lane.quantizer.decode) return;
		const vector = new Float32Array(this.size);
		lane.quantizer.decode(lane.codes, slot * lane.stride, vector);
		normalizeVector(vector, this.size);
		return vector;
	}
	/** Returns every stored vector at the best precision available. */
	collectVectors() {
		const out = Array.from(this.pending.entries());
		const lane = this.lanes[1] ?? this.lanes[0];
		if (!lane.quantizer.decode) throw new Error(`Vector quantizer "${lane.quantizer.kind}" cannot decode vectors.`);
		for (const [id, slot] of this.idToSlot) {
			const vector = new Float32Array(this.size);
			lane.quantizer.decode(lane.codes, slot * lane.stride, vector);
			normalizeVector(vector, this.size);
			out.push([id, vector]);
		}
		return out;
	}
	resetStorage() {
		this.lanes = this.lanes.map((lane) => this.createLane(lane.quantizer, 0));
		this.capacity = 0;
		this.used = 0;
		this.freeSlots = [];
		this.slotIds = /* @__PURE__ */ new Uint32Array(0);
		this.slotClusters = /* @__PURE__ */ new Uint32Array(0);
		this.idToSlot.clear();
		if (this.ivf) this.lists = Array.from({ length: this.ivf.nlist }, () => []);
	}
	find(vector, similarity, whereFiltersIDs, options) {
		const query = new Float32Array(vector);
		if (normalizeVector(query, this.size) === 0) return [];
		const results = [];
		for (const [id, stored] of this.pending) {
			if (whereFiltersIDs && !whereFiltersIDs.has(id)) continue;
			const score = dotProduct(query, stored, this.size);
			if (score >= similarity) results.push([id, score]);
		}
		if (this.idToSlot.size === 0) return results;
		const primary = this.lanes[0];
		const rescorer = this.lanes[1];
		const prepared = primary.quantizer.prepareQuery(query);
		const { codes, stride, quantizer } = primary;
		if (!rescorer) {
			this.forEachCandidate(query, whereFiltersIDs, (slot) => {
				const score = quantizer.score(prepared, codes, slot * stride);
				if (score >= similarity) results.push([this.slotIds[slot], score]);
			});
			return results;
		}
		const candidates = [];
		const limit = options?.limit;
		if (limit !== void 0 && limit > 0) {
			const top = new TopCandidates(Math.max(1, Math.ceil(limit * this.oversample)));
			this.forEachCandidate(query, whereFiltersIDs, (slot) => {
				top.push(slot, quantizer.score(prepared, codes, slot * stride));
			});
			for (let i = 0; i < top.size; i++) candidates.push(top.slots[i]);
		} else {
			const threshold = similarity - this.rescoreMargin;
			this.forEachCandidate(query, whereFiltersIDs, (slot) => {
				if (quantizer.score(prepared, codes, slot * stride) >= threshold) candidates.push(slot);
			});
		}
		const rescoreQuery = rescorer.quantizer.prepareQuery(query);
		for (const slot of candidates) {
			const score = rescorer.quantizer.score(rescoreQuery, rescorer.codes, slot * rescorer.stride);
			if (score >= similarity) results.push([this.slotIds[slot], score]);
		}
		return results;
	}
	forEachCandidate(query, whereFiltersIDs, visit) {
		if (this.ivf) {
			const probes = getProbeCentroids(query, this.centroids, this.ivf.nprobe, this.size);
			for (const cluster of probes) {
				const list = this.lists[cluster];
				for (let i = 0; i < list.length; i++) {
					const id = list[i];
					if (whereFiltersIDs && !whereFiltersIDs.has(id)) continue;
					visit(this.idToSlot.get(id));
				}
			}
			return;
		}
		if (whereFiltersIDs && whereFiltersIDs.size < this.idToSlot.size) {
			for (const id of whereFiltersIDs) {
				const slot = this.idToSlot.get(id);
				if (slot !== void 0) visit(slot);
			}
			return;
		}
		const slotIds = this.slotIds;
		for (let slot = 0; slot < this.used; slot++) {
			const id = slotIds[slot];
			if (id === EMPTY_SLOT || whereFiltersIDs && !whereFiltersIDs.has(id)) continue;
			visit(slot);
		}
	}
	toBinarySnapshot() {
		const count = this.idToSlot.size;
		const ids = new Uint32Array(count);
		const clusters = this.ivf ? new Uint32Array(count) : void 0;
		const laneCodes = this.lanes.map((lane) => new Uint8Array(count * lane.stride));
		let i = 0;
		for (let slot = 0; slot < this.used; slot++) {
			const id = this.slotIds[slot];
			if (id === EMPTY_SLOT) continue;
			ids[i] = id;
			if (clusters) clusters[i] = this.slotClusters[slot];
			for (let l = 0; l < this.lanes.length; l++) {
				const lane = this.lanes[l];
				const start = slot * lane.stride;
				laneCodes[l].set(lane.codes.u8.subarray(start, start + lane.stride), i * lane.stride);
			}
			i++;
		}
		const pendingIds = new Uint32Array(this.pending.size);
		const pendingVectors = new Float32Array(this.pending.size * this.size);
		let p = 0;
		for (const [id, vector] of this.pending) {
			pendingIds[p] = id;
			pendingVectors.set(vector, p * this.size);
			p++;
		}
		const quantizerSnapshot = this.quantizer.toSnapshot();
		const rescorer = this.lanes[1]?.quantizer;
		const rescoreSnapshot = rescorer?.toSnapshot();
		const arrays = {
			ids,
			codes: laneCodes[0],
			pendingIds,
			pendingVectors,
			...prefixArrays(QUANTIZER_PREFIX, quantizerSnapshot.arrays)
		};
		if (rescoreSnapshot) {
			arrays.rescoreCodes = laneCodes[1];
			Object.assign(arrays, prefixArrays(RESCORE_PREFIX, rescoreSnapshot.arrays));
		}
		if (this.ivf) {
			arrays.clusters = clusters;
			const centroids = new Float32Array(this.centroids.length * this.size);
			this.centroids.forEach((centroid, index) => centroids.set(centroid, index * this.size));
			arrays.centroids = centroids;
		}
		return {
			meta: {
				kind: this.ivf ? "ivf" : "flat",
				format: QUANTIZED_VECTOR_INDEX_FORMAT,
				size: this.size,
				count,
				oversample: this.oversample,
				rescoreMargin: this.rescoreMargin,
				quantization: {
					kind: this.quantizer.kind,
					meta: quantizerSnapshot.meta
				},
				rescore: rescorer ? {
					kind: rescorer.kind,
					meta: rescoreSnapshot.meta
				} : null,
				ivf: this.ivf ? {
					...this.ivf,
					trained: this.ivfTrained
				} : null
			},
			arrays
		};
	}
	static fromBinarySnapshot(snapshot, factories = {}) {
		const meta = snapshot.meta;
		const restore = (spec, prefix) => {
			const factory = factories[spec.kind] ?? builtinQuantizers[spec.kind];
			if (!factory) throw new Error(`Vector index was saved with the "${spec.kind}" quantizer. Pass the same quantizer in the indexes option of create() before loading.`);
			return factory.fromSnapshot({
				meta: spec.meta,
				arrays: unprefixArrays(prefix, snapshot.arrays)
			});
		};
		const ivfConfig = meta.ivf ? {
			nlist: meta.ivf.nlist,
			nprobe: meta.ivf.nprobe,
			trainMin: meta.ivf.trainMin
		} : void 0;
		const index = new QuantizedVectorIndex({
			dim: meta.size,
			quantizer: restore(meta.quantization, QUANTIZER_PREFIX),
			rescorer: meta.rescore ? restore(meta.rescore, RESCORE_PREFIX) : void 0,
			oversample: meta.oversample,
			rescoreMargin: meta.rescoreMargin,
			ivf: ivfConfig
		});
		const arrays = snapshot.arrays;
		const ids = arrays.ids;
		const count = ids.length;
		if (meta.ivf?.trained) {
			const centroids = arrays.centroids;
			index.centroids = [];
			for (let c = 0; c < centroids.length / meta.size; c++) index.centroids.push(centroids.slice(c * meta.size, (c + 1) * meta.size));
			index.ivfTrained = true;
		}
		index.ensureCapacity(count);
		const laneArrays = [arrays.codes, arrays.rescoreCodes];
		for (let l = 0; l < index.lanes.length; l++) {
			const lane = index.lanes[l];
			const source = laneArrays[l];
			lane.codes.u8.set(new Uint8Array(source.buffer, source.byteOffset, count * lane.stride));
		}
		const clusters = arrays.clusters;
		for (let i = 0; i < count; i++) {
			const id = ids[i];
			index.slotIds[i] = id;
			index.idToSlot.set(id, i);
			if (index.ivf && clusters) {
				index.slotClusters[i] = clusters[i];
				index.lists[clusters[i]].push(id);
			}
		}
		index.used = count;
		const pendingIds = arrays.pendingIds;
		const pendingVectors = arrays.pendingVectors;
		for (let i = 0; i < pendingIds.length; i++) index.pending.set(pendingIds[i], pendingVectors.slice(i * meta.size, (i + 1) * meta.size));
		return index;
	}
	toJSON() {
		const snapshot = this.toBinarySnapshot();
		return {
			kind: this.ivf ? "ivf" : "flat",
			format: QUANTIZED_VECTOR_INDEX_FORMAT,
			...snapshotToJSON(snapshot)
		};
	}
	static fromJSON(json, factories = {}) {
		return QuantizedVectorIndex.fromBinarySnapshot(snapshotFromJSON(json), factories);
	}
};
function isQuantizedVectorIndexPayload(payload) {
	if (!payload || typeof payload !== "object") return false;
	const record = payload;
	return record.format === "zbsearch-quantized-vector-index@1" || record.meta?.format === "zbsearch-quantized-vector-index@1";
}
var VectorIndex = class VectorIndex {
	size;
	vectors = /* @__PURE__ */ new Map();
	constructor(size) {
		this.size = size;
	}
	add(internalDocumentId, value) {
		const stored = new Float32Array(value);
		normalizeVector(stored, this.size);
		this.vectors.set(internalDocumentId, [1, stored]);
	}
	remove(internalDocumentId) {
		this.vectors.delete(internalDocumentId);
	}
	getVector(internalDocumentId) {
		return this.vectors.get(internalDocumentId)?.[1];
	}
	find(vector, similarity, whereFiltersIDs) {
		const queryVector = new Float32Array(vector);
		if (normalizeVector(queryVector, this.size) === 0) return [];
		return findSimilarVectors(queryVector, whereFiltersIDs, this.vectors, this.size, similarity);
	}
	toJSON() {
		const vectors = [];
		for (const [id, [magnitude, vector]] of this.vectors) vectors.push([id, [magnitude, Array.from(vector)]]);
		return {
			kind: "flat",
			size: this.size,
			vectors
		};
	}
	toBinarySnapshot() {
		const ids = new Uint32Array(this.vectors.size);
		const vectors = new Float32Array(this.vectors.size * this.size);
		let i = 0;
		for (const [id, [, vector]] of this.vectors) {
			ids[i] = id;
			vectors.set(vector, i * this.size);
			i++;
		}
		return {
			meta: {
				kind: "flat",
				size: this.size,
				count: ids.length
			},
			arrays: {
				ids,
				vectors
			}
		};
	}
	static fromBinarySnapshot(snapshot) {
		if (isQuantizedVectorIndexPayload(snapshot)) return QuantizedVectorIndex.fromBinarySnapshot(snapshot);
		const size = Number(snapshot.meta.size);
		const ids = snapshot.arrays.ids;
		const vectors = snapshot.arrays.vectors;
		const index = new VectorIndex(size);
		for (let i = 0; i < ids.length; i++) index.vectors.set(ids[i], [1, vectors.slice(i * size, (i + 1) * size)]);
		return index;
	}
	static fromJSON(json) {
		if (isQuantizedVectorIndexPayload(json)) return QuantizedVectorIndex.fromJSON(json);
		const raw = json;
		const index = new VectorIndex(raw.size);
		for (const [id, [, vector]] of raw.vectors) {
			const stored = new Float32Array(vector);
			normalizeVector(stored, raw.size);
			index.vectors.set(id, [1, stored]);
		}
		return index;
	}
};
function findSimilarVectors(targetVector, keys, vectors, length, threshold) {
	const similarVectors = [];
	if (keys) {
		for (const vectorId of keys) {
			const entry = vectors.get(vectorId);
			if (!entry) continue;
			const score = dotProduct(targetVector, entry[1], length);
			if (score >= threshold) similarVectors.push([vectorId, score]);
		}
		return similarVectors;
	}
	for (const [vectorId, [, vector]] of vectors) {
		const score = dotProduct(targetVector, vector, length);
		if (score >= threshold) similarVectors.push([vectorId, score]);
	}
	return similarVectors;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/trees/vector-index.js
function createFactory(kind, create, fromJSON, fromBinarySnapshot) {
	return Object.assign(create, {
		kind,
		fromJSON,
		fromBinarySnapshot
	});
}
function createFlatVectorIndexFactory() {
	return createFactory("flat", (ctx) => new VectorIndex(ctx.dim), (json) => VectorIndex.fromJSON(json), (snapshot) => VectorIndex.fromBinarySnapshot(snapshot));
}
var defaultFlatVectorIndexFactory = createFlatVectorIndexFactory();
function resolveVectorIndexFactory(property, indexes) {
	if (!indexes) return defaultFlatVectorIndexFactory;
	const propertyConfig = property === "__vector" ? void 0 : indexes[property];
	if (propertyConfig !== void 0) return resolveVectorIndexConfig(propertyConfig);
	const defaultConfig = indexes[RESERVED_VECTOR_INDEX_KEY];
	if (defaultConfig !== void 0) return resolveVectorIndexConfig(defaultConfig);
	return defaultFlatVectorIndexFactory;
}
function resolveVectorIndexConfig(config) {
	if (config === "flat") return defaultFlatVectorIndexFactory;
	return config;
}
function deserializeVectorIndex(property, raw, indexes) {
	const kind = raw.kind ?? "flat";
	const factory = resolveVectorIndexFactory(property, indexes);
	if (kind === "ivf" && factory.kind !== "ivf") throw createError("IVF_INDEX_REQUIRES_FACTORY", property, property);
	return factory.fromJSON(raw);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/algorithms.js
function BM25(tf, matchingCount, docsCount, fieldLength, averageFieldLength, { k, b, d }) {
	return Math.log(1 + (docsCount - matchingCount + .5) / (matchingCount + .5)) * (d + tf * (k + 1)) / (tf + k * (1 - b + b * fieldLength / averageFieldLength));
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/index.js
var corpusStatistics = /* @__PURE__ */ new WeakMap();
function getIndexCorpusStatistics(index) {
	return index.sharedInternalDocumentStore ? corpusStatistics.get(index.sharedInternalDocumentStore) : void 0;
}
function getAvgFieldLength(index, prop) {
	const stats = getIndexCorpusStatistics(index);
	return stats ? stats.avgFieldLength[prop] : index.avgFieldLength[prop];
}
function getFrozenSegments(index, prop) {
	const segments = index.frozen?.[prop];
	return segments !== void 0 && segments.length > 0 ? segments : void 0;
}
function removeFrozenDocument(index, prop, internalId) {
	const segments = getFrozenSegments(index, prop);
	if (!segments) return false;
	for (let i = 0; i < segments.length; i++) if (tombstoneDocument(segments[i], internalId)) return true;
	return false;
}
/** Whether a frozen segment of `prop` holds a live copy of the document. */
function isFrozenDocument(index, prop, internalId) {
	const segments = getFrozenSegments(index, prop);
	if (!segments) return false;
	for (let i = 0; i < segments.length; i++) if (isLiveDocument(segments[i], internalId)) return true;
	return false;
}
/**
* The words of `prop` that the radix tree's `find` returns for `term`, `exact` and `tolerance`, frozen segments
* included. Without frozen segments, this is the radix tree's own result. With them, each word lists the live
* postings of the segments (oldest first) and then those of the radix tree (the mutable tail): the same documents,
* in the same order, as the radix tree would hold if nothing had been frozen. The term frequencies of each word,
* position by position, go to `tfs` when given (the mutable tail's ones are read from `index.frequencies`).
*/
function findWords(index, prop, tree, term, exact, tolerance, tfs) {
	const segments = getFrozenSegments(index, prop);
	if (!segments) return tree.find({
		term,
		exact,
		tolerance
	});
	const tail = tree.find({
		term,
		exact,
		tolerance
	});
	const words = [];
	const parts = /* @__PURE__ */ new Map();
	for (let s = 0; s < segments.length; s++) {
		const segment = segments[s];
		const ordinals = findOrdinals(segment, term, exact === true, tolerance ?? 0);
		for (let i = 0; i < ordinals.length; i++) {
			const word = segment.terms[ordinals[i]];
			let wordParts = parts.get(word);
			if (!wordParts) {
				wordParts = [];
				parts.set(word, wordParts);
				words.push(word);
			}
			wordParts.push(s, ordinals[i]);
		}
	}
	for (const word in tail) if (!parts.has(word)) words.push(word);
	const frequencies = index.frequencies[prop];
	const result = {};
	for (let w = 0; w < words.length; w++) {
		const word = words[w];
		const wordParts = parts.get(word);
		const tailIds = tail[word];
		let size = tailIds ? tailIds.length : 0;
		if (wordParts) for (let i = 0; i < wordParts.length; i += 2) size += segments[wordParts[i]].df[wordParts[i + 1]];
		const ids = new Uint32Array(size);
		const wordTfs = tfs ? new Float64Array(size) : void 0;
		let n = 0;
		if (wordParts) for (let i = 0; i < wordParts.length; i += 2) n += decodePostings(segments[wordParts[i]], wordParts[i + 1], ids, wordTfs, n);
		if (tailIds) for (let i = 0; i < tailIds.length; i++) {
			const id = tailIds[i];
			ids[n] = id;
			if (wordTfs) wordTfs[n] = frequencies?.[id]?.[word] ?? 0;
			n++;
		}
		result[word] = n === size ? ids : ids.subarray(0, n);
		if (tfs) tfs[word] = n === size ? wordTfs : wordTfs.subarray(0, n);
	}
	return result;
}
function frozenTermFrequencies(index, prop, term) {
	const segments = getFrozenSegments(index, prop);
	if (!segments) return;
	const tfs = /* @__PURE__ */ new Map();
	for (const segment of segments) {
		const ordinal = termOrdinal(segment, term);
		if (ordinal === -1) continue;
		const df = segment.df[ordinal];
		const ids = new Uint32Array(df);
		const frequencies = new Float64Array(df);
		const n = decodePostings(segment, ordinal, ids, frequencies);
		for (let i = 0; i < n; i++) tfs.set(ids[i], frequencies[i]);
	}
	return tfs;
}
function insertDocumentScoreParameters(index, prop, id, tokens, docsCount, internalId) {
	const resolvedInternalId = internalId ?? getInternalDocumentId(index.sharedInternalDocumentStore, id);
	index.avgFieldLength[prop] = ((index.avgFieldLength[prop] ?? 0) * (docsCount - 1) + tokens.length) / docsCount;
	index.fieldLengths[prop][resolvedInternalId] = tokens.length;
	index.frequencies[prop][resolvedInternalId] = {};
	return resolvedInternalId;
}
function insertTokenScoreParameters(index, prop, id, tokens, token, internalId) {
	let tokenFrequency = 0;
	const tokenLength = tokens.length;
	for (let i = 0; i < tokenLength; i++) if (tokens[i] === token) tokenFrequency++;
	const resolvedInternalId = internalId ?? getInternalDocumentId(index.sharedInternalDocumentStore, id);
	const tf = tokenLength > 0 ? tokenFrequency / tokenLength : 0;
	index.frequencies[prop][resolvedInternalId][token] = tf;
}
function insertRadixTokens(index, prop, node, id, internalId, tokens, docsCount) {
	insertDocumentScoreParameters(index, prop, id, tokens, docsCount, internalId);
	const frequencies = index.frequencies[prop][internalId];
	const tokenLength = tokens.length;
	for (let i = 0; i < tokenLength; i++) {
		const token = tokens[i];
		if (Object.hasOwn(frequencies, token)) frequencies[token] += 1;
		else {
			frequencies[token] = 1;
			node.insert(token, internalId);
		}
	}
}
function removeDocumentScoreParameters(index, prop, id, docsCount) {
	const internalId = getInternalDocumentId(index.sharedInternalDocumentStore, id);
	const fieldLength = index.fieldLengths[prop][internalId];
	if (fieldLength === void 0) {
		index.frequencies[prop][internalId] = void 0;
		return;
	}
	if (docsCount > 1) index.avgFieldLength[prop] = (index.avgFieldLength[prop] * docsCount - fieldLength) / (docsCount - 1);
	else index.avgFieldLength[prop] = void 0;
	index.fieldLengths[prop][internalId] = void 0;
	index.frequencies[prop][internalId] = void 0;
}
function removeTokenScoreParameters(_index, _prop, _token) {}
function create$3(zbsearch, sharedInternalDocumentStore, schema, index, prefix = "") {
	if (!index) index = {
		sharedInternalDocumentStore,
		indexes: {},
		vectorIndexes: {},
		searchableProperties: [],
		searchablePropertiesWithTypes: {},
		frequencies: {},
		tokenOccurrences: {},
		avgFieldLength: {},
		fieldLengths: {},
		unstoredValues: {},
		unstoredTerms: {}
	};
	for (const [prop, type] of Object.entries(schema)) {
		const path = `${prefix}${prefix ? "." : ""}${prop}`;
		if (typeof type === "object" && !Array.isArray(type)) {
			create$3(zbsearch, sharedInternalDocumentStore, type, index, path);
			continue;
		}
		addSearchablePropertyToIndex(zbsearch, index, path, type);
	}
	return index;
}
function addSearchablePropertyToIndex(zbsearch, index, path, type) {
	if (isVectorType(type)) {
		const factory = resolveVectorIndexFactory(path, zbsearch.indexes);
		index.searchableProperties.push(path);
		index.searchablePropertiesWithTypes[path] = type;
		index.vectorIndexes[path] = {
			type: "Vector",
			node: factory({
				dim: getVectorSize(type),
				property: path
			}),
			isArray: false
		};
		return;
	}
	const isArray = /\[/.test(type);
	switch (type) {
		case "boolean":
		case "boolean[]":
			index.indexes[path] = {
				type: "Bool",
				node: new BoolNode(),
				isArray
			};
			break;
		case "number":
		case "number[]":
			index.indexes[path] = {
				type: "AVL",
				node: new AVLTree(0, []),
				isArray
			};
			break;
		case "string":
		case "string[]":
			index.indexes[path] = {
				type: "Radix",
				node: new RadixTree(),
				isArray
			};
			index.avgFieldLength[path] = 0;
			index.frequencies[path] = {};
			index.tokenOccurrences[path] = {};
			index.fieldLengths[path] = {};
			break;
		case "enum":
		case "enum[]":
			index.indexes[path] = {
				type: "Flat",
				node: new FlatTree(),
				isArray
			};
			break;
		case "geopoint":
			index.indexes[path] = {
				type: "BKD",
				node: new BKDTree(),
				isArray
			};
			break;
		default: throw createError("INVALID_SCHEMA_TYPE", Array.isArray(type) ? "array" : type, path);
	}
	index.searchableProperties.push(path);
	index.searchablePropertiesWithTypes[path] = type;
}
function insertScalarValue(_implementation, index, prop, id, internalId, value, language, tokenizer, docsCount, options) {
	const { type, node } = index.indexes[prop];
	switch (type) {
		case "Bool":
			node[value ? "true" : "false"].add(internalId);
			break;
		case "AVL": {
			const avlRebalanceThreshold = options?.avlRebalanceThreshold ?? 1;
			node.insert(value, internalId, avlRebalanceThreshold);
			break;
		}
		case "Radix":
			insertRadixTokens(index, prop, node, id, internalId, tokenizer.tokenize(value, language, prop), docsCount);
			break;
		case "Flat":
			node.insert(value, internalId);
			break;
		case "BKD": node.insert(value, [internalId]);
	}
}
function insert$1(implementation, index, prop, id, internalId, value, schemaType, language, tokenizer, docsCount, options) {
	if (isVectorType(schemaType)) return insertVector(index, prop, value, id, internalId);
	const unstored = options?.unstored === true;
	if (!isArrayType(schemaType)) {
		insertScalarValue(implementation, index, prop, id, internalId, value, language, tokenizer, docsCount, options);
		if (unstored) keepUnstoredValue(index, prop, internalId, value);
		return;
	}
	const elements = value;
	const elementsLength = elements.length;
	const { type, node } = index.indexes[prop];
	if (type === "Radix") {
		const tokens = tokenizeArrayElements(elements, language, prop, tokenizer);
		insertRadixTokens(index, prop, node, id, internalId, tokens, docsCount);
		if (unstored) keepUnstoredTerms(index, prop, internalId, new Set(tokens));
		return;
	}
	for (let i = 0; i < elementsLength; i++) insertScalarValue(implementation, index, prop, id, internalId, elements[i], language, tokenizer, docsCount, options);
	if (unstored) keepUnstoredValue(index, prop, internalId, value);
}
function keepUnstoredValue(index, prop, internalId, value) {
	const type = index.indexes[prop].type;
	if (type === "AVL" || type === "Flat" || type === "BKD") {
		index.unstoredValues ??= {};
		const values = index.unstoredValues[prop] ??= {};
		values[internalId] = value;
	}
}
function keepUnstoredTerms(index, prop, internalId, terms) {
	if (terms.size === 0) return;
	index.unstoredTerms ??= {};
	const dictionary = index.unstoredTerms[prop] ??= {
		terms: [],
		termIds: /* @__PURE__ */ new Map(),
		docs: {}
	};
	const ids = new Uint32Array(terms.size);
	let i = 0;
	for (const term of terms) {
		let termId = dictionary.termIds.get(term);
		if (termId === void 0) {
			termId = dictionary.terms.length;
			dictionary.terms.push(term);
			dictionary.termIds.set(term, termId);
		}
		ids[i++] = termId;
	}
	dictionary.docs[internalId] = ids;
}
/**
* Removes a document from the index of `prop` when its value is not in the documents store, using what `insert`
* kept for it (see `Index.unstoredValues` and `Index.unstoredTerms`). Does nothing, and returns false, if the
* document has no value for the property.
*/
function removeUnstored(implementation, index, prop, id, internalId, schemaType, language, tokenizer, docsCount) {
	if (isVectorType(schemaType)) {
		index.vectorIndexes[prop]?.node.remove(internalId);
		return true;
	}
	const tree = index.indexes[prop];
	if (!tree) return false;
	switch (tree.type) {
		case "Bool":
			tree.node.true.delete(internalId);
			tree.node.false.delete(internalId);
			return true;
		case "Radix": {
			if (removeFrozenDocument(index, prop, internalId)) {
				implementation.removeDocumentScoreParameters(index, prop, id, docsCount);
				return true;
			}
			const frequencies = index.frequencies[prop]?.[internalId];
			const dictionary = index.unstoredTerms?.[prop];
			const termIds = dictionary?.docs[internalId];
			if (!frequencies && !termIds) return false;
			const terms = new Set(frequencies ? Object.keys(frequencies) : []);
			if (termIds) {
				for (let i = 0; i < termIds.length; i++) terms.add(dictionary.terms[termIds[i]]);
				delete dictionary.docs[internalId];
			}
			implementation.removeDocumentScoreParameters(index, prop, id, docsCount);
			for (const term of terms) {
				implementation.removeTokenScoreParameters(index, prop, term);
				tree.node.removeDocumentByWord(term, internalId);
			}
			return true;
		}
		default: {
			const values = index.unstoredValues?.[prop];
			const value = values?.[internalId];
			if (value === void 0) return false;
			delete values[internalId];
			remove$1(implementation, index, prop, id, internalId, value, schemaType, language, tokenizer, docsCount);
			return true;
		}
	}
}
function insertVector(index, prop, value, id, internalDocumentId) {
	index.vectorIndexes[prop].node.add(internalDocumentId, value);
}
function tokenizeArrayElements(elements, language, prop, tokenizer) {
	const tokens = [];
	const elementsLength = elements.length;
	for (let i = 0; i < elementsLength; i++) {
		const elementTokens = tokenizer.tokenize(elements[i], language, prop);
		const elementTokensLength = elementTokens.length;
		for (let j = 0; j < elementTokensLength; j++) tokens.push(elementTokens[j]);
	}
	return tokens;
}
function removeRadixTokens(implementation, index, prop, node, id, internalId, tokens, docsCount) {
	implementation.removeDocumentScoreParameters(index, prop, id, docsCount);
	if (removeFrozenDocument(index, prop, internalId)) return;
	for (const token of tokens) {
		implementation.removeTokenScoreParameters(index, prop, token);
		node.removeDocumentByWord(token, internalId);
	}
}
function removeScalar(implementation, index, prop, id, internalId, value, schemaType, language, tokenizer, docsCount) {
	if (isVectorType(schemaType)) {
		index.vectorIndexes[prop].node.remove(internalId);
		return true;
	}
	const { type, node } = index.indexes[prop];
	switch (type) {
		case "AVL":
			node.removeDocument(value, internalId);
			return true;
		case "Bool":
			node[value ? "true" : "false"].delete(internalId);
			return true;
		case "Radix":
			removeRadixTokens(implementation, index, prop, node, id, internalId, isFrozenDocument(index, prop, internalId) ? [] : tokenizer.tokenize(value, language, prop), docsCount);
			return true;
		case "Flat":
			node.removeDocument(internalId, value);
			return true;
		case "BKD":
			node.removeDocByID(value, internalId);
			return false;
	}
}
function remove$1(implementation, index, prop, id, internalId, value, schemaType, language, tokenizer, docsCount) {
	if (!isArrayType(schemaType)) return removeScalar(implementation, index, prop, id, internalId, value, schemaType, language, tokenizer, docsCount);
	const innerSchemaType = getInnerType(schemaType);
	const elements = value;
	const elementsLength = elements.length;
	const { type, node } = index.indexes[prop];
	if (type === "Radix") {
		removeRadixTokens(implementation, index, prop, node, id, internalId, isFrozenDocument(index, prop, internalId) ? [] : tokenizeArrayElements(elements, language, prop, tokenizer), docsCount);
		return true;
	}
	for (let i = 0; i < elementsLength; i++) removeScalar(implementation, index, prop, id, internalId, elements[i], innerSchemaType, language, tokenizer, docsCount);
	return true;
}
function calculateResultScores(index, prop, term, ids, docsCount, bm25Relevance, resultsMap, boostPerProperty, whereFiltersIDs, keywordMatchesMap) {
	const stats = getIndexCorpusStatistics(index);
	if (stats) docsCount = stats.docsCount;
	const avgFieldLength = getAvgFieldLength(index, prop);
	const fieldLengths = index.fieldLengths[prop];
	const zbsearchFrequencies = index.frequencies[prop];
	const termOccurrences = getTermDocumentFrequency(index, prop, term);
	const frozenFrequencies = frozenTermFrequencies(index, prop, term);
	const documentIDsLength = ids.length;
	for (let k = 0; k < documentIDsLength; k++) {
		const internalId = ids[k];
		if (whereFiltersIDs && !whereFiltersIDs.has(internalId)) continue;
		if (keywordMatchesMap) {
			if (!keywordMatchesMap.has(internalId)) keywordMatchesMap.set(internalId, /* @__PURE__ */ new Map());
			const propertyMatches = keywordMatchesMap.get(internalId);
			propertyMatches.set(prop, (propertyMatches.get(prop) || 0) + 1);
		}
		const bm25 = BM25(zbsearchFrequencies?.[internalId]?.[term] ?? frozenFrequencies?.get(internalId) ?? 0, termOccurrences, docsCount, fieldLengths[internalId], avgFieldLength, bm25Relevance);
		if (resultsMap.has(internalId)) resultsMap.set(internalId, resultsMap.get(internalId) + bm25 * boostPerProperty);
		else resultsMap.set(internalId, bm25 * boostPerProperty);
	}
}
var scoreAccumulators = /* @__PURE__ */ new WeakMap();
function getScoreAccumulator(index) {
	let accumulator = scoreAccumulators.get(index);
	if (!accumulator) {
		const size = index.sharedInternalDocumentStore.internalIdToId.length + 1;
		accumulator = {
			scores: new Float64Array(size),
			stamps: new Uint32Array(size),
			stamp: 0,
			ids: [],
			filter: void 0,
			filterLookups: 0,
			filterMarked: false,
			filterMarks: new Uint32Array(size),
			matchCounts: void 0,
			matchMarks: void 0,
			matchStamp: 0,
			matchedIds: [],
			fullMatchMarks: void 0
		};
		scoreAccumulators.set(index, accumulator);
	}
	if (accumulator.stamp === 4294967295) {
		accumulator.stamps.fill(0);
		accumulator.filterMarks.fill(0);
		accumulator.fullMatchMarks?.fill(0);
		accumulator.stamp = 0;
	}
	accumulator.stamp++;
	accumulator.ids = [];
	accumulator.filter = void 0;
	accumulator.filterLookups = 0;
	accumulator.filterMarked = false;
	return accumulator;
}
function resizeUint32Array(array, size) {
	const resized = new Uint32Array(size);
	resized.set(array);
	return resized;
}
function growScoreAccumulator(accumulator, internalId) {
	const size = Math.max(internalId + 1, accumulator.scores.length * 2);
	const scores = new Float64Array(size);
	scores.set(accumulator.scores);
	accumulator.scores = scores;
	accumulator.stamps = resizeUint32Array(accumulator.stamps, size);
	accumulator.filterMarks = resizeUint32Array(accumulator.filterMarks, size);
	if (accumulator.matchCounts && accumulator.matchMarks && accumulator.fullMatchMarks) {
		accumulator.matchCounts = resizeUint32Array(accumulator.matchCounts, size);
		accumulator.matchMarks = resizeUint32Array(accumulator.matchMarks, size);
		accumulator.fullMatchMarks = resizeUint32Array(accumulator.fullMatchMarks, size);
	}
}
function startPropertyMatches(accumulator) {
	if (!accumulator.matchCounts || !accumulator.matchMarks || !accumulator.fullMatchMarks) {
		const size = accumulator.scores.length;
		accumulator.matchCounts = new Uint32Array(size);
		accumulator.matchMarks = new Uint32Array(size);
		accumulator.fullMatchMarks = new Uint32Array(size);
	}
	if (accumulator.matchStamp === 4294967295) {
		accumulator.matchMarks.fill(0);
		accumulator.matchStamp = 0;
	}
	accumulator.matchStamp++;
	accumulator.matchedIds = [];
}
function markFullMatches(accumulator, keywordsCount) {
	const { matchedIds, stamp } = accumulator;
	const matchCounts = accumulator.matchCounts;
	const fullMatchMarks = accumulator.fullMatchMarks;
	const matchedIdsLength = matchedIds.length;
	for (let i = 0; i < matchedIdsLength; i++) {
		const id = matchedIds[i];
		if (matchCounts[id] === keywordsCount) fullMatchMarks[id] = stamp;
	}
}
function getFilterMarks(accumulator, filter, lookups) {
	if (accumulator.filter !== filter) {
		if (accumulator.filter !== void 0) return;
		accumulator.filter = filter;
	}
	if (accumulator.filterMarked) return accumulator.filterMarks;
	accumulator.filterLookups += lookups;
	if (accumulator.filterLookups < filter.size) return;
	const stamp = accumulator.stamp;
	for (const id of filter) {
		if (id >= accumulator.filterMarks.length) growScoreAccumulator(accumulator, id);
		accumulator.filterMarks[id] = stamp;
	}
	accumulator.filterMarked = true;
	return accumulator.filterMarks;
}
function getAccumulatedScores(accumulator) {
	const { ids, scores } = accumulator;
	const idsLength = ids.length;
	const results = new Array(idsLength);
	for (let i = 0; i < idsLength; i++) {
		const id = ids[i];
		results[i] = [id, scores[id]];
	}
	return results;
}
function scoreTermIds(index, prop, term, ids, docsCount, bm25Relevance, accumulator, boostPerProperty, whereFiltersIDs, trackMatches = false, termFrequencies) {
	const avgFieldLength = getAvgFieldLength(index, prop);
	const fieldLengths = index.fieldLengths[prop];
	const zbsearchFrequencies = index.frequencies[prop];
	const matchingCount = termFrequencies && !getIndexCorpusStatistics(index) ? ids.length : getTermDocumentFrequency(index, prop, term);
	const { k, b, d } = bm25Relevance;
	const idf = Math.log(1 + (docsCount - matchingCount + .5) / (matchingCount + .5));
	const kPlusOne = k + 1;
	const oneMinusB = 1 - b;
	const documentIDsLength = ids.length;
	const filterMarks = whereFiltersIDs ? getFilterMarks(accumulator, whereFiltersIDs, documentIDsLength) : void 0;
	const { stamp, ids: scoredIds, matchStamp, matchedIds } = accumulator;
	let { scores, stamps, matchCounts, matchMarks } = accumulator;
	for (let i = 0; i < documentIDsLength; i++) {
		const internalId = ids[i];
		if (whereFiltersIDs && (filterMarks ? filterMarks[internalId] !== stamp : !whereFiltersIDs.has(internalId))) continue;
		const tf = termFrequencies ? termFrequencies[i] : zbsearchFrequencies?.[internalId]?.[term] ?? 0;
		const bm25 = idf * (d + tf * kPlusOne) / (tf + k * (oneMinusB + b * fieldLengths[internalId] / avgFieldLength));
		if (stamps[internalId] === stamp) scores[internalId] += bm25 * boostPerProperty;
		else {
			if (internalId >= stamps.length) {
				growScoreAccumulator(accumulator, internalId);
				({scores, stamps, matchCounts, matchMarks} = accumulator);
			}
			stamps[internalId] = stamp;
			scores[internalId] = bm25 * boostPerProperty;
			scoredIds.push(internalId);
		}
		if (trackMatches) {
			if (matchMarks[internalId] === matchStamp) matchCounts[internalId]++;
			else {
				matchMarks[internalId] = matchStamp;
				matchCounts[internalId] = 1;
				matchedIds.push(internalId);
			}
		}
	}
}
function collectFindResultIds(searchResult, within) {
	const ids = /* @__PURE__ */ new Set();
	for (const word in searchResult) {
		const docIds = searchResult[word];
		const docIdsLength = docIds.length;
		for (let i = 0; i < docIdsLength; i++) {
			const id = docIds[i];
			if (!within || within.has(id)) ids.add(id);
		}
	}
	return ids;
}
function byScoreDescending(a, b) {
	return b[1] - a[1];
}
var TYPED_SCORE_SORT_MIN_LENGTH = 64;
function sortByScoreDescending(results) {
	const length = results.length;
	for (let i = 0; i < length; i++) {
		const score = results[i][1];
		if (score !== score) return results.sort(byScoreDescending);
	}
	if (length < TYPED_SCORE_SORT_MIN_LENGTH) {
		for (let i = 1; i < length; i++) {
			const result = results[i];
			const score = result[1];
			let j = i - 1;
			while (j >= 0 && score > results[j][1]) {
				results[j + 1] = results[j];
				j--;
			}
			results[j + 1] = result;
		}
		return results;
	}
	const keys = new Float64Array(length);
	for (let i = 0; i < length; i++) keys[i] = -results[i][1];
	const sortedKeys = keys.slice().sort();
	const takenSlots = new Uint32Array(length);
	const sorted = new Array(length);
	for (let i = 0; i < length; i++) {
		const key = keys[i];
		let low = 0;
		let high = length;
		while (low < high) {
			const mid = low + high >>> 1;
			if (sortedKeys[mid] < key) low = mid + 1;
			else high = mid;
		}
		sorted[low + takenSlots[low]++] = results[i];
	}
	return sorted;
}
function ranksBefore(scores, a, b) {
	const sa = scores[a];
	const sb = scores[b];
	return sa > sb || sa === sb && a < b;
}
var TOP_K_MIN_RESULTS = 256;
function selectTopK(accumulator, request) {
	const { ids, scores } = accumulator;
	const n = ids.length;
	const k = request.k;
	if (n <= TOP_K_MIN_RESULTS || k * 2 >= n) return sortByScoreDescending(getAccumulatedScores(accumulator));
	request.selected = true;
	request.count = n;
	if (k <= 0) return [];
	for (let i = 0; i < n; i++) {
		const score = scores[ids[i]];
		if (score !== score) return sortTokenScores(sortByScoreDescending(getAccumulatedScores(accumulator))).slice(0, k);
	}
	const heap = new Int32Array(k);
	let size = 0;
	for (let i = 0; i < n; i++) {
		const id = ids[i];
		if (size < k) {
			let child = size++;
			while (child > 0) {
				const parent = child - 1 >> 1;
				if (!ranksBefore(scores, heap[parent], id)) break;
				heap[child] = heap[parent];
				child = parent;
			}
			heap[child] = id;
		} else if (ranksBefore(scores, id, heap[0])) {
			let parent = 0;
			for (;;) {
				let child = 2 * parent + 1;
				if (child >= k) break;
				if (child + 1 < k && ranksBefore(scores, heap[child], heap[child + 1])) child++;
				if (!ranksBefore(scores, id, heap[child])) break;
				heap[parent] = heap[child];
				parent = child;
			}
			heap[parent] = id;
		}
	}
	const best = Array.from(heap);
	best.sort((a, b) => ranksBefore(scores, a, b) ? -1 : 1);
	const results = new Array(k);
	for (let i = 0; i < k; i++) results[i] = [best[i], scores[best[i]]];
	return results;
}
var PREFIX_EXPANSION_SCORE_DEMOTION = .5;
function bm25Idf(documentFrequency, docsCount) {
	return Math.log(1 + (docsCount - documentFrequency + .5) / (documentFrequency + .5));
}
function prefixExpansionDemotion(tokenDf, wordDf, docsCount) {
	if (tokenDf === void 0) return PREFIX_EXPANSION_SCORE_DEMOTION;
	const wordIdf = bm25Idf(wordDf, docsCount);
	if (!wordIdf) return PREFIX_EXPANSION_SCORE_DEMOTION;
	return PREFIX_EXPANSION_SCORE_DEMOTION * Math.min(1, bm25Idf(tokenDf, docsCount) / wordIdf);
}
function expansionDemotion(stats, prop, token, word, searchResult, docsCount) {
	if (stats) {
		const tokenDf = stats.documentFrequency(prop, token);
		return prefixExpansionDemotion(tokenDf > 0 ? tokenDf : void 0, stats.documentFrequency(prop, word), docsCount);
	}
	return prefixExpansionDemotion(searchResult[token]?.length, searchResult[word].length, docsCount);
}
function searchThresholdZero(index, tokens, propertiesToSearch, exact, tolerance, boost, relevance, docsCount, whereFiltersIDs, topK) {
	const stats = getIndexCorpusStatistics(index);
	const candidateIds = /* @__PURE__ */ new Set();
	const matchingProperties = [];
	const matchingSearchResults = [];
	const matchingSearchTfs = [];
	for (const prop of propertiesToSearch) {
		if (!(prop in index.indexes)) continue;
		const tree = index.indexes[prop];
		if (tree.type !== "Radix") throw createError("WRONG_SEARCH_PROPERTY_TYPE", prop);
		const boostPerProperty = boost[prop] ?? 1;
		if (boostPerProperty <= 0) throw createError("INVALID_BOOST_VALUE", boostPerProperty);
		const tokenLength = tokens.length;
		const searchResults = new Array(tokenLength);
		const searchTfs = new Array(tokenLength);
		const postingsCounts = new Array(tokenLength);
		const frozen = getFrozenSegments(index, prop) !== void 0;
		let hasEmptyToken = false;
		for (let i = 0; i < tokenLength; i++) {
			const tfs = frozen ? {} : void 0;
			const searchResult = findWords(index, prop, tree.node, tokens[i], exact, tolerance, tfs);
			searchResults[i] = searchResult;
			searchTfs[i] = tfs;
			let postingsCount = 0;
			for (const word in searchResult) postingsCount += searchResult[word].length;
			if (!postingsCount) {
				hasEmptyToken = true;
				break;
			}
			postingsCounts[i] = postingsCount;
		}
		if (hasEmptyToken) continue;
		const tokenOrder = Array.from(tokens.keys()).sort((a, b) => postingsCounts[a] - postingsCounts[b]);
		let propertyIntersection;
		for (let i = 0; i < tokenLength; i++) {
			propertyIntersection = collectFindResultIds(searchResults[tokenOrder[i]], propertyIntersection);
			if (!propertyIntersection.size) break;
		}
		if (!propertyIntersection || !propertyIntersection.size) continue;
		matchingProperties.push(prop);
		matchingSearchResults.push(searchResults);
		matchingSearchTfs.push(searchTfs);
		for (const id of propertyIntersection) if (!whereFiltersIDs || whereFiltersIDs.has(id)) candidateIds.add(id);
	}
	if (!candidateIds.size) return [];
	const accumulator = getScoreAccumulator(index);
	const matchingPropertiesLength = matchingProperties.length;
	for (let p = 0; p < matchingPropertiesLength; p++) {
		const prop = matchingProperties[p];
		const searchResults = matchingSearchResults[p];
		const searchTfs = matchingSearchTfs[p];
		const boostPerProperty = boost[prop] ?? 1;
		const tokenLength = tokens.length;
		for (let i = 0; i < tokenLength; i++) {
			const token = tokens[i];
			const searchResult = searchResults[i];
			const tfs = searchTfs[i];
			const words = Object.keys(searchResult);
			for (let j = 0; j < words.length; j++) {
				const word = words[j];
				scoreTermIds(index, prop, word, searchResult[word], docsCount, relevance, accumulator, boostPerProperty * (word === token ? 1 : expansionDemotion(stats, prop, token, word, searchResult, docsCount)), candidateIds, false, tfs?.[word]);
			}
		}
	}
	if (topK) return selectTopK(accumulator, topK);
	return sortByScoreDescending(getAccumulatedScores(accumulator));
}
function search$1(index, term, tokenizer, language, propertiesToSearch, exact, tolerance, boost, relevance, docsCount, whereFiltersIDs, threshold = 0, prefix = true, topK) {
	const stats = getIndexCorpusStatistics(index);
	if (stats) docsCount = stats.docsCount;
	const tokens = uniqueTokens(tokenizer.tokenize(term, language));
	const keywordsCount = tokens.length || 1;
	if (!tokens.length && !term) tokens.push("");
	const radixExact = term ? exact || !prefix && !tolerance : false;
	if (!threshold && tokens.length > 1) return searchThresholdZero(index, tokens, propertiesToSearch, radixExact, tolerance, boost, relevance, docsCount, whereFiltersIDs, topK);
	const trackKeywordMatches = threshold !== 1 && !(threshold === 0 && keywordsCount === 1);
	const tokenFoundMap = /* @__PURE__ */ new Map();
	const accumulator = getScoreAccumulator(index);
	for (const prop of propertiesToSearch) {
		if (!(prop in index.indexes)) continue;
		const tree = index.indexes[prop];
		const { type } = tree;
		if (type !== "Radix") throw createError("WRONG_SEARCH_PROPERTY_TYPE", prop);
		const boostPerProperty = boost[prop] ?? 1;
		if (boostPerProperty <= 0) throw createError("INVALID_BOOST_VALUE", boostPerProperty);
		if (trackKeywordMatches) startPropertyMatches(accumulator);
		const tokenLength = tokens.length;
		const frozen = getFrozenSegments(index, prop) !== void 0;
		for (let i = 0; i < tokenLength; i++) {
			const token = tokens[i];
			const tfs = frozen ? {} : void 0;
			const searchResult = findWords(index, prop, tree.node, token, radixExact, tolerance, tfs);
			const termsFound = Object.keys(searchResult);
			if (termsFound.length > 0) tokenFoundMap.set(token, true);
			const termsFoundLength = termsFound.length;
			for (let j = 0; j < termsFoundLength; j++) {
				const word = termsFound[j];
				const ids = searchResult[word];
				scoreTermIds(index, prop, word, ids, docsCount, relevance, accumulator, boostPerProperty * (word === token ? 1 : expansionDemotion(stats, prop, token, word, searchResult, docsCount)), whereFiltersIDs, trackKeywordMatches, tfs?.[word]);
			}
		}
		if (trackKeywordMatches) markFullMatches(accumulator, keywordsCount);
	}
	if (topK && (threshold === 1 || threshold === 0 && keywordsCount === 1)) return selectTopK(accumulator, topK);
	const results = sortByScoreDescending(getAccumulatedScores(accumulator));
	const { fullMatchMarks, stamp } = accumulator;
	if (results.length === 0) return [];
	if (threshold === 1) return results;
	if (threshold === 0) {
		if (keywordsCount === 1) return results;
		for (const token of tokens) if (!tokenFoundMap.get(token)) return [];
		return results.filter(([id]) => fullMatchMarks?.[id] === stamp);
	}
	const fullMatches = [];
	const remainingResults = [];
	const resultsLength = results.length;
	for (let i = 0; i < resultsLength; i++) {
		const result = results[i];
		if (fullMatchMarks?.[result[0]] === stamp) fullMatches.push(result);
		else remainingResults.push(result);
	}
	if (fullMatches.length > 0) {
		const additionalResults = Math.ceil(remainingResults.length * threshold);
		return [...fullMatches, ...remainingResults.slice(0, additionalResults)];
	}
	return results;
}
function searchByWhereClause(index, tokenizer, filters, language) {
	if ("and" in filters && filters.and && Array.isArray(filters.and)) {
		const andFilters = filters.and;
		if (andFilters.length === 0) return /* @__PURE__ */ new Set();
		return setIntersection(...andFilters.map((filter) => searchByWhereClause(index, tokenizer, filter, language)));
	}
	if ("or" in filters && filters.or && Array.isArray(filters.or)) {
		const orFilters = filters.or;
		if (orFilters.length === 0) return /* @__PURE__ */ new Set();
		const union = searchByWhereClause(index, tokenizer, orFilters[0], language);
		for (let i = 1; i < orFilters.length; i++) {
			const result = searchByWhereClause(index, tokenizer, orFilters[i], language);
			for (const id of result) union.add(id);
		}
		return union;
	}
	if ("not" in filters && filters.not) {
		const notResult = searchByWhereClause(index, tokenizer, filters.not, language);
		const result = /* @__PURE__ */ new Set();
		const docsCount = index.sharedInternalDocumentStore.internalIdToId.length;
		for (let i = 1; i <= docsCount; i++) if (!notResult.has(i)) result.add(i);
		return result;
	}
	const filterKeys = Object.keys(filters);
	const filterKeysLength = filterKeys.length;
	const filtersMap = {};
	for (let i = filterKeysLength - 1; i >= 0; i--) filtersMap[filterKeys[i]] = void 0;
	let isSharedSet = false;
	for (const param of filterKeys) {
		const operation = filters[param];
		if (typeof index.indexes[param] === "undefined") throw createError("UNKNOWN_FILTER_PROPERTY", param);
		const { node, type, isArray } = index.indexes[param];
		if (type === "Bool") {
			const idx = node;
			filtersMap[param] = operation ? idx.true : idx.false;
			isSharedSet = true;
			continue;
		}
		if (type === "BKD") {
			let reqOperation;
			if ("radius" in operation) reqOperation = "radius";
			else if ("polygon" in operation) reqOperation = "polygon";
			else throw new Error(`Invalid operation ${operation}`);
			if (reqOperation === "radius") {
				const { value, coordinates, unit = "m", inside = true, highPrecision = false } = operation[reqOperation];
				const distanceInMeters = convertDistanceToMeters(value, unit);
				filtersMap[param] = addGeoResult(void 0, node.searchByRadius(coordinates, distanceInMeters, inside, void 0, highPrecision));
			} else {
				const { coordinates, inside = true, highPrecision = false } = operation[reqOperation];
				filtersMap[param] = addGeoResult(void 0, node.searchByPolygon(coordinates, inside, void 0, highPrecision));
			}
			isSharedSet = false;
			continue;
		}
		if (type === "Radix" && (typeof operation === "string" || Array.isArray(operation))) {
			let filteredIDs;
			for (const raw of [operation].flat()) {
				const term = tokenizer.tokenize(raw, language, param);
				for (const t of term) {
					const filteredIDsResults = findWords(index, param, node, t, true, 0);
					filteredIDs = addFindResult(filteredIDs, filteredIDsResults);
				}
			}
			filtersMap[param] = filteredIDs;
			isSharedSet = false;
			continue;
		}
		const operationKeys = Object.keys(operation);
		if (operationKeys.length > 1) throw createError("INVALID_FILTER_OPERATION", operationKeys.length);
		if (type === "Flat") {
			filtersMap[param] = isArray ? node.filterArrSet(operation) : node.filterSet(operation);
			isSharedSet = true;
			continue;
		}
		if (type === "AVL") {
			const operationOpt = operationKeys[0];
			const operationValue = operation[operationOpt];
			let filteredIDs;
			isSharedSet = false;
			switch (operationOpt) {
				case "gt":
					filteredIDs = node.greaterThan(operationValue, false);
					break;
				case "gte":
					filteredIDs = node.greaterThan(operationValue, true);
					break;
				case "lt":
					filteredIDs = node.lessThan(operationValue, false);
					break;
				case "lte":
					filteredIDs = node.lessThan(operationValue, true);
					break;
				case "eq":
					filteredIDs = node.find(operationValue) ?? /* @__PURE__ */ new Set();
					isSharedSet = true;
					break;
				case "between": {
					const [min, max] = operationValue;
					filteredIDs = node.rangeSearch(min, max);
					break;
				}
				default: throw createError("INVALID_FILTER_OPERATION", operationOpt);
			}
			filtersMap[param] = filteredIDs;
		}
	}
	const sets = Object.values(filtersMap);
	for (let i = 0; i < sets.length; i++) if (sets[i] === void 0) sets[i] = /* @__PURE__ */ new Set();
	if (sets.length === 1) return isSharedSet ? new Set(sets[0]) : sets[0];
	return setIntersection(...sets);
}
function getSearchableProperties(index) {
	return index.searchableProperties;
}
function getSearchablePropertiesWithTypes(index) {
	return index.searchablePropertiesWithTypes;
}
function deserializeIndexEntry(rawIndex) {
	const { node, type, isArray } = rawIndex;
	switch (type) {
		case "Radix": return {
			type: "Radix",
			node: RadixTree.fromJSON(node),
			isArray
		};
		case "Flat": return {
			type: "Flat",
			node: FlatTree.fromJSON(node),
			isArray
		};
		case "AVL": return {
			type: "AVL",
			node: AVLTree.fromJSON(node),
			isArray
		};
		case "BKD": return {
			type: "BKD",
			node: BKDTree.fromJSON(node),
			isArray
		};
		case "Bool": return {
			type: "Bool",
			node: BoolNode.fromJSON(node),
			isArray
		};
		default: return rawIndex;
	}
}
function load$3(sharedInternalDocumentStore, raw, indexesConfig) {
	const { indexes: rawIndexes, vectorIndexes: rawVectorIndexes, searchableProperties, searchablePropertiesWithTypes, frequencies, tokenOccurrences, avgFieldLength, fieldLengths } = raw;
	const { unstoredValues, unstoredTerms } = deserializeUnstored(raw);
	const frozen = deserializeFrozen(raw);
	const indexes = {};
	const vectorIndexes = {};
	for (const prop of Object.keys(rawIndexes)) indexes[prop] = deserializeIndexEntry(rawIndexes[prop]);
	for (const idx of Object.keys(rawVectorIndexes)) vectorIndexes[idx] = {
		type: "Vector",
		isArray: false,
		node: deserializeVectorIndex(idx, rawVectorIndexes[idx], indexesConfig)
	};
	return {
		sharedInternalDocumentStore,
		indexes,
		vectorIndexes,
		searchableProperties,
		searchablePropertiesWithTypes,
		frequencies,
		tokenOccurrences,
		avgFieldLength,
		fieldLengths,
		unstoredValues,
		unstoredTerms,
		...frozen ? { frozen } : {}
	};
}
async function loadAsync$1(sharedInternalDocumentStore, raw, indexesConfig) {
	const { indexes: rawIndexes, vectorIndexes: rawVectorIndexes, searchableProperties, searchablePropertiesWithTypes, frequencies, tokenOccurrences, avgFieldLength, fieldLengths } = raw;
	const { unstoredValues, unstoredTerms } = deserializeUnstored(raw);
	const frozen = deserializeFrozen(raw);
	const indexes = {};
	const vectorIndexes = {};
	const props = Object.keys(rawIndexes);
	const vectorProps = Object.keys(rawVectorIndexes);
	for (let i = 0; i < props.length; i++) {
		const prop = props[i];
		indexes[prop] = deserializeIndexEntry(rawIndexes[prop]);
		if (i < props.length - 1 || vectorProps.length > 0) await yieldToEventLoop();
	}
	for (let i = 0; i < vectorProps.length; i++) {
		const idx = vectorProps[i];
		vectorIndexes[idx] = {
			type: "Vector",
			isArray: false,
			node: deserializeVectorIndex(idx, rawVectorIndexes[idx], indexesConfig)
		};
		if (i < vectorProps.length - 1) await yieldToEventLoop();
	}
	return {
		sharedInternalDocumentStore,
		indexes,
		vectorIndexes,
		searchableProperties,
		searchablePropertiesWithTypes,
		frequencies,
		tokenOccurrences,
		avgFieldLength,
		fieldLengths,
		unstoredValues,
		unstoredTerms,
		...frozen ? { frozen } : {}
	};
}
function save$3(index) {
	const { indexes, vectorIndexes, searchableProperties, searchablePropertiesWithTypes, frequencies, tokenOccurrences: _tokenOccurrences, avgFieldLength, fieldLengths, unstoredValues, unstoredTerms } = index;
	const dumpVectorIndexes = {};
	for (const idx of Object.keys(vectorIndexes)) dumpVectorIndexes[idx] = vectorIndexes[idx].node.toJSON();
	const savedIndexes = {};
	for (const name of Object.keys(indexes)) {
		const { type, node, isArray } = indexes[name];
		if (type === "Flat" || type === "Radix" || type === "AVL" || type === "BKD" || type === "Bool") savedIndexes[name] = {
			type,
			node: node.toJSON(),
			isArray
		};
		else {
			savedIndexes[name] = indexes[name];
			savedIndexes[name].node = savedIndexes[name].node.toJSON();
		}
	}
	return {
		indexes: savedIndexes,
		vectorIndexes: dumpVectorIndexes,
		searchableProperties,
		searchablePropertiesWithTypes,
		frequencies,
		tokenOccurrences: {},
		avgFieldLength,
		fieldLengths,
		unstoredValues: unstoredValues ?? {},
		unstoredTerms: serializeUnstoredTerms(unstoredTerms ?? {}),
		...index.frozen && Object.keys(index.frozen).length > 0 ? { frozen: serializeFrozen(index.frozen) } : {}
	};
}
function serializeFrozen(frozen) {
	const serialized = {};
	for (const prop of Object.keys(frozen)) serialized[prop] = frozen[prop].map(serializeFrozenSegment);
	return serialized;
}
function deserializeFrozen(raw) {
	const rawFrozen = raw.frozen;
	if (!rawFrozen) return;
	const frozen = {};
	for (const prop of Object.keys(rawFrozen)) frozen[prop] = rawFrozen[prop].map(deserializeFrozenSegment);
	return frozen;
}
/**
* Freezes the mutable tail of every string property: its radix tree postings and term frequencies become a frozen
* segment, and the tail starts over empty. With `merge`, the new segment also takes in every existing segment of
* the property, leaving one segment without tombstones; otherwise it is added after them, unless that would make
* more than MAX_FROZEN_SEGMENTS. Scores do not change: frozen postings are read in the order the mutable index
* held them, with the same term frequencies.
*/
function freezeIndex(index, merge) {
	for (const prop of Object.keys(index.indexes)) {
		const entry = index.indexes[prop];
		if (entry.type !== "Radix") continue;
		const tree = entry.node;
		const frequencies = index.frequencies[prop] ?? {};
		const fieldLengths = index.fieldLengths[prop] ?? {};
		const segments = index.frozen?.[prop] ?? [];
		const documents = [];
		let sorted = true;
		for (const key of Object.keys(frequencies)) {
			const id = +key;
			if (frequencies[id] !== void 0) {
				if (documents.length > 0 && id < documents[documents.length - 1]) sorted = false;
				documents.push(id);
			}
		}
		if (!sorted) documents.sort((a, b) => a - b);
		const hasTail = documents.length > 0 || tree.postings.size > 0;
		const needsMerge = segments.length > 1 || segments.some((segment) => segment.deleted > 0);
		if (!hasTail && !(merge && needsMerge)) continue;
		const tail = {
			postings: tree.postings,
			tf: (id, term) => frequencies[id]?.[term] ?? 0,
			documents
		};
		let next;
		if (merge || segments.length + 1 > 8) next = [mergeSegments(segments, hasTail ? tail : void 0, fieldLengths)];
		else next = [...segments, mergeSegments([], tail, fieldLengths)];
		index.frozen ??= {};
		index.frozen[prop] = next.filter((segment) => segment.docCount > 0 || segment.terms.length > 0);
		index.indexes[prop] = {
			type: "Radix",
			node: new RadixTree(),
			isArray: entry.isArray
		};
		index.frequencies[prop] = {};
		if (index.unstoredTerms?.[prop]) delete index.unstoredTerms[prop];
	}
}
function serializeUnstoredTerms(unstoredTerms) {
	const serialized = {};
	for (const prop of Object.keys(unstoredTerms)) {
		const { terms, docs } = unstoredTerms[prop];
		const serializedDocs = {};
		for (const internalId of Object.keys(docs)) serializedDocs[internalId] = Array.from(docs[internalId]);
		serialized[prop] = {
			terms,
			docs: serializedDocs
		};
	}
	return serialized;
}
function deserializeUnstored(raw) {
	const { unstoredValues, unstoredTerms: rawUnstoredTerms } = raw;
	const unstoredTerms = {};
	for (const prop of Object.keys(rawUnstoredTerms ?? {})) {
		const { terms, docs: rawDocs } = rawUnstoredTerms[prop];
		const termIds = /* @__PURE__ */ new Map();
		for (let i = 0; i < terms.length; i++) termIds.set(terms[i], i);
		const docs = {};
		for (const internalId of Object.keys(rawDocs)) docs[internalId] = Uint32Array.from(rawDocs[internalId]);
		unstoredTerms[prop] = {
			terms,
			termIds,
			docs
		};
	}
	return {
		unstoredValues: unstoredValues ?? {},
		unstoredTerms
	};
}
function getTermDocumentFrequency(index, prop, term) {
	const stats = getIndexCorpusStatistics(index);
	if (stats) return stats.documentFrequency(prop, term);
	const treeIndex = index.indexes[prop];
	if (treeIndex?.type === "Radix") {
		let df = treeIndex.node.getDocumentFrequency(term);
		const segments = getFrozenSegments(index, prop);
		if (segments) for (let i = 0; i < segments.length; i++) {
			const ordinal = termOrdinal(segments[i], term);
			if (ordinal !== -1) df += liveDocumentFrequency(segments[i], ordinal);
		}
		return df;
	}
	const stored = index.tokenOccurrences[prop]?.[term];
	return typeof stored === "number" ? stored : 0;
}
function createIndex() {
	return {
		create: create$3,
		insert: insert$1,
		remove: remove$1,
		removeUnstored,
		insertDocumentScoreParameters,
		insertTokenScoreParameters,
		removeDocumentScoreParameters,
		removeTokenScoreParameters,
		calculateResultScores,
		search: search$1,
		supportsSuggestions: true,
		searchByWhereClause,
		getSearchableProperties,
		getSearchablePropertiesWithTypes,
		load: load$3,
		loadAsync: loadAsync$1,
		save: save$3
	};
}
function addGeoResult(set, ids) {
	if (!set) set = /* @__PURE__ */ new Set();
	const idsLength = ids.length;
	for (let i = 0; i < idsLength; i++) {
		const entry = ids[i].docIDs;
		const idsLength = entry.length;
		for (let j = 0; j < idsLength; j++) set.add(entry[j]);
	}
	return set;
}
function createGeoTokenScores(ids, centerPoint, highPrecision = false) {
	const distanceFn = highPrecision ? BKDTree.vincentyDistance : BKDTree.haversineDistance;
	const results = [];
	const distances = [];
	for (const { point } of ids) distances.push(distanceFn(centerPoint, point));
	const maxDistance = Math.max(...distances);
	let index = 0;
	for (const { docIDs } of ids) {
		const score = maxDistance - distances[index] + 1;
		for (const docID of docIDs) results.push([docID, score]);
		index++;
	}
	results.sort((a, b) => b[1] - a[1]);
	return results;
}
function isGeosearchOnlyQuery(filters, index) {
	const filterKeys = Object.keys(filters);
	if (filterKeys.length !== 1) return { isGeoOnly: false };
	const param = filterKeys[0];
	const operation = filters[param];
	if (typeof index.indexes[param] === "undefined") return { isGeoOnly: false };
	const { type } = index.indexes[param];
	if (type === "BKD" && operation && ("radius" in operation || "polygon" in operation)) return {
		isGeoOnly: true,
		geoProperty: param,
		geoOperation: operation
	};
	return { isGeoOnly: false };
}
function searchByGeoWhereClause(index, filters) {
	const indexTyped = index;
	const geoInfo = isGeosearchOnlyQuery(filters, indexTyped);
	if (!geoInfo.isGeoOnly || !geoInfo.geoProperty || !geoInfo.geoOperation) return null;
	const { node } = indexTyped.indexes[geoInfo.geoProperty];
	const operation = geoInfo.geoOperation;
	const bkdNode = node;
	let results;
	if ("radius" in operation) {
		const { value, coordinates, unit = "m", inside = true, highPrecision = false } = operation.radius;
		const centerPoint = coordinates;
		const distanceInMeters = convertDistanceToMeters(value, unit);
		results = bkdNode.searchByRadius(centerPoint, distanceInMeters, inside, "asc", highPrecision);
		return createGeoTokenScores(results, centerPoint, highPrecision);
	} else if ("polygon" in operation) {
		const { coordinates, inside = true, highPrecision = false } = operation.polygon;
		results = bkdNode.searchByPolygon(coordinates, inside, "asc", highPrecision);
		const centroid = BKDTree.calculatePolygonCentroid(coordinates);
		return createGeoTokenScores(results, centroid, highPrecision);
	}
	return null;
}
function addFindResult(set, filteredIDsResults) {
	if (!set) set = /* @__PURE__ */ new Set();
	const keys = Object.keys(filteredIDsResults);
	const keysLength = keys.length;
	for (let i = 0; i < keysLength; i++) {
		const ids = filteredIDsResults[keys[i]];
		const idsLength = ids.length;
		for (let j = 0; j < idsLength; j++) set.add(ids[j]);
	}
	return set;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/pinning.js
function create$2(sharedInternalDocumentStore) {
	return {
		sharedInternalDocumentStore,
		rules: /* @__PURE__ */ new Map()
	};
}
function addRule(store, rule) {
	if (store.rules.has(rule.id)) throw new Error(`PINNING_RULE_ALREADY_EXISTS: A pinning rule with id "${rule.id}" already exists. Use updateRule to modify it.`);
	store.rules.set(rule.id, rule);
}
function updateRule(store, rule) {
	if (!store.rules.has(rule.id)) throw new Error(`PINNING_RULE_NOT_FOUND: Cannot update pinning rule with id "${rule.id}" because it does not exist. Use addRule to create it.`);
	store.rules.set(rule.id, rule);
}
function removeRule(store, ruleId) {
	return store.rules.delete(ruleId);
}
function getRule(store, ruleId) {
	return store.rules.get(ruleId);
}
function getAllRules(store) {
	return Array.from(store.rules.values());
}
function matchesCondition(term, condition) {
	const normalizedTerm = term.toLowerCase().trim();
	const normalizedPattern = condition.pattern.toLowerCase().trim();
	switch (condition.anchoring) {
		case "is": return normalizedTerm === normalizedPattern;
		case "starts_with": return normalizedTerm.startsWith(normalizedPattern);
		case "contains": return normalizedTerm.includes(normalizedPattern);
		default: return false;
	}
}
function matchesRule(term, rule) {
	if (!term) return false;
	return rule.conditions.every((condition) => matchesCondition(term, condition));
}
function getMatchingRules(store, term) {
	if (!term) return [];
	const matchingRules = [];
	for (const rule of store.rules.values()) if (matchesRule(term, rule)) matchingRules.push(rule);
	return matchingRules;
}
function load$2(sharedInternalDocumentStore, raw) {
	return {
		sharedInternalDocumentStore,
		rules: new Map(raw?.rules ?? [])
	};
}
function save$2(store) {
	return { rules: Array.from(store.rules.entries()) };
}
function createPinning() {
	return {
		create: create$2,
		addRule,
		updateRule,
		removeRule,
		getRule,
		getAllRules,
		getMatchingRules,
		load: load$2,
		save: save$2
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/plugins.js
var AVAILABLE_PLUGIN_HOOKS = [
	"beforeInsert",
	"afterInsert",
	"beforeRemove",
	"afterRemove",
	"beforeUpdate",
	"afterUpdate",
	"beforeUpsert",
	"afterUpsert",
	"beforeSearch",
	"afterSearch",
	"beforeInsertMultiple",
	"afterInsertMultiple",
	"beforeRemoveMultiple",
	"afterRemoveMultiple",
	"beforeUpdateMultiple",
	"afterUpdateMultiple",
	"beforeUpsertMultiple",
	"afterUpsertMultiple",
	"beforeLoad",
	"afterLoad",
	"afterCreate"
];
function getAllPluginsByHook(zbsearch, hook) {
	const pluginsToRun = [];
	const pluginsLength = zbsearch.plugins?.length;
	if (!pluginsLength) return pluginsToRun;
	for (let i = 0; i < pluginsLength; i++) try {
		const plugin = zbsearch.plugins[i];
		if (typeof plugin[hook] === "function") pluginsToRun.push(plugin[hook]);
	} catch (error) {
		console.error("Caught error in getAllPluginsByHook:", error);
		throw createError("PLUGIN_CRASHED");
	}
	return pluginsToRun;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/sorter.js
function addSortablePropertyToSorter(sorter, path, type) {
	if (!sorter.enabled || (sorter.unsortableProperties ?? []).includes(path)) return;
	switch (type) {
		case "boolean":
		case "number":
		case "string":
			sorter.sortableProperties.push(path);
			sorter.sortablePropertiesWithTypes[path] = type;
			sorter.sorts[path] = {
				docs: /* @__PURE__ */ new Map(),
				orderedDocsToRemove: /* @__PURE__ */ new Map(),
				orderedDocs: [],
				type
			};
			break;
		default: return;
	}
}
function innerCreate(zbsearch, sharedInternalDocumentStore, schema, sortableDeniedProperties, prefix) {
	const sorter = {
		language: zbsearch.tokenizer.language,
		sharedInternalDocumentStore,
		enabled: true,
		isSorted: true,
		sortableProperties: [],
		sortablePropertiesWithTypes: {},
		sorts: {},
		unsortableProperties: sortableDeniedProperties
	};
	for (const [prop, type] of Object.entries(schema)) {
		const path = `${prefix}${prefix ? "." : ""}${prop}`;
		if (sortableDeniedProperties.includes(path)) continue;
		if (typeof type === "object" && !Array.isArray(type)) {
			const ret = innerCreate(zbsearch, sharedInternalDocumentStore, type, sortableDeniedProperties, path);
			safeArrayPush(sorter.sortableProperties, ret.sortableProperties);
			sorter.sorts = {
				...sorter.sorts,
				...ret.sorts
			};
			sorter.sortablePropertiesWithTypes = {
				...sorter.sortablePropertiesWithTypes,
				...ret.sortablePropertiesWithTypes
			};
			continue;
		}
		if (isVectorType(type)) continue;
		switch (type) {
			case "boolean":
			case "number":
			case "string":
				addSortablePropertyToSorter(sorter, path, type);
				break;
			case "geopoint":
			case "enum": continue;
			case "enum[]":
			case "boolean[]":
			case "number[]":
			case "string[]": continue;
			default: throw createError("INVALID_SORT_SCHEMA_TYPE", Array.isArray(type) ? "array" : type, path);
		}
	}
	return sorter;
}
function create$1(zbsearch, sharedInternalDocumentStore, schema, config) {
	if (!(config?.enabled !== false)) return { disabled: true };
	return innerCreate(zbsearch, sharedInternalDocumentStore, schema, (config || {}).unsortableProperties || [], "");
}
function insert(sorter, prop, id, value) {
	if (!sorter.enabled) return;
	sorter.isSorted = false;
	const internalId = getInternalDocumentId(sorter.sharedInternalDocumentStore, id);
	const s = sorter.sorts[prop];
	s.docs.set(internalId, s.orderedDocs.length);
	s.orderedDocs.push([internalId, value]);
	compactIfMostlyStale(sorter, prop);
}
var MIN_STALE_ENTRIES_TO_COMPACT = 1024;
function compactIfMostlyStale(sorter, prop) {
	const s = sorter.sorts[prop];
	const stale = s.orderedDocs.length - s.docs.size;
	if (stale > MIN_STALE_ENTRIES_TO_COMPACT && stale > s.docs.size) ensureOrderedDocsAreDeletedByProperty(sorter, prop);
}
function ensureIsSorted(sorter) {
	if (sorter.isSorted || !sorter.enabled) return;
	const properties = Object.keys(sorter.sorts);
	for (const prop of properties) ensurePropertyIsSorted(sorter, prop);
	sorter.isSorted = true;
}
function numberSort(value, d) {
	return value[1] - d[1];
}
function booleanSort(value, d) {
	return d[1] ? -1 : 1;
}
function ensurePropertyIsSorted(sorter, prop) {
	ensureOrderedDocsAreDeletedByProperty(sorter, prop);
	const s = sorter.sorts[prop];
	let predicate;
	switch (s.type) {
		case "string": {
			const locale = getLocale(sorter.language);
			const compare = typeof Intl === "undefined" ? (a, b) => a.localeCompare(b, locale) : new Intl.Collator(locale).compare;
			predicate = (value, d) => compare(value[1], d[1]);
			break;
		}
		case "number":
			predicate = numberSort.bind(null);
			break;
		case "boolean": predicate = booleanSort.bind(null);
	}
	s.orderedDocs.sort(predicate);
	const orderedDocsLength = s.orderedDocs.length;
	for (let i = 0; i < orderedDocsLength; i++) {
		const docId = s.orderedDocs[i][0];
		s.docs.set(docId, i);
	}
}
function ensureOrderedDocsAreDeleted(sorter) {
	const properties = Object.keys(sorter.sorts);
	for (const prop of properties) ensureOrderedDocsAreDeletedByProperty(sorter, prop);
}
function ensureOrderedDocsAreDeletedByProperty(sorter, prop) {
	const s = sorter.sorts[prop];
	if (!s.orderedDocsToRemove.size) return;
	const { docs, orderedDocsToRemove } = s;
	s.orderedDocs = s.orderedDocs.filter((doc, i) => !orderedDocsToRemove.has(doc[0]) || docs.get(doc[0]) === i);
	s.orderedDocsToRemove.clear();
}
function remove(sorter, prop, id) {
	if (!sorter.enabled) return;
	const s = sorter.sorts[prop];
	const internalId = getInternalDocumentId(sorter.sharedInternalDocumentStore, id);
	if (s.docs.get(internalId) === void 0) return;
	s.docs.delete(internalId);
	s.orderedDocsToRemove.set(internalId, true);
	compactIfMostlyStale(sorter, prop);
}
var PACKED_SORT_INDEX_FACTOR = 2 ** 21;
var MAX_PACKED_SORT_LENGTH = PACKED_SORT_INDEX_FACTOR;
function sortByPackedPositions(sorter, s, docIds, isDesc) {
	const docIdsLength = docIds.length;
	const keys = new Float64Array(docIdsLength);
	const unindexed = [];
	let indexedCount = 0;
	for (let i = 0; i < docIdsLength; i++) {
		const position = s.docs.get(getInternalDocumentId(sorter.sharedInternalDocumentStore, docIds[i][0]));
		if (position === void 0) unindexed.push(docIds[i]);
		else keys[indexedCount++] = (isDesc ? -position : position) * PACKED_SORT_INDEX_FACTOR + i;
	}
	const sortedKeys = keys.subarray(0, indexedCount).sort();
	const sorted = new Array(docIdsLength);
	for (let i = 0; i < indexedCount; i++) {
		const key = sortedKeys[i];
		sorted[i] = docIds[key - Math.floor(key / PACKED_SORT_INDEX_FACTOR) * PACKED_SORT_INDEX_FACTOR];
	}
	const unindexedLength = unindexed.length;
	for (let i = 0; i < unindexedLength; i++) sorted[indexedCount + i] = unindexed[i];
	for (let i = 0; i < docIdsLength; i++) docIds[i] = sorted[i];
	return docIds;
}
function sortBy(sorter, docIds, by) {
	if (!sorter.enabled) throw createError("SORT_DISABLED");
	const property = by.property;
	const isDesc = by.order === "DESC";
	const s = sorter.sorts[property];
	if (!s) throw createError("UNABLE_TO_SORT_ON_UNKNOWN_FIELD", property, sorter.sortableProperties.join(", "));
	ensureOrderedDocsAreDeletedByProperty(sorter, property);
	ensureIsSorted(sorter);
	if (docIds.length <= MAX_PACKED_SORT_LENGTH) return sortByPackedPositions(sorter, s, docIds, isDesc);
	docIds.sort((a, b) => {
		const indexOfA = s.docs.get(getInternalDocumentId(sorter.sharedInternalDocumentStore, a[0]));
		const indexOfB = s.docs.get(getInternalDocumentId(sorter.sharedInternalDocumentStore, b[0]));
		const isAIndexed = typeof indexOfA !== "undefined";
		const isBIndexed = typeof indexOfB !== "undefined";
		if (!isAIndexed && !isBIndexed) return 0;
		if (!isAIndexed) return 1;
		if (!isBIndexed) return -1;
		return isDesc ? indexOfB - indexOfA : indexOfA - indexOfB;
	});
	return docIds;
}
function getSortableProperties(sorter) {
	if (!sorter.enabled) return [];
	return sorter.sortableProperties;
}
function getSortablePropertiesWithTypes(sorter) {
	if (!sorter.enabled) return {};
	return sorter.sortablePropertiesWithTypes;
}
function load$1(sharedInternalDocumentStore, raw) {
	const rawDocument = raw;
	if (!rawDocument.enabled) return { enabled: false };
	const sorts = Object.keys(rawDocument.sorts).reduce((acc, prop) => {
		const { docs, orderedDocs, type } = rawDocument.sorts[prop];
		acc[prop] = {
			docs: new Map(Object.entries(docs).map(([k, v]) => [+k, v])),
			orderedDocsToRemove: /* @__PURE__ */ new Map(),
			orderedDocs,
			type
		};
		return acc;
	}, {});
	return {
		sharedInternalDocumentStore,
		language: rawDocument.language,
		sortableProperties: rawDocument.sortableProperties,
		sortablePropertiesWithTypes: rawDocument.sortablePropertiesWithTypes,
		sorts,
		enabled: true,
		isSorted: rawDocument.isSorted,
		unsortableProperties: rawDocument.unsortableProperties ?? []
	};
}
async function loadAsync(sharedInternalDocumentStore, raw) {
	const rawDocument = raw;
	if (!rawDocument.enabled) return { enabled: false };
	const sorts = {};
	const props = Object.keys(rawDocument.sorts);
	for (let i = 0; i < props.length; i++) {
		const prop = props[i];
		const { docs, orderedDocs, type } = rawDocument.sorts[prop];
		sorts[prop] = {
			docs: new Map(Object.entries(docs).map(([k, v]) => [+k, v])),
			orderedDocsToRemove: /* @__PURE__ */ new Map(),
			orderedDocs,
			type
		};
		if (i < props.length - 1) await yieldToEventLoop();
	}
	return {
		sharedInternalDocumentStore,
		language: rawDocument.language,
		sortableProperties: rawDocument.sortableProperties,
		sortablePropertiesWithTypes: rawDocument.sortablePropertiesWithTypes,
		sorts,
		enabled: true,
		isSorted: rawDocument.isSorted,
		unsortableProperties: rawDocument.unsortableProperties ?? []
	};
}
function save$1(sorter) {
	if (!sorter.enabled) return { enabled: false };
	ensureOrderedDocsAreDeleted(sorter);
	ensureIsSorted(sorter);
	const sorts = Object.keys(sorter.sorts).reduce((acc, prop) => {
		const { docs, orderedDocs, type } = sorter.sorts[prop];
		acc[prop] = {
			docs: Object.fromEntries(docs.entries()),
			orderedDocs,
			type
		};
		return acc;
	}, {});
	return {
		language: sorter.language,
		sortableProperties: sorter.sortableProperties,
		sortablePropertiesWithTypes: sorter.sortablePropertiesWithTypes,
		sorts,
		enabled: sorter.enabled,
		isSorted: sorter.isSorted,
		unsortableProperties: sorter.unsortableProperties ?? []
	};
}
function createSorter() {
	return {
		create: create$1,
		insert,
		remove,
		save: save$1,
		load: load$1,
		loadAsync,
		sortBy,
		getSortableProperties,
		getSortablePropertiesWithTypes
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/store.js
var LEGACY_STORE_SETTINGS = {
	exclude: [],
	vectors: true
};
var STORE_CACHE_KEY = "store";
function resolveStoreConfig(config) {
	if (config === void 0 || config === null) return {
		exclude: [],
		vectors: false
	};
	if (typeof config !== "object" || Array.isArray(config)) throw createError("INVALID_STORE_CONFIG", "expected an object");
	const { exclude = [], vectors = false } = config;
	if (!Array.isArray(exclude) || exclude.some((path) => typeof path !== "string" || path.length === 0)) throw createError("INVALID_STORE_CONFIG", "\"exclude\" must be an array of non-empty property paths");
	const unsafe = exclude.find((path) => path.split(".").includes("__proto__"));
	if (unsafe !== void 0) throw createError("INVALID_STORE_CONFIG", `"exclude" cannot name a "__proto__" property (in "${unsafe}")`);
	if (typeof vectors !== "boolean") throw createError("INVALID_STORE_CONFIG", "\"vectors\" must be a boolean");
	return {
		exclude: Array.from(new Set(exclude)),
		vectors
	};
}
function getStoreSettings(zbsearch) {
	return zbsearch.store ?? LEGACY_STORE_SETTINGS;
}
function isUnderPath(prop, path) {
	return prop === path || prop.startsWith(`${path}.`);
}
/**
* Whether `store.exclude` leaves `prop` out of the documents store.
*/
function isExcludedFromStore(settings, prop) {
	return settings !== void 0 && settings.exclude.some((path) => isUnderPath(prop, path));
}
/**
* Throws if `settings` leaves a searchable, non-vector property of `indexData` out of the documents store while the
* index component cannot remove such values (it has no `removeUnstored`): removing those documents would leave
* their entries in the index. `create` and schema inference run the same check; this one covers loaded snapshots,
* whose store settings and inferred properties can differ from the ones given to `create`.
*/
function assertUnstoredPropertiesRemovable(zbsearch, indexData, settings, previousIdStore) {
	if (zbsearch.index.removeUnstored || settings === void 0 || settings.exclude.length === 0) return;
	const types = zbsearch.index.getSearchablePropertiesWithTypes(indexData);
	for (const [prop, type] of Object.entries(types)) if (!isVectorType(type) && isExcludedFromStore(settings, prop)) {
		zbsearch.internalDocumentIDStore.load(zbsearch, previousIdStore);
		throw createError("UNSTORED_PROPERTIES_NOT_SUPPORTED", prop);
	}
}
/**
* The `string` properties of `schema` that `store.exclude` leaves out of the documents store. They are not sortable:
* the sorter keeps its own copy of every sortable value, which would keep the excluded text in memory.
*/
function getExcludedStringProperties(settings, schema, prefix = "") {
	const properties = [];
	if (settings.exclude.length === 0) return properties;
	for (const [key, type] of Object.entries(schema)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (typeof type === "object" && type !== null && !Array.isArray(type)) properties.push(...getExcludedStringProperties(settings, type, path));
		else if (type === "string" && isExcludedFromStore(settings, path)) properties.push(path);
	}
	return properties;
}
function addPath(tree, path) {
	const keys = path.split(".");
	let node = tree;
	for (let i = 0; i < keys.length - 1; i++) {
		const key = keys[i];
		const child = Object.hasOwn(node, key) ? node[key] : void 0;
		if (child === true) return;
		let next = child;
		if (next === void 0) {
			next = Object.create(null);
			setOwnValue(node, key, next);
		}
		node = next;
	}
	setOwnValue(node, keys[keys.length - 1], true);
}
function getStoreLayout(zbsearch) {
	const cached = zbsearch.caches[STORE_CACHE_KEY];
	if (cached) return cached;
	const settings = getStoreSettings(zbsearch);
	const properties = zbsearch.index.getSearchableProperties(zbsearch.data.index);
	const types = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
	const excluded = /* @__PURE__ */ new Set();
	const unstored = /* @__PURE__ */ new Set();
	const omitted = [...settings.exclude];
	for (const prop of properties) if (isExcludedFromStore(settings, prop)) {
		excluded.add(prop);
		unstored.add(prop);
	} else if (!settings.vectors && isVectorType(types[prop])) {
		unstored.add(prop);
		omitted.push(prop);
	}
	let omit;
	if (omitted.length > 0) {
		omit = Object.create(null);
		for (const path of omitted.sort((a, b) => a.length - b.length)) addPath(omit, path);
	}
	const layout = {
		excluded,
		unstored,
		omit
	};
	zbsearch.caches[STORE_CACHE_KEY] = layout;
	return layout;
}
function isPlainObject(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function omitTree(doc, tree) {
	let descriptors;
	for (const key of Object.keys(tree)) {
		const own = Object.hasOwn(doc, key);
		if (!own && (key === "__proto__" || !(key in doc))) continue;
		const subtree = tree[key];
		if (subtree === true) {
			descriptors ??= Object.getOwnPropertyDescriptors(doc);
			if (own) delete descriptors[key];
			else setOwnValue(descriptors, key, placeholderProperty(void 0));
			continue;
		}
		const child = doc[key];
		if (!isPlainObject(child)) continue;
		const omittedChild = omitTree(child, subtree);
		if (omittedChild !== child) {
			descriptors ??= Object.getOwnPropertyDescriptors(doc);
			setOwnValue(descriptors, key, own ? {
				value: omittedChild,
				writable: true,
				enumerable: getPathValue(descriptors, key)?.enumerable ?? true,
				configurable: true
			} : placeholderProperty(omittedChild));
		}
	}
	return descriptors ? copyDocument(doc, descriptors) : doc;
}
/**
* Returns the document the documents store keeps: the document itself when nothing has to be left out, otherwise a
* copy without the unstored properties (the objects on the way to them are copied, keeping their prototype and their
* other own properties; the inserted document is never modified).
*/
function getStoredDocument(zbsearch, doc) {
	const { omit } = getStoreLayout(zbsearch);
	return omit ? omitTree(doc, omit) : doc;
}
/**
* Throws if the documents store does not keep `prop`: facets, groups and `distinctOn` read the stored documents.
* That is the case of any path `store.exclude` covers, searchable or not (`distinctOn` takes any path), and of vector
* properties unless `store.vectors` is set.
*/
function assertPropertyIsStored(zbsearch, prop, usage) {
	if (isExcludedFromStore(getStoreSettings(zbsearch), prop)) throw createError("PROPERTY_NOT_STORED", prop, usage);
	if (getStoreLayout(zbsearch).unstored.has(prop)) throw createError("VECTOR_NOT_STORED", prop, usage);
}
function getAtPath(doc, keys) {
	let value = doc;
	for (const key of keys) {
		if (!isPlainObject(value)) return;
		value = getPathValue(value, key);
	}
	return value;
}
/**
* Sets the vectors of the search hits: with `includeVectors`, the vectors that are not in the documents store are
* rebuilt from the vector index (normalized, as the index holds them); otherwise the vector properties in
* `vectorProperties` are set to `null`. The stored documents are never modified: hits that change get a copy that
* keeps the document's prototype and own properties (see `cloneWithValueAtPath`).
*/
function setHitsVectors(zbsearch, hits, includeVectors, vectorProperties) {
	const vectorIndexes = zbsearch.data.index.vectorIndexes;
	if (includeVectors) {
		const { unstored } = getStoreLayout(zbsearch);
		const properties = Object.keys(vectorIndexes).filter((prop) => unstored.has(prop));
		if (properties.length === 0) return;
		const paths = properties.map((prop) => prop.split("."));
		for (const hit of hits) {
			let doc = hit.document;
			if (doc == null) continue;
			let internalId;
			for (let i = 0; i < properties.length; i++) {
				if (getAtPath(doc, paths[i]) !== void 0) continue;
				internalId ??= getInternalDocumentId(zbsearch.internalDocumentIDStore, hit.id);
				const vector = vectorIndexes[properties[i]].node.getVector?.(internalId);
				if (vector) doc = cloneWithValueAtPath(doc, paths[i], Array.from(vector));
			}
			hit.document = doc;
		}
		return;
	}
	if (vectorProperties.length === 0) return;
	const paths = vectorProperties.map((prop) => prop.split("."));
	for (const hit of hits) {
		let doc = hit.document;
		if (doc == null) continue;
		for (const keys of paths) doc = cloneWithValueAtPath(doc, keys, null);
		hit.document = doc;
	}
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/tokenizer/diacritics.js
var DIACRITICS_CHARCODE_START = 192;
var DIACRITICS_CHARCODE_END = 383;
var CHARCODE_REPLACE_MAPPING = [
	65,
	65,
	65,
	65,
	65,
	65,
	65,
	67,
	69,
	69,
	69,
	69,
	73,
	73,
	73,
	73,
	69,
	78,
	79,
	79,
	79,
	79,
	79,
	null,
	79,
	85,
	85,
	85,
	85,
	89,
	80,
	115,
	97,
	97,
	97,
	97,
	97,
	97,
	97,
	99,
	101,
	101,
	101,
	101,
	105,
	105,
	105,
	105,
	101,
	110,
	111,
	111,
	111,
	111,
	111,
	null,
	111,
	117,
	117,
	117,
	117,
	121,
	112,
	121,
	65,
	97,
	65,
	97,
	65,
	97,
	67,
	99,
	67,
	99,
	67,
	99,
	67,
	99,
	68,
	100,
	68,
	100,
	69,
	101,
	69,
	101,
	69,
	101,
	69,
	101,
	69,
	101,
	71,
	103,
	71,
	103,
	71,
	103,
	71,
	103,
	72,
	104,
	72,
	104,
	73,
	105,
	73,
	105,
	73,
	105,
	73,
	105,
	73,
	105,
	73,
	105,
	74,
	106,
	75,
	107,
	107,
	76,
	108,
	76,
	108,
	76,
	108,
	76,
	108,
	76,
	108,
	78,
	110,
	78,
	110,
	78,
	110,
	110,
	78,
	110,
	79,
	111,
	79,
	111,
	79,
	111,
	79,
	111,
	82,
	114,
	82,
	114,
	82,
	114,
	83,
	115,
	83,
	115,
	83,
	115,
	83,
	115,
	84,
	116,
	84,
	116,
	84,
	116,
	85,
	117,
	85,
	117,
	85,
	117,
	85,
	117,
	85,
	117,
	85,
	117,
	87,
	119,
	89,
	121,
	89,
	90,
	122,
	90,
	122,
	90,
	122,
	115
];
var EXTRA_FOLDINGS = {
	1025: 1045,
	1105: 1077,
	1570: 1575,
	1571: 1575,
	1573: 1575,
	1649: 1575,
	1609: 1610
};
function replaceChar(charCode) {
	if (charCode < DIACRITICS_CHARCODE_START) return charCode;
	if (charCode <= DIACRITICS_CHARCODE_END)
 /* c8 ignore next  */
	return CHARCODE_REPLACE_MAPPING[charCode - DIACRITICS_CHARCODE_START] || charCode;
	return EXTRA_FOLDINGS[charCode] ?? charCode;
}
function replaceDiacritics(str) {
	const len = str.length;
	for (let idx = 0; idx < len; idx++) {
		const charCode = str.charCodeAt(idx);
		if (charCode < DIACRITICS_CHARCODE_START) continue;
		const replaced = replaceChar(charCode);
		if (replaced === charCode) continue;
		const codes = new Array(len);
		for (let j = 0; j < idx; j++) codes[j] = str.charCodeAt(j);
		codes[idx] = replaced;
		for (let j = idx + 1; j < len; j++) codes[j] = replaceChar(str.charCodeAt(j));
		return String.fromCharCode(...codes);
	}
	return str;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/tokenizer/english-stemmer.js
var step2List = {
	ational: "ate",
	tional: "tion",
	enci: "ence",
	anci: "ance",
	izer: "ize",
	bli: "ble",
	alli: "al",
	entli: "ent",
	eli: "e",
	ousli: "ous",
	ization: "ize",
	ation: "ate",
	ator: "ate",
	alism: "al",
	iveness: "ive",
	fulness: "ful",
	ousness: "ous",
	aliti: "al",
	iviti: "ive",
	biliti: "ble",
	logi: "log"
};
var step3List = {
	icate: "ic",
	ative: "",
	alize: "al",
	iciti: "ic",
	ical: "ic",
	ful: "",
	ness: ""
};
var v = "[aeiouy]";
var C = "[^aeiou][^aeiouy]*";
var V = v + "[aeiou]*";
var mgr0 = "^(" + C + ")?" + V + C;
var meq1 = "^(" + C + ")?" + V + C + "(" + V + ")?$";
var mgr1 = "^(" + C + ")?" + V + C + V + C;
var s_v = "^(" + C + ")?" + v;
function stemmer(w) {
	let stem;
	let suffix;
	let re;
	let re2;
	let re3;
	let re4;
	if (w.length < 3) return w;
	const firstch = w.substring(0, 1);
	if (firstch == "y") w = firstch.toUpperCase() + w.substring(1);
	re = /^(.+?)(ss|i)es$/;
	re2 = /^(.+?)([^s])s$/;
	if (re.test(w)) w = w.replace(re, "$1$2");
	else if (re2.test(w)) w = w.replace(re2, "$1$2");
	re = /^(.+?)eed$/;
	re2 = /^(.+?)(ed|ing)$/;
	if (re.test(w)) {
		const fp = re.exec(w);
		re = new RegExp(mgr0);
		if (re.test(fp[1])) {
			re = /.$/;
			w = w.replace(re, "");
		}
	} else if (re2.test(w)) {
		stem = re2.exec(w)[1];
		re2 = new RegExp(s_v);
		if (re2.test(stem)) {
			w = stem;
			re2 = /(at|bl|iz)$/;
			re3 = /* @__PURE__ */ new RegExp("([^aeiouylsz])\\1$");
			re4 = new RegExp("^" + C + v + "[^aeiouwxy]$");
			if (re2.test(w)) w = w + "e";
			else if (re3.test(w)) {
				re = /.$/;
				w = w.replace(re, "");
			} else if (re4.test(w)) w = w + "e";
		}
	}
	re = /^(.+?)y$/;
	if (re.test(w)) {
		stem = re.exec(w)?.[1];
		re = new RegExp(s_v);
		if (stem && re.test(stem)) w = stem + "i";
	}
	re = /^(.+?)(ational|tional|enci|anci|izer|bli|alli|entli|eli|ousli|ization|ation|ator|alism|iveness|fulness|ousness|aliti|iviti|biliti|logi)$/;
	if (re.test(w)) {
		const fp = re.exec(w);
		stem = fp?.[1];
		suffix = fp?.[2];
		re = new RegExp(mgr0);
		if (stem && re.test(stem)) w = stem + step2List[suffix];
	}
	re = /^(.+?)(icate|ative|alize|iciti|ical|ful|ness)$/;
	if (re.test(w)) {
		const fp = re.exec(w);
		stem = fp?.[1];
		suffix = fp?.[2];
		re = new RegExp(mgr0);
		if (stem && re.test(stem)) w = stem + step3List[suffix];
	}
	re = /^(.+?)(al|ance|ence|er|ic|able|ible|ant|ement|ment|ent|ou|ism|ate|iti|ous|ive|ize)$/;
	re2 = /^(.+?)(s|t)(ion)$/;
	if (re.test(w)) {
		stem = re.exec(w)?.[1];
		re = new RegExp(mgr1);
		if (stem && re.test(stem)) w = stem;
	} else if (re2.test(w)) {
		const fp = re2.exec(w);
		stem = (fp?.[1] ?? "") + (fp?.[2] ?? "");
		re2 = new RegExp(mgr1);
		if (re2.test(stem)) w = stem;
	}
	re = /^(.+?)e$/;
	if (re.test(w)) {
		stem = re.exec(w)?.[1];
		re = new RegExp(mgr1);
		re2 = new RegExp(meq1);
		re3 = new RegExp("^" + C + v + "[^aeiouwxy]$");
		if (stem && (re.test(stem) || re2.test(stem) && !re3.test(stem))) w = stem;
	}
	re = /ll$/;
	re2 = new RegExp(mgr1);
	if (re.test(w) && re2.test(w)) {
		re = /.$/;
		w = w.replace(re, "");
	}
	if (firstch == "y") w = firstch.toLowerCase() + w.substring(1);
	return w;
}
var evictionCursors = /* @__PURE__ */ new WeakMap();
function cacheNormalizedToken(tokenizer, key, token) {
	const cache = tokenizer.normalizationCache;
	const maxSize = tokenizer.normalizationCacheSize ?? 5e4;
	if (maxSize <= 0) return;
	if (cache.size >= maxSize && !cache.has(key)) {
		let cursor = evictionCursors.get(cache);
		let oldest = cursor?.next();
		if (!oldest || oldest.done) {
			cursor = cache.keys();
			evictionCursors.set(cache, cursor);
			oldest = cursor.next();
		}
		cache.delete(oldest.value);
	}
	cache.set(key, token);
}
function cacheKeyPrefix(language, property) {
	return `${language}:${property.length}:${property}:`;
}
function shouldStem(tokenizer, property) {
	return !!tokenizer.stemmer && !tokenizer.stemmerSkipProperties.has(property);
}
function normalize(tokenizer, token, stem, fold, keyPrefix) {
	const key = keyPrefix !== void 0 ? keyPrefix + token : void 0;
	if (key !== void 0) {
		const cached = tokenizer.normalizationCache.get(key);
		if (cached !== void 0) return cached;
	}
	if (fold) token = replaceDiacritics(token);
	if (tokenizer.stopWordsSet?.has(token)) {
		if (key !== void 0) cacheNormalizedToken(tokenizer, key, "");
		return "";
	}
	if (stem) token = tokenizer.stemmer(token);
	if (key !== void 0) cacheNormalizedToken(tokenizer, key, token);
	return token;
}
function normalizeToken(prop, token, withCache = true) {
	const property = prop ?? "";
	const stem = shouldStem(this, property);
	return normalize(this, token, stem, !LANGUAGES_WITH_SIGNIFICANT_DIACRITICS.has(this.language), stem && withCache ? cacheKeyPrefix(this.language, property) : void 0);
}
/* c8 ignore next 10 */
function trim(text) {
	while (text[text.length - 1] === "") text.pop();
	while (text[0] === "") text.shift();
	return text;
}
var UNICODE_WORD = /[\p{L}\p{M}\p{N}]+/gu;
var multilingualSegmenter;
function splitMultilingual(input) {
	if (multilingualSegmenter === void 0 && typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") multilingualSegmenter = new Intl.Segmenter(void 0, { granularity: "word" });
	if (multilingualSegmenter) {
		const parts = [];
		for (const { segment, isWordLike } of multilingualSegmenter.segment(input)) if (isWordLike) parts.push(segment.toLowerCase());
		return parts;
	}
	return input.toLowerCase().match(UNICODE_WORD) ?? [];
}
var EDGE_PUNCTUATION = /^['-]+|['-]+$/g;
function trimEdgePunctuation(part) {
	const first = part.charCodeAt(0);
	const last = part.charCodeAt(part.length - 1);
	if (first === 39 || first === 45 || last === 39 || last === 45) return part.replace(EDGE_PUNCTUATION, "");
	return part;
}
var WORD_CHARS = {};
function classifyChar(language, table, code) {
	const splitter = SPLITTERS[language];
	return table[code] = String.fromCharCode(code).split(splitter).length > 1 ? 2 : 1;
}
function splitWords(input, language, fold) {
	const table = WORD_CHARS[language] ??= /* @__PURE__ */ new Uint8Array(65536);
	const words = [];
	const length = input.length;
	let start = -1;
	let foldable = false;
	for (let i = 0; i <= length; i++) {
		const code = i < length ? input.charCodeAt(i) : -1;
		if (code >= 55296 && code <= 57343) return;
		if (code !== -1) {
			let kind = table[code];
			if (kind === 0) kind = classifyChar(language, table, code);
			if (kind === 1) {
				if (start === -1) start = i;
				if (code >= 192) foldable = true;
				continue;
			}
		}
		if (start !== -1) {
			let end = i;
			while (start < end && (input.charCodeAt(start) === 39 || input.charCodeAt(start) === 45)) start++;
			while (end > start && (input.charCodeAt(end - 1) === 39 || input.charCodeAt(end - 1) === 45)) end--;
			if (start < end) {
				const word = input.slice(start, end);
				words.push(fold && foldable ? replaceDiacritics(word) : word);
			}
			start = -1;
			foldable = false;
		}
	}
	return words;
}
function tokenize(input, language, prop, withCache = true) {
	if (language && language !== this.language) throw createError("LANGUAGE_NOT_SUPPORTED", language);
	/* c8 ignore next 3 */
	if (typeof input !== "string") return [input];
	const property = prop ?? "";
	if (prop && this.tokenizeSkipProperties.has(prop)) {
		const token = this.normalizeToken(property, input, withCache);
		return token ? [token] : [];
	}
	const direct = this.normalizeToken === normalizeToken;
	const stem = direct && shouldStem(this, property);
	let fold = direct && !LANGUAGES_WITH_SIGNIFICANT_DIACRITICS.has(this.language);
	const keyPrefix = stem && withCache ? cacheKeyPrefix(this.language, property) : void 0;
	let parts;
	let raw = true;
	if (this.language === "multilingual") parts = splitMultilingual(input);
	else {
		const lowercased = input.toLowerCase();
		parts = splitWords(lowercased, this.language, fold);
		if (parts) {
			raw = false;
			fold = false;
		} else parts = lowercased.split(SPLITTERS[this.language]);
	}
	const tokens = [];
	const partsLength = parts.length;
	for (let i = 0; i < partsLength; i++) {
		const part = raw ? trimEdgePunctuation(parts[i]) : parts[i];
		if (!part) continue;
		const token = direct ? normalize(this, part, stem, fold, keyPrefix) : this.normalizeToken(property, part, withCache);
		if (token) tokens.push(token);
	}
	const trimTokens = trim(tokens);
	if (!this.allowDuplicates) return Array.from(new Set(trimTokens));
	return trimTokens;
}
function createTokenizer(config = {}) {
	if (!config.language) config.language = "english";
	else if (config.language !== "multilingual" && !SUPPORTED_LANGUAGES.includes(config.language)) throw createError("LANGUAGE_NOT_SUPPORTED", config.language);
	let stemmer$1;
	if (config.stemming || config.stemmer && !("stemming" in config)) {
		if (config.stemmer) {
			if (typeof config.stemmer !== "function") throw createError("INVALID_STEMMER_FUNCTION_TYPE");
			stemmer$1 = config.stemmer;
		} else if (config.language === "english") stemmer$1 = stemmer;
		else throw createError("MISSING_STEMMER", config.language);
	}
	if (config.normalizationCacheSize !== void 0 && (!Number.isInteger(config.normalizationCacheSize) || config.normalizationCacheSize < 0)) throw createError("INVALID_NORMALIZATION_CACHE_SIZE", String(config.normalizationCacheSize));
	let stopWords;
	if (config.stopWords !== false) {
		stopWords = [];
		if (Array.isArray(config.stopWords)) stopWords = config.stopWords;
		else if (typeof config.stopWords === "function") stopWords = config.stopWords(stopWords);
		else if (config.stopWords) throw createError("CUSTOM_STOP_WORDS_MUST_BE_FUNCTION_OR_ARRAY");
		if (!Array.isArray(stopWords)) throw createError("CUSTOM_STOP_WORDS_MUST_BE_FUNCTION_OR_ARRAY");
		for (const s of stopWords) if (typeof s !== "string") throw createError("CUSTOM_STOP_WORDS_MUST_BE_FUNCTION_OR_ARRAY");
	}
	const tokenizer = {
		tokenize,
		language: config.language,
		stemmer: stemmer$1,
		stemmerSkipProperties: new Set(config.stemmerSkipProperties ? [config.stemmerSkipProperties].flat() : []),
		tokenizeSkipProperties: new Set(config.tokenizeSkipProperties ? [config.tokenizeSkipProperties].flat() : []),
		stopWords,
		stopWordsSet: stopWords ? new Set(LANGUAGES_WITH_SIGNIFICANT_DIACRITICS.has(config.language) ? stopWords : stopWords.map(replaceDiacritics)) : void 0,
		allowDuplicates: config.allowDuplicates ?? true,
		normalizeToken,
		normalizationCache: /* @__PURE__ */ new Map(),
		normalizationCacheSize: config.normalizationCacheSize ?? 5e4
	};
	tokenizer.tokenize = tokenize.bind(tokenizer);
	tokenizer.normalizeToken = normalizeToken;
	return tokenizer;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/freeze.js
var pendingChanges = /* @__PURE__ */ new WeakMap();
var builtinIndex = createIndex();
function resolveFreezeConfig(config) {
	if (config === void 0 || config === null) return;
	if (typeof config !== "object" || Array.isArray(config)) throw createError("INVALID_FREEZE_CONFIG", "expected an object");
	const { threshold } = config;
	if (threshold === void 0) return;
	if (typeof threshold !== "number" || !Number.isInteger(threshold) || threshold < 1) throw createError("INVALID_FREEZE_CONFIG", "\"threshold\" must be a positive integer");
	return { threshold };
}
/** Throws unless the database uses the built-in index component, the only one that can be frozen. */
function assertFreezable(zbsearch) {
	if (zbsearch.index.search !== search$1 || zbsearch.index.insert !== builtinIndex.insert) throw createError("FREEZE_NOT_SUPPORTED");
}
/**
* Counts an inserted or removed document toward the automatic freeze threshold (create({ freeze: { threshold } })),
* and freezes the mutable tail into a new segment once it is reached.
*/
function trackFreezeChange(zbsearch) {
	const settings = zbsearch.freeze;
	if (!settings) return;
	const key = zbsearch.internalDocumentIDStore;
	const changes = (pendingChanges.get(key) ?? 0) + 1;
	if (changes < settings.threshold) {
		pendingChanges.set(key, changes);
		return;
	}
	pendingChanges.delete(key);
	freezeIndex(zbsearch.data.index, false);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/create.js
function validateComponents(components) {
	const defaultComponents = {
		formatElapsedTime,
		getDocumentIndexId,
		getDocumentProperties,
		validateSchema
	};
	for (const rawKey of FUNCTION_COMPONENTS) {
		const key = rawKey;
		if (components[key]) {
			if (typeof components[key] !== "function") throw createError("COMPONENT_MUST_BE_FUNCTION", key);
		} else components[key] = defaultComponents[key];
	}
	for (const rawKey of Object.keys(components)) if (!OBJECT_COMPONENTS.includes(rawKey) && !FUNCTION_COMPONENTS.includes(rawKey)) throw createError("UNSUPPORTED_COMPONENT", rawKey);
}
function create(args = {}) {
	const { indexes, language, plugins } = args;
	const store = resolveStoreConfig(args.store);
	const freeze = resolveFreezeConfig(args.freeze);
	let { id } = args;
	const schema = args.schema ?? {};
	const inferSchema = args.inferSchema ?? args.schema === void 0;
	let components = args.components;
	if (!components) components = {};
	for (const plugin of plugins ?? []) {
		if (!("getComponents" in plugin)) continue;
		if (typeof plugin.getComponents !== "function") continue;
		const pluginComponents = plugin.getComponents(schema);
		const keys = Object.keys(pluginComponents);
		for (const key of keys) if (components[key]) throw createError("PLUGIN_COMPONENT_CONFLICT", key, plugin.name);
		components = {
			...components,
			...pluginComponents
		};
	}
	if (!id) id = uniqueId();
	assertSchemaHasNoReservedKeys(schema);
	let sort = args.sort;
	const excludedStrings = getExcludedStringProperties(store, schema);
	if (excludedStrings.length > 0 && sort?.enabled !== false) sort = {
		...sort,
		unsortableProperties: [...sort?.unsortableProperties ?? [], ...excludedStrings]
	};
	let tokenizer = components.tokenizer;
	let index = components.index;
	let documentsStore = components.documentsStore;
	let sorter = components.sorter;
	let pinning = components.pinning;
	if (!tokenizer) tokenizer = createTokenizer({ language: language ?? "english" });
	else if (!tokenizer.tokenize) tokenizer = createTokenizer(tokenizer);
	else tokenizer = tokenizer;
	if (components.tokenizer && language) throw createError("NO_LANGUAGE_WITH_CUSTOM_TOKENIZER");
	const internalDocumentStore = createInternalDocumentIDStore();
	index ||= createIndex();
	sorter ||= createSorter();
	documentsStore ||= createDocumentsStore();
	pinning ||= createPinning();
	validateComponents(components);
	const { getDocumentProperties, getDocumentIndexId, validateSchema, formatElapsedTime } = components;
	const zbsearch = {
		data: {},
		caches: {},
		schema,
		inferSchema,
		tokenizer,
		index,
		sorter,
		documentsStore,
		pinning,
		internalDocumentIDStore: internalDocumentStore,
		getDocumentProperties,
		getDocumentIndexId,
		validateSchema,
		beforeInsert: [],
		afterInsert: [],
		beforeRemove: [],
		afterRemove: [],
		beforeUpdate: [],
		afterUpdate: [],
		beforeUpsert: [],
		afterUpsert: [],
		beforeSearch: [],
		afterSearch: [],
		beforeInsertMultiple: [],
		afterInsertMultiple: [],
		beforeRemoveMultiple: [],
		afterRemoveMultiple: [],
		beforeUpdateMultiple: [],
		afterUpdateMultiple: [],
		beforeUpsertMultiple: [],
		afterUpsertMultiple: [],
		afterCreate: [],
		formatElapsedTime,
		id,
		indexes,
		store,
		...freeze ? { freeze } : {},
		plugins,
		version: getVersion()
	};
	zbsearch.data = {
		index: zbsearch.index.create(zbsearch, internalDocumentStore, schema),
		docs: zbsearch.documentsStore.create(zbsearch, internalDocumentStore),
		sorting: zbsearch.sorter.create(zbsearch, internalDocumentStore, schema, sort),
		pinning: zbsearch.pinning.create(internalDocumentStore)
	};
	if (freeze) assertFreezable(zbsearch);
	if (!zbsearch.index.removeUnstored && store.exclude.length > 0) {
		const types = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
		for (const prop of getStoreLayout(zbsearch).excluded) if (!isVectorType(types[prop])) throw createError("UNSTORED_PROPERTIES_NOT_SUPPORTED", prop);
	}
	for (const hook of AVAILABLE_PLUGIN_HOOKS) zbsearch[hook] = (zbsearch[hook] ?? []).concat(getAllPluginsByHook(zbsearch, hook));
	const afterCreate = zbsearch["afterCreate"];
	if (afterCreate) runAfterCreate(afterCreate, zbsearch);
	return zbsearch;
}
function getVersion() {
	return "{{VERSION}}";
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/docs.js
function getByID(db, id) {
	return db.documentsStore.get(db.data.docs, id);
}
function count(db) {
	return db.documentsStore.count(db.data.docs);
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/facets.js
function sortAsc(a, b) {
	return a[1] - b[1];
}
function sortDesc(a, b) {
	return b[1] - a[1];
}
function sortingPredicateBuilder(order = "desc") {
	return order.toLowerCase() === "asc" ? sortAsc : sortDesc;
}
function getValueAtPath(doc, pathParts) {
	let value = doc;
	for (let i = 0; i < pathParts.length; i++) {
		if (value === null || value === void 0 || typeof value !== "object") return;
		value = value[pathParts[i]];
	}
	return value;
}
function toFacetKey(facetValue, defaultValue) {
	if (typeof facetValue === "string") return facetValue;
	return facetValue?.toString() ?? defaultValue;
}
function prepareRanges(ranges) {
	const prepared = Array.from({ length: ranges.length });
	for (let i = 0; i < ranges.length; i++) {
		const range = ranges[i];
		prepared[i] = {
			from: range.from,
			to: range.to,
			key: `${range.from}-${range.to}`
		};
	}
	return prepared;
}
function finalizeRangeCounts(ranges, counts) {
	const values = {};
	for (let i = 0; i < ranges.length; i++) values[ranges[i].key] = 0;
	for (let i = 0; i < ranges.length; i++) {
		const key = ranges[i].key;
		values[key] += counts[i];
	}
	return {
		count: Object.keys(values).length,
		values
	};
}
function prepareFacet(facet, facetsConfig, propertyType, pathParts) {
	const getFacetValue = pathParts ? (doc) => getValueAtPath(doc, pathParts) : (doc) => doc[facet];
	switch (propertyType) {
		case "number": {
			const { ranges } = facetsConfig[facet];
			const preparedRanges = prepareRanges(ranges);
			const rangesLength = preparedRanges.length;
			const counts = new Array(rangesLength).fill(0);
			return {
				process: (doc) => {
					const facetValue = getFacetValue(doc);
					if (typeof facetValue !== "number") return;
					for (let i = 0; i < rangesLength; i++) {
						const range = preparedRanges[i];
						if (facetValue >= range.from && facetValue <= range.to) counts[i]++;
					}
				},
				finalize: () => finalizeRangeCounts(preparedRanges, counts)
			};
		}
		case "number[]": {
			const { ranges } = facetsConfig[facet];
			const preparedRanges = prepareRanges(ranges);
			const rangesLength = preparedRanges.length;
			const counts = new Array(rangesLength).fill(0);
			const isDuplicateRange = new Array(rangesLength).fill(false);
			for (let i = 0; i < rangesLength; i++) for (let j = 0; j < i; j++) if (preparedRanges[j].key === preparedRanges[i].key) {
				isDuplicateRange[i] = true;
				break;
			}
			const lastDoc = new Array(rangesLength).fill(-1);
			let docIndex = 0;
			return {
				process: (doc) => {
					const facetValue = getFacetValue(doc);
					if (!Array.isArray(facetValue)) return;
					const currentDoc = docIndex++;
					for (let i = 0; i < facetValue.length; i++) {
						const value = facetValue[i];
						for (let j = 0; j < rangesLength; j++) {
							const range = preparedRanges[j];
							if (lastDoc[j] !== currentDoc && !isDuplicateRange[j] && value >= range.from && value <= range.to) {
								counts[j]++;
								lastDoc[j] = currentDoc;
							}
						}
					}
				},
				finalize: () => finalizeRangeCounts(preparedRanges, counts)
			};
		}
		case "boolean":
		case "enum":
		case "string":
		case "boolean[]":
		case "enum[]":
		case "string[]": {
			const isArrayType = propertyType.endsWith("[]");
			const defaultValue = propertyType === "boolean" || propertyType === "boolean[]" ? "false" : "";
			const counters = /* @__PURE__ */ new Map();
			let docIndex = 0;
			const process = isArrayType ? (doc) => {
				const facetValue = getFacetValue(doc);
				if (!Array.isArray(facetValue)) return;
				const currentDoc = docIndex++;
				for (let i = 0; i < facetValue.length; i++) {
					const key = toFacetKey(facetValue[i], defaultValue);
					const counter = counters.get(key);
					if (counter === void 0) counters.set(key, {
						count: 1,
						lastDoc: currentDoc
					});
					else if (counter.lastDoc !== currentDoc) {
						counter.count++;
						counter.lastDoc = currentDoc;
					}
				}
			} : (doc) => {
				const key = toFacetKey(getFacetValue(doc), defaultValue);
				const counter = counters.get(key);
				if (counter === void 0) counters.set(key, {
					count: 1,
					lastDoc: 0
				});
				else counter.count++;
			};
			let sortingPredicate;
			let offset = 0;
			let limit = 10;
			if (propertyType === "string") {
				const stringFacetDefinition = facetsConfig[facet];
				sortingPredicate = sortingPredicateBuilder(stringFacetDefinition.sort);
				offset = stringFacetDefinition.offset ?? 0;
				limit = stringFacetDefinition.limit ?? 10;
			}
			const finalize = () => {
				const values = {};
				for (const [key, counter] of counters) values[key] = counter.count;
				const count = Object.keys(values).length;
				if (sortingPredicate === void 0) return {
					count,
					values
				};
				return {
					count,
					values: Object.fromEntries(Object.entries(values).sort(sortingPredicate).slice(offset, offset + limit))
				};
			};
			return {
				process,
				finalize
			};
		}
		default: throw createError("FACET_NOT_SUPPORTED", propertyType);
	}
}
function getFacets(zbsearch, results, facetsConfig) {
	const facets = {};
	const facetKeys = Object.keys(facetsConfig);
	const properties = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
	const docs = zbsearch.data.docs.docs;
	const preparedFacets = Array.from({ length: facetKeys.length });
	for (let i = 0; i < facetKeys.length; i++) {
		const facet = facetKeys[i];
		const pathParts = facet.includes(".") ? facet.split(".") : null;
		preparedFacets[i] = prepareFacet(facet, facetsConfig, properties[facet], pathParts);
		assertPropertyIsStored(zbsearch, facet, "facets");
	}
	const resultsLength = results.length;
	const facetsLength = preparedFacets.length;
	for (let i = 0; i < resultsLength; i++) {
		const doc = docs[results[i][0]];
		if (!doc) continue;
		for (let j = 0; j < facetsLength; j++) preparedFacets[j].process(doc);
	}
	for (let i = 0; i < facetKeys.length; i++) facets[facetKeys[i]] = preparedFacets[i].finalize();
	return facets;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/groups.js
var DEFAULT_REDUCE = {
	reducer: (_, acc, res, index) => {
		acc[index] = res;
		return acc;
	},
	getInitialValue: (length) => Array.from({ length })
};
var ALLOWED_TYPES = [
	"string",
	"number",
	"boolean"
];
function getGroups(zbsearch, results, groupBy) {
	const properties = groupBy.properties;
	const propertiesLength = properties.length;
	const schemaProperties = zbsearch.index.getSearchablePropertiesWithTypes(zbsearch.data.index);
	for (let i = 0; i < propertiesLength; i++) {
		const property = properties[i];
		if (typeof schemaProperties[property] === "undefined") throw createError("UNKNOWN_GROUP_BY_PROPERTY", property);
		if (!ALLOWED_TYPES.includes(schemaProperties[property])) throw createError("INVALID_GROUP_BY_PROPERTY", property, ALLOWED_TYPES.join(", "), schemaProperties[property]);
		assertPropertyIsStored(zbsearch, property, "groupBy");
	}
	const allIDs = results.map(([id]) => getDocumentIdFromInternalId(zbsearch.internalDocumentIDStore, id));
	const allDocs = zbsearch.documentsStore.getMultiple(zbsearch.data.docs, allIDs);
	const allDocsLength = allDocs.length;
	const returnedCount = groupBy.maxResult || Number.MAX_SAFE_INTEGER;
	const listOfValues = [];
	const g = {};
	for (let i = 0; i < propertiesLength; i++) {
		const groupByKey = properties[i];
		const group = {
			property: groupByKey,
			perValue: {}
		};
		const values = /* @__PURE__ */ new Set();
		for (let j = 0; j < allDocsLength; j++) {
			const doc = allDocs[j];
			const value = getNested(doc, groupByKey);
			if (typeof value === "undefined") continue;
			const keyValue = typeof value !== "boolean" ? value : "" + value;
			const perValue = group.perValue[keyValue] ?? {
				indexes: [],
				count: 0
			};
			if (perValue.count >= returnedCount) continue;
			perValue.indexes.push(j);
			perValue.count++;
			group.perValue[keyValue] = perValue;
			values.add(value);
		}
		listOfValues.push(Array.from(values));
		g[groupByKey] = group;
	}
	const combinations = calculateCombination(listOfValues);
	const combinationsLength = combinations.length;
	const groups = [];
	for (let i = 0; i < combinationsLength; i++) {
		const combination = combinations[i];
		const combinationLength = combination.length;
		const group = {
			values: [],
			indexes: []
		};
		const indexes = [];
		for (let j = 0; j < combinationLength; j++) {
			const value = combination[j];
			const property = properties[j];
			indexes.push(g[property].perValue[typeof value !== "boolean" ? value : "" + value].indexes);
			group.values.push(value);
		}
		group.indexes = intersect(indexes).sort((a, b) => a - b);
		if (group.indexes.length === 0) continue;
		groups.push(group);
	}
	const groupsLength = groups.length;
	const res = Array.from({ length: groupsLength });
	for (let i = 0; i < groupsLength; i++) {
		const group = groups[i];
		const reduce = groupBy.reduce || DEFAULT_REDUCE;
		const docs = group.indexes.map((index) => {
			return {
				id: allIDs[index],
				score: results[index][1],
				document: allDocs[index]
			};
		});
		const func = reduce.reducer.bind(null, group.values);
		const initialValue = reduce.getInitialValue(group.indexes.length);
		const aggregationValue = docs.reduce(func, initialValue);
		res[i] = {
			values: group.values,
			result: aggregationValue
		};
	}
	return res;
}
function calculateCombination(arrs, index = 0) {
	if (index + 1 === arrs.length) return arrs[index].map((item) => [item]);
	const head = arrs[index];
	const c = calculateCombination(arrs, index + 1);
	const combinations = [];
	for (const value of head) for (const combination of c) {
		const result = [value];
		safeArrayPush(result, combination);
		combinations.push(result);
	}
	return combinations;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/components/pinning-manager.js
/**
* Apply pinning rules to search results.
* This function modifies the uniqueDocsArray by:
* 1. Finding matching pin rules based on the search term
* 2. Inserting pinned documents at their specified positions
* 3. Assigning high scores to pinned documents to maintain their positions
*/
function applyPinningRules(zbsearch, pinningStore, uniqueDocsArray, searchTerm) {
	const matchingRules = getMatchingRules(pinningStore, searchTerm);
	if (matchingRules.length === 0) return uniqueDocsArray;
	const allPromotions = matchingRules.flatMap((rule) => rule.consequence.promote);
	allPromotions.sort((a, b) => a.position - b.position);
	const pinnedInternalIds = /* @__PURE__ */ new Set();
	const promotionsMap = /* @__PURE__ */ new Map();
	const positionsTaken = /* @__PURE__ */ new Set();
	for (const promotion of allPromotions) {
		const internalId = getInternalDocumentId(zbsearch.internalDocumentIDStore, promotion.doc_id);
		if (internalId === void 0) continue;
		if (promotionsMap.has(internalId)) {
			const existingPosition = promotionsMap.get(internalId);
			if (promotion.position < existingPosition) promotionsMap.set(internalId, promotion.position);
			continue;
		}
		if (positionsTaken.has(promotion.position)) continue;
		pinnedInternalIds.add(internalId);
		promotionsMap.set(internalId, promotion.position);
		positionsTaken.add(promotion.position);
	}
	if (promotionsMap.size === 0) return uniqueDocsArray;
	const originalScoresByInternalId = /* @__PURE__ */ new Map();
	for (const [id, score] of uniqueDocsArray) originalScoresByInternalId.set(id, score);
	const unpinnedResults = [];
	for (const entry of uniqueDocsArray) if (!pinnedInternalIds.has(entry[0])) unpinnedResults.push(entry);
	const BASE_PIN_SCORE = 1e6;
	const pinnedResults = [];
	for (const [internalId, position] of promotionsMap) if (originalScoresByInternalId.get(internalId) !== void 0) pinnedResults.push([internalId, BASE_PIN_SCORE - position]);
	else if (zbsearch.documentsStore.get(zbsearch.data.docs, internalId)) pinnedResults.push([internalId, 0]);
	pinnedResults.sort((a, b) => {
		return (promotionsMap.get(a[0]) ?? Infinity) - (promotionsMap.get(b[0]) ?? Infinity);
	});
	const finalResults = [];
	const pinnedByPosition = /* @__PURE__ */ new Map();
	for (const pinnedResult of pinnedResults) {
		const position = promotionsMap.get(pinnedResult[0]);
		pinnedByPosition.set(position, pinnedResult);
	}
	let unpinnedIndex = 0;
	let currentPosition = 0;
	while (currentPosition < unpinnedResults.length + pinnedResults.length) if (pinnedByPosition.has(currentPosition)) {
		finalResults.push(pinnedByPosition.get(currentPosition));
		currentPosition++;
	} else if (unpinnedIndex < unpinnedResults.length) {
		finalResults.push(unpinnedResults[unpinnedIndex]);
		unpinnedIndex++;
		currentPosition++;
	} else break;
	for (const [position, pinnedResult] of pinnedByPosition.entries()) if (position >= finalResults.length) finalResults.push(pinnedResult);
	return finalResults;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/fetch-documents.js
function fetchDocumentsWithDistinct(zbsearch, uniqueDocsArray, offset, limit, distinctOn) {
	const docs = zbsearch.data.docs;
	const values = /* @__PURE__ */ new Map();
	const results = [];
	const resultIDs = /* @__PURE__ */ new Set();
	const uniqueDocsArrayLength = uniqueDocsArray.length;
	let count = 0;
	for (let i = 0; i < uniqueDocsArrayLength; i++) {
		const idAndScore = uniqueDocsArray[i];
		if (typeof idAndScore === "undefined") continue;
		const [id, score] = idAndScore;
		if (resultIDs.has(id)) continue;
		const doc = zbsearch.documentsStore.get(docs, id);
		const value = getNested(doc, distinctOn);
		if (typeof value === "undefined" || values.has(value)) continue;
		values.set(value, true);
		count++;
		if (count <= offset) continue;
		results.push({
			id: getDocumentIdFromInternalId(zbsearch.internalDocumentIDStore, id),
			score,
			document: doc
		});
		resultIDs.add(id);
		if (count >= offset + limit) break;
	}
	return results;
}
function fetchDocuments(zbsearch, uniqueDocsArray, offset, limit) {
	const docs = zbsearch.data.docs;
	const results = [];
	const end = Math.min(offset + limit, uniqueDocsArray.length);
	for (let i = offset; i < end; i++) {
		const idAndScore = uniqueDocsArray[i];
		if (typeof idAndScore === "undefined") break;
		const [id, score] = idAndScore;
		const fullDoc = zbsearch.documentsStore.get(docs, id);
		results.push({
			id: getDocumentIdFromInternalId(zbsearch.internalDocumentIDStore, id),
			score,
			document: fullDoc
		});
	}
	return results;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/search-fulltext.js
function getPropertiesToSearch(zbsearch, properties) {
	const index = zbsearch.data.index;
	let propertiesToSearch = zbsearch.caches["propertiesToSearch"];
	if (!propertiesToSearch) {
		const propertiesToSearchWithTypes = zbsearch.index.getSearchablePropertiesWithTypes(index);
		propertiesToSearch = zbsearch.index.getSearchableProperties(index);
		propertiesToSearch = propertiesToSearch.filter((prop) => propertiesToSearchWithTypes[prop].startsWith("string"));
		zbsearch.caches["propertiesToSearch"] = propertiesToSearch;
	}
	if (properties && properties !== "*") {
		for (const prop of properties) if (!propertiesToSearch.includes(prop)) throw createError("UNKNOWN_INDEX", prop, propertiesToSearch.join(", "));
		propertiesToSearch = propertiesToSearch.filter((prop) => properties.includes(prop));
	}
	return propertiesToSearch;
}
function innerFullTextSearch(zbsearch, params, language, precomputedWhereFiltersIDs, topK) {
	const { term, properties } = params;
	const index = zbsearch.data.index;
	const propertiesToSearch = getPropertiesToSearch(zbsearch, properties);
	const hasFilters = Object.keys(params.where ?? {}).length > 0;
	let whereFiltersIDs = precomputedWhereFiltersIDs;
	if (hasFilters && whereFiltersIDs === void 0) whereFiltersIDs = zbsearch.index.searchByWhereClause(index, zbsearch.tokenizer, params.where, language);
	let uniqueDocsIDs;
	const threshold = params.threshold !== void 0 && params.threshold !== null ? params.threshold : 1;
	if (term || properties) {
		const docsCount = count(zbsearch);
		uniqueDocsIDs = zbsearch.index.search(index, term || "", zbsearch.tokenizer, language, propertiesToSearch, params.exact || false, params.tolerance || 0, params.boost || {}, applyDefault(params.relevance), docsCount, whereFiltersIDs, threshold, params.prefix, params.exact ? void 0 : topK);
		if (params.exact && term) {
			const exactRegexes = term.trim().split(/\s+/).map((searchTerm) => new RegExp(`\\b${escapeRegex(searchTerm)}\\b`));
			const { excluded } = getStoreLayout(zbsearch);
			const verifiableProperties = propertiesToSearch.filter((prop) => !excluded.has(prop));
			const hasUnverifiableProperties = verifiableProperties.length < propertiesToSearch.length;
			uniqueDocsIDs = uniqueDocsIDs.filter(([docId]) => {
				const doc = zbsearch.documentsStore.get(zbsearch.data.docs, docId);
				if (!doc) return false;
				for (const prop of verifiableProperties) {
					const propValue = getPropValue(doc, prop);
					if (typeof propValue === "string") {
						if (exactRegexes.every((regex) => regex.test(propValue))) return true;
					}
				}
				return hasUnverifiableProperties;
			});
		}
	} else if (hasFilters) {
		const geoResults = searchByGeoWhereClause(index, params.where);
		if (geoResults) uniqueDocsIDs = geoResults;
		else uniqueDocsIDs = (whereFiltersIDs ? Array.from(whereFiltersIDs) : []).map((k) => [+k, 0]);
	} else uniqueDocsIDs = Object.keys(zbsearch.documentsStore.getAll(zbsearch.data.docs)).map((k) => [+k, 0]);
	return uniqueDocsIDs;
}
function selectsTopK(zbsearch, params) {
	const { limit = 10, offset = 0 } = params;
	return !params.sortBy && !params.exact && !params.distinctOn && !params.groupBy && !(params.facets && Object.keys(params.facets).length > 0) && Number.isSafeInteger(limit) && Number.isSafeInteger(offset) && limit >= 0 && offset >= 0 && getMatchingRules(zbsearch.data.pinning, params.term).length === 0;
}
function escapeRegex(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function getPropValue(obj, path) {
	const keys = path.split(".");
	let value = obj;
	for (const key of keys) if (value && typeof value === "object" && key in value) value = value[key];
	else return;
	return value;
}
function fullTextSearch(zbsearch, params, language) {
	const timeStart = getNanosecondsTime();
	function performSearchLogic() {
		const vectorProperties = Object.keys(zbsearch.data.index.vectorIndexes);
		const shouldCalculateFacets = params.facets && Object.keys(params.facets).length > 0;
		const { limit = 10, offset = 0, distinctOn, includeVectors = false } = params;
		const isPreflight = params.preflight === true;
		if (distinctOn) assertPropertyIsStored(zbsearch, distinctOn, "distinctOn");
		const topK = selectsTopK(zbsearch, params) ? {
			k: isPreflight ? 0 : offset + limit,
			count: 0,
			selected: false
		} : void 0;
		let uniqueDocsArray = innerFullTextSearch(zbsearch, params, language, void 0, topK);
		let resultsCount = uniqueDocsArray.length;
		if (topK?.selected) resultsCount = topK.count;
		else if (params.sortBy) {
			if (typeof params.sortBy === "function") {
				const ids = uniqueDocsArray.map(([id]) => id);
				const docsWithIdAndScore = zbsearch.documentsStore.getMultiple(zbsearch.data.docs, ids).map((d, i) => [
					uniqueDocsArray[i][0],
					uniqueDocsArray[i][1],
					d
				]);
				docsWithIdAndScore.sort(params.sortBy);
				uniqueDocsArray = docsWithIdAndScore.map(([id, score]) => [id, score]);
			} else uniqueDocsArray = zbsearch.sorter.sortBy(zbsearch.data.sorting, uniqueDocsArray, params.sortBy).map(([id, score]) => [getInternalDocumentId(zbsearch.internalDocumentIDStore, id), score]);
		} else uniqueDocsArray = sortTokenScores(uniqueDocsArray);
		if (!topK?.selected) {
			uniqueDocsArray = applyPinningRules(zbsearch, zbsearch.data.pinning, uniqueDocsArray, params.term);
			resultsCount = uniqueDocsArray.length;
		}
		let results;
		if (!isPreflight) results = distinctOn ? fetchDocumentsWithDistinct(zbsearch, uniqueDocsArray, offset, limit, distinctOn) : fetchDocuments(zbsearch, uniqueDocsArray, offset, limit);
		const searchResult = {
			elapsed: {
				formatted: "",
				raw: 0
			},
			hits: [],
			count: resultsCount
		};
		if (typeof results !== "undefined") {
			searchResult.hits = results.filter(Boolean);
			setHitsVectors(zbsearch, searchResult.hits, includeVectors, vectorProperties);
		}
		if (shouldCalculateFacets) searchResult.facets = getFacets(zbsearch, uniqueDocsArray, params.facets);
		if (params.groupBy) searchResult.groups = getGroups(zbsearch, uniqueDocsArray, params.groupBy);
		searchResult.elapsed = zbsearch.formatElapsedTime(getNanosecondsTime() - timeStart);
		return searchResult;
	}
	async function executeSearchAsync() {
		if (zbsearch.beforeSearch) await runBeforeSearch(zbsearch.beforeSearch, zbsearch, params, language);
		const searchResult = performSearchLogic();
		if (zbsearch.afterSearch) await runAfterSearch(zbsearch.afterSearch, zbsearch, params, language, searchResult);
		return searchResult;
	}
	if (zbsearch.beforeSearch?.length || zbsearch.afterSearch?.length) return executeSearchAsync();
	return performSearchLogic();
}
var defaultBM25Params = Object.freeze({
	k: 1.2,
	b: .75,
	d: .5
});
function applyDefault(bm25Relevance) {
	return {
		k: bm25Relevance?.k ?? defaultBM25Params.k,
		b: bm25Relevance?.b ?? defaultBM25Params.b,
		d: bm25Relevance?.d ?? defaultBM25Params.d
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/search-vector.js
function innerVectorSearch(zbsearch, params, language, precomputedWhereFiltersIDs) {
	const vector = params.vector;
	if (vector && (!("value" in vector) || !("property" in vector))) throw createError("INVALID_VECTOR_INPUT", Object.keys(vector).join(", "));
	const vectorIndex = zbsearch.data.index.vectorIndexes[vector.property];
	if (!vectorIndex) throw createError("UNKNOWN_VECTOR_PROPERTY", vector.property);
	const vectorSize = vectorIndex.node.size;
	if (vector?.value.length !== vectorSize) {
		if (vector?.property === void 0 || vector?.value.length === void 0) throw createError("INVALID_INPUT_VECTOR", "undefined", vectorSize, "undefined");
		throw createError("INVALID_INPUT_VECTOR", vector.property, vectorSize, vector.value.length);
	}
	const index = zbsearch.data.index;
	let whereFiltersIDs = precomputedWhereFiltersIDs;
	if (Object.keys(params.where ?? {}).length > 0 && whereFiltersIDs === void 0) whereFiltersIDs = zbsearch.index.searchByWhereClause(index, zbsearch.tokenizer, params.where, language);
	return vectorIndex.node.find(vector.value, params.similarity ?? .8, whereFiltersIDs, { limit: (params.offset ?? 0) + (params.limit ?? 10) });
}
function searchVector(zbsearch, params, language = "english") {
	const timeStart = getNanosecondsTime();
	function performSearchLogic() {
		let results = innerVectorSearch(zbsearch, params, language).sort(sortTokenScorePredicate);
		results = applyPinningRules(zbsearch, zbsearch.data.pinning, results, void 0);
		let facetsResults = [];
		if (params.facets && Object.keys(params.facets).length > 0) facetsResults = getFacets(zbsearch, results, params.facets);
		const vectorProperty = params.vector.property;
		const includeVectors = params.includeVectors ?? false;
		const limit = params.limit ?? 10;
		const offset = params.offset ?? 0;
		const hits = fetchDocuments(zbsearch, results, offset, limit).filter(Boolean);
		let groups = [];
		if (params.groupBy) groups = getGroups(zbsearch, results, params.groupBy);
		const elapsedTime = getNanosecondsTime() - timeStart;
		const searchResult = {
			count: results.length,
			hits,
			elapsed: {
				raw: Number(elapsedTime),
				formatted: formatNanoseconds(elapsedTime)
			},
			...facetsResults ? { facets: facetsResults } : {},
			...groups ? { groups } : {}
		};
		setHitsVectors(zbsearch, searchResult.hits, includeVectors, [vectorProperty]);
		return searchResult;
	}
	async function executeSearchAsync() {
		if (zbsearch.beforeSearch) await runBeforeSearch(zbsearch.beforeSearch, zbsearch, params, language);
		const results = performSearchLogic();
		if (zbsearch.afterSearch) await runAfterSearch(zbsearch.afterSearch, zbsearch, params, language, results);
		return results;
	}
	if (zbsearch.beforeSearch?.length || zbsearch.afterSearch?.length) return executeSearchAsync();
	return performSearchLogic();
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/search-hybrid.js
function innerHybridSearch(zbsearch, params, language) {
	const hasFilters = Object.keys(params.where ?? {}).length > 0;
	let whereFiltersIDs;
	if (hasFilters) whereFiltersIDs = zbsearch.index.searchByWhereClause(zbsearch.data.index, zbsearch.tokenizer, params.where, language);
	const fullTextIDs = Boolean(params.term) || Boolean(params.properties) ? innerFullTextSearch(zbsearch, params, language, whereFiltersIDs) : [];
	const vectorIDs = innerVectorSearch(zbsearch, params, language, whereFiltersIDs);
	const hybridWeights = params.hybridWeights;
	return mergeAndRankResults(fullTextIDs, vectorIDs, params.term ?? "", hybridWeights);
}
function hybridSearch(zbsearch, params, language) {
	const timeStart = getNanosecondsTime();
	function performSearchLogic() {
		let uniqueTokenScores = innerHybridSearch(zbsearch, params, language);
		uniqueTokenScores = applyPinningRules(zbsearch, zbsearch.data.pinning, uniqueTokenScores, params.term);
		let facetsResults;
		if (params.facets && Object.keys(params.facets).length > 0) facetsResults = getFacets(zbsearch, uniqueTokenScores, params.facets);
		let groups;
		if (params.groupBy) groups = getGroups(zbsearch, uniqueTokenScores, params.groupBy);
		const offset = params.offset ?? 0;
		const limit = params.limit ?? 10;
		const results = fetchDocuments(zbsearch, uniqueTokenScores, offset, limit).filter(Boolean);
		const timeEnd = getNanosecondsTime();
		const returningResults = {
			count: uniqueTokenScores.length,
			elapsed: {
				raw: Number(timeEnd - timeStart),
				formatted: formatNanoseconds(timeEnd - timeStart)
			},
			hits: results,
			...facetsResults ? { facets: facetsResults } : {},
			...groups ? { groups } : {}
		};
		const includeVectors = params.includeVectors ?? false;
		const vectorProperties = Object.keys(zbsearch.data.index.vectorIndexes);
		setHitsVectors(zbsearch, returningResults.hits, includeVectors, vectorProperties);
		return returningResults;
	}
	async function executeSearchAsync() {
		if (zbsearch.beforeSearch) await runBeforeSearch(zbsearch.beforeSearch, zbsearch, params, language);
		const results = performSearchLogic();
		if (zbsearch.afterSearch) await runAfterSearch(zbsearch.afterSearch, zbsearch, params, language, results);
		return results;
	}
	if (zbsearch.beforeSearch?.length || zbsearch.afterSearch?.length) return executeSearchAsync();
	return performSearchLogic();
}
function getMaxScore(results) {
	let max = 0;
	const resultsLength = results.length;
	for (let i = 0; i < resultsLength; i++) {
		const score = results[i][1];
		if (score > max) max = score;
	}
	return max;
}
function normalizeScore(score, maxScore) {
	return maxScore > 0 ? score / maxScore : 0;
}
function hybridScoreBuilder(textWeight, vectorWeight) {
	return (textScore, vectorScore) => textScore * textWeight + vectorScore * vectorWeight;
}
function mergeAndRankResults(textResults, vectorResults, query, hybridWeights) {
	const maxTextScore = getMaxScore(textResults);
	const maxVectorScore = getMaxScore(vectorResults);
	const { text: textWeight, vector: vectorWeight } = hybridWeights && typeof hybridWeights.text === "number" && typeof hybridWeights.vector === "number" ? hybridWeights : getQueryWeights(query);
	const mergedResults = /* @__PURE__ */ new Map();
	const textResultsLength = textResults.length;
	const hybridScore = hybridScoreBuilder(textWeight, vectorWeight);
	for (let i = 0; i < textResultsLength; i++) {
		const [id, score] = textResults[i];
		const hybridScoreValue = hybridScore(normalizeScore(score, maxTextScore), 0);
		mergedResults.set(id, hybridScoreValue);
	}
	const vectorResultsLength = vectorResults.length;
	for (let i = 0; i < vectorResultsLength; i++) {
		const [resultId, score] = vectorResults[i];
		const normalizedScore = normalizeScore(score, maxVectorScore);
		const existingRes = mergedResults.get(resultId) ?? 0;
		mergedResults.set(resultId, existingRes + hybridScore(0, normalizedScore));
	}
	return [...mergedResults].sort(sortTokenScorePredicate);
}
function getQueryWeights(query) {
	return {
		text: .5,
		vector: .5
	};
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/search.js
function search(zbsearch, params, language) {
	const mode = params.mode ?? "fulltext";
	if (mode === "fulltext") return fullTextSearch(zbsearch, params, language);
	if (mode === "vector") return searchVector(zbsearch, params);
	if (mode === "hybrid") return hybridSearch(zbsearch, params);
	throw createError("INVALID_SEARCH_MODE", mode);
}
new Uint8Array(new Uint16Array([1]).buffer)[0];
new TextEncoder();
new TextDecoder("utf-8", { ignoreBOM: true });
function isSkipped(value) {
	const type = typeof value;
	return type === "undefined" || type === "function" || type === "symbol";
}
function numberLength(value) {
	if (Number.isInteger(value) && value < 0x38d7ea4c68000 && value > -0x38d7ea4c68000) {
		let digits = value < 0 ? 2 : 1;
		let rest = Math.abs(value);
		while (rest >= 10) {
			rest = Math.floor(rest / 10);
			digits++;
		}
		return digits;
	}
	return 22;
}
/**
* Estimates the JSON length of `value` by walking it, without serializing it. The walk stops as soon as the
* estimate passes `limit`, so measuring a huge structure only costs about `limit` worth of work: the result is
* then some number greater than `limit`. Strings are counted without escapes and non-integers as 22 characters,
* so this is an estimate, not an exact length.
*/
function estimateJsonLength(value, limit) {
	return measure(value, 0, limit);
}
function measure(value, total, limit) {
	switch (typeof value) {
		case "string": return total + value.length + 2;
		case "number": return total + numberLength(value);
		case "boolean": return total + 5;
		case "object": break;
		default: return total;
	}
	if (value === null) return total + 4;
	if (Array.isArray(value)) {
		total += 2;
		for (let i = 0; i < value.length; i++) {
			total = measure(value[i], total + 1, limit);
			if (total > limit) return total;
		}
		return total;
	}
	if (ArrayBuffer.isView(value)) return total + 2 + value.byteLength * 3;
	if (value instanceof Map || value instanceof Set) {
		total += 2;
		for (const item of value) {
			total = measure(item, total + 1, limit);
			if (total > limit) return total;
		}
		return total;
	}
	const toJSON = value.toJSON;
	if (typeof toJSON === "function") return measure(toJSON.call(value), total, limit);
	total += 2;
	for (const key in value) {
		if (!Object.hasOwn(value, key)) continue;
		const item = value[key];
		if (isSkipped(item)) continue;
		total = measure(item, total + key.length + 4, limit);
		if (total > limit) return total;
	}
	return total;
}
// node_modules/.pnpm/zbsearch@4.0.4/node_modules/zbsearch/dist/browser/methods/serialization.js
function loadStoreSettings(zbsearch, data) {
	if (data.store) zbsearch.store = resolveStoreConfig(data.store);
	zbsearch.caches = {};
}
function loadedStoreSettings(zbsearch, data) {
	return data.store ? resolveStoreConfig(data.store) : zbsearch.store;
}
var DEFAULT_CHUNK_SIZE = 524288;
var MAX_KEYS_TO_DESCEND = 32;
function isChunkedRawData(data) {
	return typeof data === "object" && data !== null && typeof data.version === "number" && Array.isArray(data.chunks);
}
function isPlainRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function splitArray(value, chunkSize, chunks) {
	let start = 0;
	let emitted = 0;
	while (start < value.length) {
		let end = start;
		let length = 2;
		while (end < value.length) {
			const pieceLength = isOmitted(value[end]) ? 4 : estimateJsonLength(value[end], chunkSize);
			if (length + pieceLength + 1 > chunkSize && end > start) break;
			length += pieceLength + 1;
			end++;
		}
		chunks.push(JSON.stringify(value.slice(start, end)));
		emitted++;
		start = end;
	}
	return emitted;
}
function splitRecord(value, chunkSize, chunks) {
	const keys = Object.keys(value);
	let start = 0;
	let emitted = 0;
	while (start < keys.length) {
		const slice = {};
		let length = 2;
		let end = start;
		while (end < keys.length) {
			const key = keys[end];
			if (isOmitted(value[key])) {
				end++;
				continue;
			}
			const cost = estimateJsonLength(value[key], chunkSize) + key.length + 4;
			if (length + cost > chunkSize && end > start) break;
			slice[key] = value[key];
			length += cost;
			end++;
		}
		if (end === start) end++;
		chunks.push(JSON.stringify(slice));
		emitted++;
		start = end;
	}
	return emitted;
}
function isOmitted(value) {
	const type = typeof value;
	return type === "undefined" || type === "function" || type === "symbol";
}
function hasToJSON(value) {
	return typeof value?.toJSON === "function";
}
function splitValue(value, path, chunkSize, chunks, parts) {
	if (isOmitted(value)) return;
	if (hasToJSON(value) || estimateJsonLength(value, chunkSize) <= chunkSize) {
		const serialized = JSON.stringify(value);
		if (serialized === void 0) return;
		parts.push({
			p: path,
			k: "value",
			n: 1
		});
		chunks.push(serialized);
		return;
	}
	if (Array.isArray(value)) {
		const n = splitArray(value, chunkSize, chunks);
		parts.push({
			p: path,
			k: "array",
			n
		});
		return;
	}
	if (isPlainRecord(value)) {
		const keys = Object.keys(value);
		if (keys.length <= MAX_KEYS_TO_DESCEND) {
			for (const key of keys) splitValue(value[key], [...path, key], chunkSize, chunks, parts);
			return;
		}
		const n = splitRecord(value, chunkSize, chunks);
		parts.push({
			p: path,
			k: "record",
			n
		});
		return;
	}
	const serialized = JSON.stringify(value);
	if (serialized === void 0) return;
	parts.push({
		p: path,
		k: "value",
		n: 1
	});
	chunks.push(serialized);
}
function toChunkedRawData(raw, chunkSize = DEFAULT_CHUNK_SIZE) {
	if (!Number.isInteger(chunkSize) || chunkSize < 1024) throw new TypeError(`chunkSize must be an integer of at least 1024, got "${chunkSize}"`);
	const chunks = [];
	const parts = [];
	splitValue(raw, [], chunkSize, chunks, parts);
	const header = {
		v: 2,
		parts
	};
	chunks.unshift(JSON.stringify(header));
	return {
		version: 2,
		chunks
	};
}
function containerAt(root, path) {
	let node = root;
	const full = ["root", ...path];
	for (let i = 0; i < full.length - 1; i++) {
		const key = full[i];
		if (!isPlainRecord(node[key])) node[key] = {};
		node = node[key];
	}
	return {
		parent: node,
		key: full[full.length - 1]
	};
}
function beginPart(root, part) {
	const { parent, key } = containerAt(root, part.p);
	if (part.k === "value") return {
		parent,
		key,
		target: null
	};
	const target = part.k === "array" ? [] : {};
	parent[key] = target;
	return {
		parent,
		key,
		target
	};
}
function applyPiece(slot, part, piece) {
	if (part.k === "value") {
		slot.parent[slot.key] = piece;
		return;
	}
	if (part.k === "array") {
		const target = slot.target;
		for (const item of piece) target.push(item);
		return;
	}
	Object.assign(slot.target, piece);
}
function readHeader(data) {
	if (data.version !== 2) throw new TypeError(`unsupported chunked index version ${data.version}, this build understands 2`);
	if (!data.chunks.length) throw new TypeError("chunked index is empty");
	return JSON.parse(data.chunks[0]);
}
function fromChunkedRawData(data) {
	const header = readHeader(data);
	const root = {};
	let cursor = 1;
	for (const part of header.parts) {
		const slot = beginPart(root, part);
		for (let i = 0; i < part.n; i++) applyPiece(slot, part, JSON.parse(data.chunks[cursor++]));
	}
	return root["root"];
}
function load(zbsearch, raw) {
	const data = isChunkedRawData(raw) ? fromChunkedRawData(raw) : raw;
	const previousIdStore = zbsearch.internalDocumentIDStore.save(zbsearch.internalDocumentIDStore);
	zbsearch.internalDocumentIDStore.load(zbsearch, data.internalDocumentIDStore);
	const index = zbsearch.index.load(zbsearch.internalDocumentIDStore, data.index, zbsearch.indexes);
	assertUnstoredPropertiesRemovable(zbsearch, index, loadedStoreSettings(zbsearch, data), previousIdStore);
	zbsearch.data.index = index;
	zbsearch.data.docs = zbsearch.documentsStore.load(zbsearch.internalDocumentIDStore, data.docs);
	zbsearch.data.sorting = zbsearch.sorter.load(zbsearch.internalDocumentIDStore, data.sorting);
	zbsearch.data.pinning = zbsearch.pinning.load(zbsearch.internalDocumentIDStore, data.pinning);
	zbsearch.tokenizer.language = data.language;
	loadStoreSettings(zbsearch, data);
}
function save(zbsearch, options) {
	const raw = {
		internalDocumentIDStore: zbsearch.internalDocumentIDStore.save(zbsearch.internalDocumentIDStore),
		index: zbsearch.index.save(zbsearch.data.index),
		docs: zbsearch.documentsStore.save(zbsearch.data.docs),
		sorting: zbsearch.sorter.save(zbsearch.data.sorting),
		pinning: zbsearch.pinning.save(zbsearch.data.pinning),
		language: zbsearch.tokenizer.language,
		...zbsearch.store ? { store: zbsearch.store } : {}
	};
	if (options?.format !== "chunked") return raw;
	return toChunkedRawData(raw, options.chunkSize ?? 524288);
}
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/advanced-8SKrWgR9.js
async function searchSimple(db, query, params = {}, locale) {
	return (await search(db, {
		term: query,
		tolerance: 1,
		...params,
		boost: {
			title: 2,
			..."boost" in params ? params.boost : void 0
		},
		where: removeUndefined({
			locale: locale ? { eq: locale } : void 0,
			...params.where
		})
	})).hits.map((hit) => ({
		type: "page",
		content: hit.document.title,
		breadcrumbs: hit.document.breadcrumbs,
		id: hit.document.url,
		url: hit.document.url
	}));
}
async function searchAdvanced(db, query, tag = [], { mode = "fulltext", limit = 60, ...override } = {}, locale) {
	if (typeof tag === "string") tag = [tag];
	const params = {
		limit,
		mode,
		...override,
		where: removeUndefined({
			tags: tag.length > 0 ? { containsAll: tag } : void 0,
			locale: locale ? { eq: locale } : void 0,
			...override.where
		}),
		groupBy: {
			properties: ["page_id"],
			maxResult: 8,
			...override.groupBy
		},
		properties: mode === "fulltext" ? ["content"] : ["content", "embeddings"]
	};
	if (query.length > 0) params.term = query;
	const result = await search(db, params);
	const list = [];
	for (const item of result.groups ?? []) {
		if (list.length >= limit) break;
		const pageId = item.values[0];
		const page = getByID(db, pageId);
		if (!page) continue;
		list.push({
			id: pageId,
			type: "page",
			content: page.content,
			breadcrumbs: page.breadcrumbs,
			url: page.url
		});
		for (const hit of item.result) {
			if (list.length >= limit) break;
			if (hit.document.type === "page") continue;
			list.push({
				id: hit.document.id.toString(),
				content: hit.document.content,
				breadcrumbs: hit.document.breadcrumbs,
				type: hit.document.type,
				url: hit.document.url,
				table: hit.document.table
			});
		}
	}
	return list;
}
export { RESERVED_VECTOR_INDEX_KEY as S, isVectorType as _, create as a, isAsyncFunction as b, getStoredDocument as c, addSearchablePropertyToIndex as d, runMultipleHook as f, isGeoPointType as g, isArrayType as h, save as i, isExcludedFromStore as l, getInternalDocumentId as m, searchSimple as n, trackFreezeChange as o, runSingleHook as p, load as r, getStoreLayout as s, searchAdvanced as t, addSortablePropertyToSorter as u, createError as v, yieldToEventLoop as x, getNested as y };

//# sourceMappingURL=advanced-8SKrWgR9-CAkKXgJ0.js.map