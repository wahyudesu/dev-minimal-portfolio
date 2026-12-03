import { createFileRoute, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import docsCss from "@/styles/docs.css?url";
import { source } from "@/lib/source";

export const Route = createFileRoute("/work/$slug")({
  loader: async ({ params }) => await serverLoader({ data: params.slug }),
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Wahyu Ikbal Maulana` },
            { name: "description", content: loaderData.description },
          ],
          links: [{ rel: "stylesheet", href: docsCss }],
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
    };
  });
