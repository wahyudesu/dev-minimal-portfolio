// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/url-BF81yL4m.js
function join(...paths) {
	let out = "";
	for (let p of paths) {
		if (out.length > 0) {
			if (p.startsWith("/")) p = p.slice(1);
			if (!out.endsWith("/")) out += "/";
		}
		out += p;
	}
	return out;
}
/**
* normalize URL into the Fumadocs standard form (`/slug-1/slug-2`).
*
* This includes URLs with trailing slashes.
*/
function normalizeUrl(url) {
	if (url.startsWith("http://") || url.startsWith("https://")) return url;
	if (!url.startsWith("/")) url = "/" + url;
	if (url.length > 1 && url.endsWith("/")) url = url.slice(0, -1);
	return url;
}
export { normalizeUrl as n, join as t };

//# sourceMappingURL=url-BF81yL4m-DOwotKs5.js.map