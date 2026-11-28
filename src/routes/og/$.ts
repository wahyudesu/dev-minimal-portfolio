import { createFileRoute } from "@tanstack/react-router";
import { generateOGImage } from "fumadocs-ui/og/takumi";
import { appName } from "@/lib/shared";
import { profile } from "@/data/portfolio";

export const Route = createFileRoute("/og/$")({
  server: {
    handlers: {
      GET: async () => {
        return generateOGImage({
          title: profile.name,
          description: profile.role,
          site: appName,
          primaryColor: "#1d4ed8",
          primaryTextColor: "#ffffff",
          format: "webp",
        });
      },
    },
  },
});
