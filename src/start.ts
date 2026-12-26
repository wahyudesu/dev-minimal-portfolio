import { env } from "cloudflare:workers";
import { redirect } from "@tanstack/react-router";
import {
  createCsrfMiddleware,
  createMiddleware,
  createStart,
} from "@tanstack/react-start";
import { isMarkdownPreferred } from "fumadocs-core/negotiation";
import {
  aboutPage,
  contactPage,
  privacyPage,
  renderNotFoundMarkdown,
  renderPageMarkdown,
} from "@/lib/agent-docs";
import {
  homeMarkdown,
  servicesMarkdown,
  speakingMarkdown,
  workIndexMarkdown,
} from "@/lib/page-markdown";
import { workPublished } from "@/lib/shared";

const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

/** Pages that answer `Accept: text/markdown` with a markdown representation. */
const markdownRoutes: Record<string, () => string> = {
  "/": homeMarkdown,
  ...(workPublished ? { "/work": workIndexMarkdown } : {}),
  "/jasa-ai": servicesMarkdown,
  "/pembicara-ai": speakingMarkdown,
  "/about": () => renderPageMarkdown(aboutPage),
  "/contact": () => renderPageMarkdown(contactPage),
  "/privacy": () => renderPageMarkdown(privacyPage),
};

const workDetailPattern = /^\/work\/[^/]+$/;

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

const securityHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const securityMiddleware = createMiddleware().server(async ({ next }) => {
  const result = await next();
  const headers = new Headers(result.response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) {
    headers.set(name, value);
  }
  return {
    ...result,
    response: new Response(result.response.body, {
      status: result.response.status,
      statusText: result.response.statusText,
      headers,
    }),
  };
});

function normalizePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

function appendVary(headers: Headers, value: string) {
  const current = headers.get("Vary");
  if (!current) {
    headers.set("Vary", value);
    return;
  }
  const existing = current.split(",").map((part) => part.trim().toLowerCase());
  if (!existing.includes(value.toLowerCase())) {
    headers.set("Vary", `${current}, ${value}`);
  }
}

function markdownResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
      "Cache-Control": "public, max-age=300",
      Vary: "Accept",
    },
  });
}

const llmMiddleware = createMiddleware().server(async ({ next, request }) => {
  if (request.method !== "GET") return next();

  const url = new URL(request.url);
  const path = normalizePath(url.pathname);
  const wantsMarkdown = isMarkdownPreferred(request);
  const isWorkDetail =
    workPublished && workDetailPattern.test(path) && !path.endsWith(".md");

  if (wantsMarkdown) {
    const build = markdownRoutes[path];
    if (build) return markdownResponse(build());

    // Case studies already have a per-page markdown mirror at `<slug>.md`.
    if (isWorkDetail) {
      url.pathname = `${path}.md`;
      throw redirect({ href: url.href, headers: { Vary: "Accept" } });
    }
  }

  // These pages are prerendered to static HTML at build time. Serving the
  // asset avoids re-rendering the whole page in the Worker on every request
  // (the homepage SSR exceeds the Workers CPU limit).
  if (import.meta.env.PROD && (path in markdownRoutes || isWorkDetail)) {
    const assetUrl = new URL(
      path === "/" ? "/index.html" : `${path}/index.html`,
      url.origin,
    );
    const asset = await env.ASSETS.fetch(assetUrl);
    if (asset.ok) {
      const headers = new Headers(asset.headers);
      appendVary(headers, "Accept");
      return new Response(asset.body, {
        status: asset.status,
        statusText: asset.statusText,
        headers,
      });
    }
  }

  const result = await next();
  const { response } = result;

  // A missing page still answers agents in their preferred format. The Start
  // handler rejects a non-HTML `Accept` with 406 before routing, so both
  // statuses mean "no page here" for page-like paths.
  const pageLike =
    !path.startsWith("/api/") &&
    !path.startsWith("/og") &&
    !/\.[a-z0-9]+$/i.test(path);
  if (
    wantsMarkdown &&
    (response.status === 404 || (response.status === 406 && pageLike))
  ) {
    return markdownResponse(renderNotFoundMarkdown(path), 404);
  }

  if (path in markdownRoutes || isWorkDetail) {
    // The URL has two representations, so shared caches must key on Accept.
    const headers = new Headers(response.headers);
    appendVary(headers, "Accept");
    return {
      ...result,
      response: new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      }),
    };
  }

  return result;
});

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [securityMiddleware, csrfMiddleware, llmMiddleware],
  };
});
