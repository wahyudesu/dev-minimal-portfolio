import { llms, loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/lucide-icons";
import { pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";
import { docsRoute } from "./shared";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    async: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
    schema: pageSchema.extend({
      /** Every work entry names the company it was built for. */
      company: z.string(),
      /** Cover image path under /public, required for every entry. */
      image: z.string(),
      tags: z.array(z.string()).default([]),
      /** Overrides the "Read case study" target for entries without a full case-study page. */
      href: z.string().optional(),
      /** Predefined card background color; falls back to a neutral gray when absent. */
      tint: z.string().optional(),
    }),
  },
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  plugins: [lucideIconsPlugin()],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
