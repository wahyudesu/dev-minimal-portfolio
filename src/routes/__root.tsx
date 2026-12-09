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
import { profile, socials } from "@/data/portfolio";
import { siteDescription, siteUrl } from "@/lib/shared";
import "@/styles/app.css";

const title = `${profile.name} — ${profile.role}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}${profile.avatar}`,
  jobTitle: profile.role,
  email: profile.email.replace(/^mailto:/, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Surabaya",
    addressCountry: "ID",
  },
  sameAs: socials.flatMap((social) => (social.href ? [social.href] : [])),
};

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
      { property: "og:image", content: `${siteUrl}/og` },
      {
        property: "og:image:alt",
        content: `${profile.name} — ${profile.role}`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: siteUrl },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: siteDescription },
      { name: "twitter:image", content: `${siteUrl}/og` },
      {
        name: "twitter:image:alt",
        content: `${profile.name} — ${profile.role}`,
      },
    ],
    links: [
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
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(personJsonLd),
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
