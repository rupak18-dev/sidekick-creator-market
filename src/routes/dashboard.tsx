import { Link, createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  head: () => ({
    meta: [
      { title: "Your space — Side-Kicks" },
      { name: "description", content: "The Side-Kicks creator dashboard is not part of this first preview." },
      { property: "og:title", content: "Your space — Side-Kicks" },
      { property: "og:description", content: "The Side-Kicks creator dashboard is not part of this first preview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="simple" />
      <main className="site-container flex flex-1 items-center justify-center py-12">
        <EmptyState
          title="Your creator space is up next."
          description="The Side-Kicks dashboard hasn’t been opened in this preview yet. The page here is only a placeholder—there are no accounts or creator settings saved."
          icon={<LayoutDashboard className="size-5" />}
        >
          <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Back to Side-Kicks
          </Link>
        </EmptyState>
      </main>
      <p className="pb-6 text-center text-xs text-muted-foreground">Side-Kicks · A little home for everything you create.</p>
    </div>
  );
}