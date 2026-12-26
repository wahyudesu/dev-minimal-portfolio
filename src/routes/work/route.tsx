import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { workPublished } from "@/lib/shared";

export const Route = createFileRoute("/work")({
  beforeLoad: () => {
    if (!workPublished) throw notFound();
  },
  component: WorkLayout,
});

function WorkLayout() {
  return (
    <div className="flex min-h-screen shrink-0 flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
