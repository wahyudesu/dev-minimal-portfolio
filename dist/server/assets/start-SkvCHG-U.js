import { n as createMiddleware, t as createCsrfMiddleware } from "./createCsrfMiddleware-DQNffyD7.js";
import { m as isPromise } from "./utils-DCkxuH8w.js";
import { r as redirect } from "./redirect-aNnXGE0H.js";
import "./shared-Dt-6vEKE.js";
// node_modules/.pnpm/@tanstack+start-client-core@1.170.39/node_modules/@tanstack/start-client-core/dist/esm/createStart.js
function dedupeSerializationAdapters(deduped, serializationAdapters) {
	for (let i = 0, len = serializationAdapters.length; i < len; i++) {
		const current = serializationAdapters[i];
		if (!deduped.has(current)) {
			deduped.add(current);
			if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
		}
	}
}
function dedupeOptions(options) {
	if (options.serializationAdapters) {
		const deduped = /* @__PURE__ */ new Set();
		dedupeSerializationAdapters(deduped, options.serializationAdapters);
		options.serializationAdapters = Array.from(deduped);
	}
	return options;
}
var createStart = (getOptions) => {
	return {
		getOptions: () => {
			const options = getOptions();
			return isPromise(options) ? Promise.resolve(options).then(dedupeOptions) : dedupeOptions(options);
		},
		createMiddleware
	};
};
// node_modules/.pnpm/fumadocs-core@16.19.7_@mdx-js+mdx@3.1.1_supports-color@10.2.2__@tanstack+react-router@1_1f378f292704fef394ffbe1f58f92e65/node_modules/fumadocs-core/dist/negotiation/index.js
/**
* Parse an `Accept` header into its media types and quality values.
*
* Media types the client didn't rank explicitly default to `q=1`.
*/
function parseAccept(header) {
	const entries = [];
	for (const section of header.split(",")) {
		const [rawMediaType, ...params] = section.split(";");
		const mediaType = rawMediaType.trim().toLowerCase();
		if (mediaType.length === 0) continue;
		let quality = 1;
		for (const param of params) {
			const separator = param.indexOf("=");
			if (separator === -1 || param.slice(0, separator).trim().toLowerCase() !== "q") continue;
			const parsed = Number.parseFloat(param.slice(separator + 1));
			if (!Number.isNaN(parsed)) quality = parsed;
		}
		entries.push({
			mediaType,
			quality
		});
	}
	return entries;
}
function isMarkdownPreferred(request, options) {
	const { markdownMediaTypes = [
		"text/plain",
		"text/markdown",
		"text/x-markdown"
	] } = options ?? {};
	const accept = request.headers.get("accept");
	if (!accept) return false;
	let markdown = 0;
	let html = 0;
	for (const { mediaType, quality } of parseAccept(accept)) {
		if (quality <= 0) continue;
		if (markdownMediaTypes.includes(mediaType)) markdown = Math.max(markdown, quality);
		else if (mediaType === "text/html" || mediaType === "text/*" || mediaType === "*/*") html = Math.max(html, quality);
	}
	return markdown > 0 && markdown >= html;
}
// src/start.ts
var csrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var llmMiddleware = createMiddleware().server(({ next, request }) => {
	const url = new URL(request.url);
	if (url.pathname.startsWith("/work") && !/\.(md|txt)$/.test(url.pathname) && isMarkdownPreferred(request)) {
		url.pathname += ".md";
		throw redirect({
			href: url.href,
			headers: { Vary: "Accept" }
		});
	}
	return next();
});
var startInstance = createStart(() => {
	return { requestMiddleware: [csrfMiddleware, llmMiddleware] };
});
export { startInstance };

//# sourceMappingURL=start-SkvCHG-U.js.map