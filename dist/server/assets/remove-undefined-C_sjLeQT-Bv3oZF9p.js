// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/remove-undefined-C_sjLeQT.js
function removeUndefined(value, deep = false) {
	const obj = value;
	for (const key in obj) {
		if (obj[key] === void 0) delete obj[key];
		if (!deep) continue;
		const entry = obj[key];
		if (isPlainObject(entry)) {
			removeUndefined(entry, deep);
			continue;
		}
		if (Array.isArray(entry)) {
			for (const item of entry) if (isPlainObject(item)) removeUndefined(item, deep);
		}
	}
	return value;
}
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null;
}
export { removeUndefined as t };

//# sourceMappingURL=remove-undefined-C_sjLeQT-Bv3oZF9p.js.map