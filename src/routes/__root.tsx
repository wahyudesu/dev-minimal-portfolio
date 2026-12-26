import { DirectionProvider } from "@base-ui/react/direction-provider";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { Agentation } from "agentation";
import { TanstackProvider } from "fumadocs-core/framework/tanstack";
import { ThemeProvider } from "next-themes";
import { AgentTools } from "@/components/agent-tools";
import { NotFound } from "@/components/not-found";
import { PortfolioShell } from "@/components/side-panels";
import { profile } from "@/data/portfolio";
import {
  jsonLd,
  organizationNode,
  personNode,
  profilePageNode,
  websiteNode,
} from "@/lib/schema";
import {
  isIndonesianRoute,
  siteDescription,
  siteUrl,
  workPublished,
} from "@/lib/shared";
import openRundeRegular from "@/styles/fonts/OpenRunde-Regular.woff2?url";
import sourceSerif from "@/styles/fonts/source-serif-4-latin.woff2?url";
import "@/styles/app.css";

const title = `${profile.name} — AI Engineer & AI Speaker, Surabaya`;
const ogImage = `${siteUrl}/og`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: siteDescription },
      { name: "author", content: profile.name },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: profile.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: siteUrl },
      { property: "og:title", content: title },
      { property: "og:description", content: siteDescription },
      { property: "og:image", content: ogImage },
      { property: "og:image:secure_url", content: ogImage },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: title,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: siteUrl },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: siteDescription },
      { name: "twitter:image", content: ogImage },
      {
        name: "twitter:image:alt",
        content: title,
      },
    ],
    links: [
      {
        rel: "preload",
        href: openRundeRegular,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: sourceSerif,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "canonical", href: siteUrl },
      {
        rel: "ard",
        type: "application/json",
        href: `${siteUrl}/.well-known/ard.json`,
      },
      ...(workPublished
        ? [
            {
              rel: "alternate",
              type: "text/markdown",
              href: `${siteUrl}/llms-full.txt`,
              title: "Full site as markdown",
            },
          ]
        : []),
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        sizes: "180x180",
      },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        src: "https://rybbit.wahyuikbal.com/api/script.js?siteId=846994411821",
        defer: true,
        // Sample rate 0 stops Rybbit from ever fetching replay.js (rrweb),
        // while pageview analytics keep working. Raise it to re-enable.
        "data-replay-sample-rate": "0",
      },
      ...jsonLd(
        personNode(),
        organizationNode(),
        websiteNode(),
        profilePageNode(),
      ),
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const lang = isIndonesianRoute(pathname) ? "id" : "en";

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script>document.documentElement.dataset.js=''</script>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="portfolio-theme"
          disableTransitionOnChange
        >
          <TanstackProvider>
            <DirectionProvider direction="ltr">
              <PortfolioShell>
                <Outlet />
              </PortfolioShell>
            </DirectionProvider>
          </TanstackProvider>
        </ThemeProvider>
        <AgentTools />
        <Scripts />

        {import.meta.env.DEV && <Agentation />}
      </body>
    </html>
  );
}
