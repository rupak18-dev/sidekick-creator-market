import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Link2,
  Sparkles,
  Store,
  UsersRound,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const features = [
  {
    number: "01",
    icon: Link2,
    title: "One link. Your whole world.",
    description:
      "Bring your best links together in one little home that feels like you.",
  },
  {
    number: "02",
    icon: Store,
    title: "Make room for what you make.",
    description:
      "Give your latest work, ideas, and offers a place to be discovered.",
  },
  {
    number: "03",
    icon: UsersRound,
    title: "Built around your people.",
    description:
      "Create a more personal hello for the community you’re growing.",
  },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Side-Kicks — One link for everything you create" },
      {
        name: "description",
        content:
          "A little home for everything you create, share, and sell. Side-Kicks brings your links and work together in one place.",
      },
      {
        property: "og:title",
        content: "Side-Kicks — One link for everything you create",
      },
      {
        property: "og:description",
        content:
          "One link for everything you create, share, and sell. Make a home for your work with Side-Kicks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <SiteHeader variant="landing" />

      <main>
        <section className="site-container landing-hero grid items-center gap-12 pb-20 pt-10 sm:gap-16 sm:pb-28 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pb-32 lg:pt-20">
          <div className="hero-copy relative z-10">
            <div className="eyebrow-pill mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold tracking-wide text-foreground shadow-sm">
              <span className="eyebrow-dot" aria-hidden="true" />
              YOUR CREATOR LIFE, ALL TOGETHER
            </div>
            <h1 className="max-w-[740px] text-[clamp(3.15rem,8vw,6.45rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
              One link for everything you create, share, and sell<span className="text-primary">.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Your work deserves more than a list of links. Make one lovely little
              home for all the things you do—and the people who love them.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/signup"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Get started <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/login"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                Log in
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-3 text-sm text-muted-foreground">
              <div className="avatar-stack flex items-center" aria-hidden="true">
                <span>✦</span>
                <span>✳</span>
                <span>↗</span>
              </div>
              <span>For the many things you’re becoming.</span>
            </div>
          </div>

          <div className="hero-art relative mx-auto w-full max-w-[610px]" role="img" aria-label="Illustration of a Side-Kicks creator page">
            <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
            <div className="hero-note hero-note-top rounded-2xl border border-border bg-card px-4 py-3 shadow-lg">
              <Sparkles className="size-4 text-primary" aria-hidden="true" />
              <span>All your good things, together</span>
            </div>
            <div className="creator-browser overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl">
              <div className="browser-toolbar flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                </div>
                <span className="browser-address rounded-full bg-secondary px-4 py-1.5 text-[10px] font-medium text-muted-foreground sm:text-xs">
                  your-link / all-the-good-stuff
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="creator-preview-grid grid grid-cols-[0.78fr_1.22fr] gap-3 p-3 sm:gap-5 sm:p-5">
                <div className="preview-sidebar rounded-2xl bg-secondary p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">YOUR PAGE</span>
                    <span className="preview-live rounded-full px-2 py-1 text-[9px] font-semibold">LIVE</span>
                  </div>
                  <div className="preview-avatar mt-6 flex size-12 items-center justify-center rounded-2xl text-lg font-semibold sm:size-14">S</div>
                  <p className="mt-4 text-sm font-semibold sm:text-base">Your name</p>
                  <p className="mt-1 text-[10px] text-muted-foreground sm:text-xs">@yourlittlecorner</p>
                  <p className="mt-3 text-[10px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">
                    A little place for all the things I make.
                  </p>
                  <div className="mt-5 space-y-2">
                    <div className="preview-link"><span className="preview-link-mark">↗</span><span>My latest work</span></div>
                    <div className="preview-link"><span className="preview-link-mark">✷</span><span>Come say hello</span></div>
                    <div className="preview-link"><span className="preview-link-mark">♡</span><span>Things I love</span></div>
                  </div>
                </div>
                <div className="preview-main min-w-0 rounded-2xl border border-border bg-background p-3 sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium text-muted-foreground sm:text-xs">A window into your world</p>
                      <h2 className="mt-1 text-lg font-semibold tracking-tight sm:text-2xl">Made by you.</h2>
                    </div>
                    <span className="preview-sparkle flex size-8 shrink-0 items-center justify-center rounded-xl" aria-hidden="true">
                      <Sparkles className="size-4" />
                    </span>
                  </div>
                  <div className="preview-feature mt-4 flex min-h-28 flex-col justify-between rounded-2xl p-3 sm:mt-5 sm:min-h-36 sm:p-4">
                    <div className="flex items-center justify-between text-[10px] font-medium">
                      <span>A little something new</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="preview-label rounded-full px-2 py-1 text-[9px] font-semibold">YOUR NEXT THING</span>
                      <p className="mt-2 text-base font-semibold leading-tight sm:text-xl">Put your newest idea here.</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
                    <div className="preview-tile rounded-xl border border-border p-2.5 sm:p-3">
                      <Compass className="size-4 text-primary" aria-hidden="true" />
                      <p className="mt-2 text-[10px] font-semibold sm:text-xs">Find your way</p>
                      <p className="mt-1 text-[9px] text-muted-foreground sm:text-[10px]">A link to your world</p>
                    </div>
                    <div className="preview-tile rounded-xl border border-border p-2.5 sm:p-3">
                      <Check className="size-4 text-primary" aria-hidden="true" />
                      <p className="mt-2 text-[10px] font-semibold sm:text-xs">Just your style</p>
                      <p className="mt-1 text-[9px] text-muted-foreground sm:text-[10px]">Made to feel like you</p>
                    </div>
                  </div>
                  <div className="preview-progress mt-3 flex items-center gap-2 sm:mt-4">
                    <span className="preview-progress-fill" />
                    <span className="preview-progress-line" />
                    <span className="preview-progress-line short" />
                  </div>
                </div>
              </div>
              <div className="creator-browser-footer flex items-center justify-between border-t border-border px-4 py-3 text-[10px] text-muted-foreground sm:px-5 sm:text-xs">
                <span>A sample of what’s possible</span>
                <span className="inline-flex items-center gap-1.5"><span className="eyebrow-dot" aria-hidden="true" /> A little more you</span>
              </div>
            </div>
            <div className="hero-note hero-note-bottom rounded-2xl border border-border bg-card px-4 py-3 shadow-lg">
              <span className="hero-note-icon"><ArrowDownRight className="size-4" aria-hidden="true" /></span>
              <span>One link, many directions</span>
            </div>
          </div>
        </section>

        <section id="features" className="features-section border-y border-border bg-secondary/60 py-20 sm:py-28">
          <div className="site-container">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-kicker">A home for your whole story</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-6xl">
                Not just a link.<br /><span className="text-primary">A little more you.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                A creator’s world is never just one thing. Side-Kicks helps it all feel like it belongs together.
              </p>
            </div>
            <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.number} className="feature-card rounded-[1.5rem] border border-border bg-card p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="feature-icon flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.16em] text-muted-foreground">{feature.number}</span>
                    </div>
                    <h3 className="mt-8 text-xl font-semibold tracking-tight sm:text-2xl">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{feature.description}</p>
                    <div className="feature-line mt-7" aria-hidden="true" />
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="for-creators" className="site-container py-20 sm:py-28">
          <div className="creator-callout grid items-center gap-8 overflow-hidden rounded-[2rem] border border-border bg-card p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:px-16">
            <div className="max-w-2xl">
              <p className="section-kicker">Your corner of the internet</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.055em] sm:text-5xl">
                For the many things you’re becoming.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Whether you teach, make, coach, create, or are still figuring it out—there’s room for all of it here.
              </p>
            </div>
            <div className="callout-sticker flex size-32 shrink-0 rotate-[-8deg] flex-col items-center justify-center rounded-[2rem] text-center sm:size-40" aria-label="Make a little room for everything you do">
              <Sparkles className="size-7" aria-hidden="true" />
              <span className="mt-2 max-w-24 text-sm font-semibold leading-tight">room for all of it</span>
            </div>
          </div>
        </section>

        <section id="get-started" className="closing-section relative overflow-hidden border-t border-border bg-foreground py-20 text-background sm:py-28">
          <div className="closing-decoration closing-decoration-one" aria-hidden="true" />
          <div className="closing-decoration closing-decoration-two" aria-hidden="true" />
          <div className="site-container relative z-10 text-center">
            <p className="closing-kicker">SIDE-KICKS, YOUR WAY</p>
            <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.06em] sm:text-6xl">
              Ready to make a little space for you?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-background/70 sm:text-lg">
              Your corner of the internet starts with one simple link.
            </p>
            <Link
              to="/signup"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              Get started <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer bg-foreground text-background">
        <div className="site-container flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="brand-wordmark text-background" aria-label="Side-Kicks home">
            side-kicks<span aria-hidden="true">.</span>
          </Link>
          <p className="text-xs text-background/60">A little home for everything you create.</p>
          <div className="flex items-center gap-5 text-xs text-background/70">
            <Link to="/login" className="transition hover:text-background">Log in</Link>
            <Link to="/signup" className="transition hover:text-background">Get started</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
