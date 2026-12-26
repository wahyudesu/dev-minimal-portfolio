import { createFileRoute } from "@tanstack/react-router";
import { siteUrl, workPublished } from "@/lib/shared";
import { source } from "@/lib/source";

/**
 * Generated sitemap. Hand-written sitemaps drift as soon as a page is added;
 * this one always lists the work collection plus the static pages.
 */
const staticRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...(workPublished
    ? [{ path: "/work", changefreq: "monthly", priority: "0.8" }]
    : []),
  { path: "/jasa-ai", changefreq: "monthly", priority: "0.9" },
  { path: "/pembicara-ai", changefreq: "monthly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/contact", changefreq: "monthly", priority: "0.6" },
  { path: "/privacy", changefreq: "yearly", priority: "0.4" },
];

function escapeXml(value: string) {
  return value.replace(
    /[<>&'"]/g,
    (char) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[char] ?? char,
  );
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const lastmod = new Date().toISOString().slice(0, 10);

        const staticEntries = staticRoutes.map(
          (route) => `  <url>
    <loc>${escapeXml(`${siteUrl}${route.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
        );

        const workEntries = workPublished
          ? source.getPages().map(
              (page) => `  <url>
    <loc>${escapeXml(`${siteUrl}${page.url}`)}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`,
            )
          : [];

        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticEntries, ...workEntries].join("\n")}
</urlset>
`;

        return new Response(body, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=86400",
          },
        });
      },
    },
  },
});
