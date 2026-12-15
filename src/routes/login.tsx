import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Log in — Side-Kicks" },
      { name: "description", content: "Sign-in is not part of this Side-Kicks preview yet." },
      { property: "og:title", content: "Log in — Side-Kicks" },
      { property: "og:description", content: "Sign-in is not part of this Side-Kicks preview yet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function LoginPage() {
  return (
    <PageFrame>
      <EmptyState
        title="Your space is taking shape."
        description="This first Side-Kicks preview is for exploring the idea. Signing in isn’t available yet, so there’s no account to open just now."
        icon={<LockKeyhole className="size-5" />}
      >
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          Back to Side-Kicks <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link to="/signup" className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-sm font-semibold transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          What’s next?
        </Link>
      </EmptyState>
    </PageFrame>
  );
}

function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader variant="simple" />
      <main className="site-container flex flex-1 items-center justify-center py-12">{children}</main>
      <p className="pb-6 text-center text-xs text-muted-foreground">Side-Kicks · A little home for everything you create.</p>
    </div>
  );
}