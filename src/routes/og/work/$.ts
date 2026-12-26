import { createFileRoute } from "@tanstack/react-router";
import { generateOGImage } from "fumadocs-ui/og/takumi";
import { appName, workPublished } from "@/lib/shared";
import { source } from "@/lib/source";

export const Route = createFileRoute("/og/work/$")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        if (!workPublished) return new Response(null, { status: 404 });

        const segments = new URL(request.url).pathname
          .split("/")
          .filter(Boolean)
          .slice(2);

        // `/og/work/<slugs...>/image.webp`
        const page = source.getPage(segments.slice(0, -1));
        if (!page) return new Response(null, { status: 404 });

        return generateOGImage({
          title: page.data.title,
          description: page.data.description,
          site: appName,
          format: "png",
        });
      },
    },
  },
});
