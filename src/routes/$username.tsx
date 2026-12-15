import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, AtSign } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/$username")({
  component: CreatorPage,
  head: ({ params }) => {
    const pageTitle = `${params.username} — Side-Kicks`;
    const description = "This Side-Kicks creator page is a placeholder for the first preview.";

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: description },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
});

function CreatorPage() {
  const { username } = Route.useParams();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="simple" />
      <main className="site-container flex flex-1 items-center justify-center py-12">
        <EmptyState
          title="This little page is not live yet."
          description={`“${username}” is a preview address, not a published creator page. Side-Kicks creator pages are coming in a later phase.`}
          icon={<AtSign className="size-5" />}
        >
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Back to Side-Kicks <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </EmptyState>
      </main>
      <p className="pb-6 text-center text-xs text-muted-foreground">A little home for everything you create. Side-Kicks.</p>
    </div>
  );
}