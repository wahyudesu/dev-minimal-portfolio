import { createFileRoute } from "@tanstack/react-router";
import { ContentPageView } from "@/components/content-page";
import { contactPage } from "@/lib/agent-docs";
import { breadcrumbNode, jsonLd } from "@/lib/schema";
import { siteUrl } from "@/lib/shared";

const path = "/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `${contactPage.title} — Wahyu Ikbal Maulana` },
      { name: "description", content: contactPage.description },
      { property: "og:title", content: contactPage.title },
      { property: "og:description", content: contactPage.description },
      { property: "og:url", content: `${siteUrl}${path}` },
      { property: "og:image", content: `${siteUrl}/og` },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}${path}` }],
    scripts: jsonLd(
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Contact", path },
      ]),
      {
        "@type": "ContactPage",
        "@id": `${siteUrl}${path}#page`,
        url: `${siteUrl}${path}`,
        name: contactPage.title,
        description: contactPage.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
      },
    ),
  }),
  component: () => <ContentPageView page={contactPage} />,
});
