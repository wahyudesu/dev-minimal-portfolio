import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { workPublished } from "./src/lib/features.ts";

export default defineConfig({
  server: {
    port: 3000,
  },
  optimizeDeps: {
    // Pre-bundle the fumadocs macro: discovering it on the first SSR request
    // re-runs the optimizer mid-request and breaks the SSR module graph.
    include: ["fumadocs-mdx/runtime/macro"],
  },
  environments: {
    // Top-level optimizeDeps only applies to the client environment. The SSR
    // environment is defined by the Start plugin, so it needs its own include;
    // otherwise the macro is discovered mid-request and re-optimizing swaps the
    // React bundle out from under the router (Invalid hook call).
    ssr: {
      optimizeDeps: {
        include: ["fumadocs-mdx/runtime/macro"],
      },
    },
  },
  plugins: [
    fumadocsMdx(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    tanstackStart({
      // External stylesheet: the document drops ~230 kB and the CSS is hashed,
      // so it is cached across pages and repeat visits.
      server: { build: { inlineCss: false } },
      prerender: {
        enabled: true,
        filter: (page) => workPublished || !page.path.startsWith("/work"),
      },
    }),
    react(),
    // please see https://tanstack.com/start/latest/docs/framework/react/guide/hosting#nitro for guides on hosting
    // nitro({
    //   preset: 'cloudflare',
    // }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: {
      tslib: "tslib/tslib.es6.js",
    },
  },
});
