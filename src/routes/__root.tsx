import { DirectionProvider } from "@base-ui/react/direction-provider";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { Agentation } from "agentation";
import { TanstackProvider } from "fumadocs-core/framework/tanstack";
import { ThemeProvider } from "next-themes";
import { NotFound } from "@/components/not-found";
import { PortfolioShell } from "@/components/side-panels";
import "@/styles/app.css";

const siteUrl = "https://wahyuikbal.com";
const description =
  "AI/ML engineer helping growing and enterprise companies build solutions that actually work — from data security to production. Leading TechFusion and a coding club at KaburAjaDulu, creating content, and contributing to open source.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Wahyu Ikbal Maulana — AI/ML Engineer" },
      { name: "description", content: description },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:title", content: "Wahyu Ikbal Maulana — AI/ML Engineer" },
      { property: "og:description", content: description },
      { property: "og:image", content: `${siteUrl}/og` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: siteUrl },
      {
        name: "twitter:title",
        content: "Wahyu Ikbal Maulana — AI/ML Engineer",
      },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${siteUrl}/og` },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        src: "https://rybbit.wahyuikbal.com/api/script.js?siteId=846994411821",
        defer: true,
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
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
        <Scripts />

        {/* Soft blur pinned to the bottom edge of the viewport. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16 bg-linear-to-t/oklab from-background to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_top_in_oklab,black,transparent)] [-webkit-mask-image:linear-gradient(to_top_in_oklab,black,transparent)] sm:h-28"
        />

        {import.meta.env.DEV && <Agentation />}
      </body>
    </html>
  );
}
