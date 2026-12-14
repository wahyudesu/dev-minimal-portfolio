import { createFileRoute } from "@tanstack/react-router";
import { renderProfileOg } from "@/lib/og";

export const Route = createFileRoute("/og/$")({
  server: {
    handlers: {
      GET: () => renderProfileOg(),
    },
  },
});
