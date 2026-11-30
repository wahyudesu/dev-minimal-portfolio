import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { ArrowLeft } from "lucide-react";
import { Suspense, use } from "react";
import { getMDXComponents } from "@/components/mdx";
import { Button } from "@/components/ui/button";
import { docs, source } from "@/lib/source";

export const Route = createFileRoute("/work/$slug")({
  component: Page,
  loader: async ({ params }) => {
    const data = await serverLoader({ data: params.slug });
    await docs.getPage(data.path)?.preload();
    return data;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Wahyu Ikbal Maulana` },
            { name: "description", content: loaderData.description },
          ],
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

function Content({ path, slug }: { path: string; slug: string }) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  use(page.load());
  const MDX = page.body;
  const sourcePage = source.getPage([slug]);

  return (
    <>
      <header className="mt-6">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {page.company}
        </p>
        <h1 className="mt-1.5 font-heading text-2xl leading-tight font-normal tracking-normal text-balance text-foreground sm:text-3xl">
          {page.title}
        </h1>
        {page.description && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {page.description}
          </p>
        )}
      </header>

      <img
        src={page.image}
        alt={page.title}
        className="mt-8 aspect-16/10 w-full rounded-2xl border border-border object-cover"
      />

      <div className="prose mt-8 max-w-none">
        <MDX
          components={getMDXComponents({
            ...(sourcePage
              ? { a: createRelativeLink(source, sourcePage) }
              : null),
          })}
        />
      </div>
    </>
  );
}

function Page() {
  const { path, slug } = Route.useLoaderData();

  return (
    <article className="page-width py-10 sm:py-14">
      <Button
        variant="ghost"
        render={<Link to="/" />}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Button>

      <Suspense fallback={null}>
        <Content path={path} slug={slug} />
      </Suspense>
    </article>
  );
}
