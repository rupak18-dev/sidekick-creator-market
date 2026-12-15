import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({
    meta: [
      { title: "Get started — Side-Kicks" },
      { name: "description", content: "Side-Kicks creator accounts are not available in this first preview." },
      { property: "og:title", content: "Get started — Side-Kicks" },
      { property: "og:description", content: "Side-Kicks creator accounts are not available in this first preview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="simple" />
      <main className="site-container flex flex-1 items-center justify-center py-12">
        <EmptyState
          title="A new little corner is coming."
          description="You’re looking at the first Side-Kicks preview. Creating an account isn’t available yet, but this is where your corner of the internet will begin."
          icon={<Sparkles className="size-5" />}
        >
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Explore Side-Kicks <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to="/login" className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            Log in
          </Link>
        </EmptyState>
      </main>
      <p className="pb-6 text-center text-xs text-muted-foreground">Side-Kicks · A little home for everything you create.</p>
    </div>
  );
}