import { createFileRoute } from "@tanstack/react-router";
import { workPublished } from "@/lib/shared";
import { docsLlms } from "@/lib/source";

export const Route = createFileRoute("/work/{$slug}.md")({
  server: {
    handlers: {
      GET: async ({ request }) =>
        workPublished
          ? ((await docsLlms.serve(new URL(request.url).pathname)) ??
            new Response(null, { status: 404 }))
          : new Response(null, { status: 404 }),
    },
  },
});
