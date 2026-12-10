import { createFileRoute } from "@tanstack/react-router";
import { generateOGImage } from "fumadocs-ui/og/takumi";
import { profile } from "@/data/portfolio";
import { appName } from "@/lib/shared";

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
          format: "png",
        });
      },
    },
  },
});
