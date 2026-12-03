import { createServerFn } from "@tanstack/react-start";
import { docsRoute } from "@/lib/shared";
import { source } from "@/lib/source";

export type WorkItem = {
  slug: string;
  title: string;
  description: string;
  company: string;
  image: string;
  tags: string[];
  /** When set, "Read case study" points here instead of /work/$slug. */
  href?: string;
  /** Predefined card background color; falls back to a neutral gray when absent. */
  tint?: string;
};

/** Slugs in the order defined by content/docs/meta.json. */
function pageOrder(): string[] {
  const slugs: string[] = [];

  const visit = (nodes: ReturnType<typeof source.getPageTree>["children"]) => {
    for (const node of nodes) {
      if (node.type === "page") {
        slugs.push(node.url.replace(`${docsRoute}/`, ""));
      } else if (node.type === "folder") {
        if (node.index) {
          slugs.push(node.index.url.replace(`${docsRoute}/`, ""));
        }
        visit(node.children);
      }
    }
  };

  visit(source.getPageTree().children);
  return slugs;
}

/** Work entries straight from the MDX collection, ordered by meta.json. */
export const loadWorkItems = createServerFn({ method: "GET" }).handler(
  (): WorkItem[] => {
    const pages = new Map(
      source.getPages().flatMap((page) => {
        const slug = page.slugs[0];
        return slug ? [[slug, page] as const] : [];
      }),
    );
    const seen = new Set<string>();
    const items: WorkItem[] = [];

    const push = (slug: string) => {
      const page = pages.get(slug);
      if (!page || seen.has(slug)) return;
      seen.add(slug);
      items.push({
        slug,
        title: page.data.title,
        description: page.data.description ?? "",
        company: page.data.company,
        image: page.data.image,
        tags: page.data.tags,
        href: page.data.href,
        tint: page.data.tint,
      });
    };

    for (const slug of pageOrder()) push(slug);
    // Pages not listed in meta.json still render, after the ordered ones.
    for (const slug of pages.keys()) push(slug);

    return items;
  },
);
