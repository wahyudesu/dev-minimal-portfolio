import { createFileRoute } from "@tanstack/react-router";
import { ContentPageView } from "@/components/content-page";
import { aboutPage } from "@/lib/agent-docs";
import { breadcrumbNode, jsonLd } from "@/lib/schema";
import { siteUrl } from "@/lib/shared";

const path = "/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `${aboutPage.title} — Wahyu Ikbal Maulana` },
      { name: "description", content: aboutPage.description },
      { property: "og:title", content: aboutPage.title },
      { property: "og:description", content: aboutPage.description },
      { property: "og:url", content: `${siteUrl}${path}` },
      { property: "og:image", content: `${siteUrl}/og` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}${path}` }],
    scripts: jsonLd(
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "About", path },
      ]),
      {
        "@type": "AboutPage",
        "@id": `${siteUrl}${path}#page`,
        url: `${siteUrl}${path}`,
        name: aboutPage.title,
        description: aboutPage.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
      },
    ),
  }),
  component: () => <ContentPageView page={aboutPage} />,
});
