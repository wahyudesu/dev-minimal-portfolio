import { createFileRoute } from "@tanstack/react-router";
import { ContentPageView } from "@/components/content-page";
import { privacyPage } from "@/lib/agent-docs";
import { breadcrumbNode, jsonLd } from "@/lib/schema";
import { siteUrl } from "@/lib/shared";

const path = "/privacy";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `${privacyPage.title} — Wahyu Ikbal Maulana` },
      { name: "description", content: privacyPage.description },
      { property: "og:title", content: privacyPage.title },
      { property: "og:description", content: privacyPage.description },
      { property: "og:url", content: `${siteUrl}${path}` },
      { property: "og:image", content: `${siteUrl}/og` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}${path}` }],
    scripts: jsonLd(
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Privacy", path },
      ]),
      {
        "@type": "WebPage",
        "@id": `${siteUrl}${path}#page`,
        url: `${siteUrl}${path}`,
        name: privacyPage.title,
        description: privacyPage.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
    ),
  }),
  component: () => <ContentPageView page={privacyPage} />,
});
