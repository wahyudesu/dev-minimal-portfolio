import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { breadcrumbNode, jsonLd, techArticleNode } from "@/lib/schema";
import { getPageImageUrl, siteUrl } from "@/lib/shared";
import { source } from "@/lib/source";
import docsCss from "@/styles/docs.css?url";

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => await serverLoader({ data: params.slug }),
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Wahyu Ikbal Maulana` },
            { name: "description", content: loaderData.description },
            { property: "og:type", content: "article" },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.description },
            {
              property: "og:url",
              content: `${siteUrl}/work/${loaderData.slug}`,
            },
            {
              property: "og:image",
              content: `${siteUrl}${loaderData.ogImage}`,
            },
            { property: "og:image:type", content: "image/png" },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: loaderData.title },
            {
              name: "twitter:image",
              content: `${siteUrl}${loaderData.ogImage}`,
            },
          ],
          links: [
            {
              rel: "canonical",
              href: `${siteUrl}/work/${loaderData.slug}`,
            },
            {
              rel: "alternate",
              type: "text/markdown",
              href: `${siteUrl}/work/${loaderData.slug}.md`,
              title: `${loaderData.title} as markdown`,
            },
            { rel: "stylesheet", href: docsCss },
          ],
          scripts: jsonLd(
            breadcrumbNode([
              { name: "Home", path: "/" },
              { name: "Selected Work", path: "/work" },
              { name: loaderData.title, path: `/work/${loaderData.slug}` },
            ]),
            techArticleNode({
              slug: loaderData.slug,
              title: loaderData.title,
              description: loaderData.description,
              image: loaderData.ogImage,
              company: loaderData.company,
            }),
          ),
        }
      : { meta: [] },
});

const serverLoader = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const page = source.getPage([slug]);
    if (!page) throw notFound();

    return {
      path: page.path,
      slug,
      title: page.data.title,
      description: page.data.description ?? "",
      company: page.data.company,
      image: page.data.image,
      ogImage: getPageImageUrl(page).url,
    };
  });
