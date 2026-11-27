import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { NotFound } from "@/components/not-found";
import { PortfolioShell } from "@/components/side-panels";
import appCss from "@/styles/app.css?url";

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
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-screen flex-col">
        <RootProvider
          theme={{
            attribute: "class",
            defaultTheme: "light",
            enableSystem: false,
            storageKey: "portfolio-theme",
            disableTransitionOnChange: true,
            hotKey: false,
          }}
        >
          <PortfolioShell>
            <Outlet />
          </PortfolioShell>
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
