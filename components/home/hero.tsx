import Link from "next/link";
import { ArrowRight, BadgeCheck, Sparkles } from "lucide-react";
import type { Post } from "@/types/post";

interface HeroProps {
  dailyDeal?: Post | null;
}

export function Hero({ dailyDeal }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(22,163,74,0.16),transparent_40%)]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(22,163,74,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(22,163,74,0.08)_1px,transparent_1px)] bg-[size:22px_22px] opacity-40" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Curated lifetime software deals for founders and creators
          </div>
          <div className="space-y-6">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Buy better software once, not every month.
            </h1>
            <p className="max-w-2xl text-lg text-foreground/70 sm:text-xl">
              Lifetime Deals Review helps you spot the best SaaS deals with transparent ratings,
              honest pros and cons, and quick verdicts before you spend.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.01]"
            >
              Explore Reviews
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin/posts/new"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
            >
              Publish a New Review
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              "Detailed rating breakdowns",
              "Affiliate offers with clear status badges",
              "Fast, skimmable pros and cons tables"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-3xl border border-border bg-card/90 p-4">
                <BadgeCheck className="mt-0.5 h-5 w-5 text-primary" />
                <p className="text-sm text-foreground/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
        {dailyDeal && (
          <div className="rounded-[2rem] border border-border bg-card p-6 shadow-glow">
            <div className="space-y-4 rounded-[1.5rem] border border-border/80 bg-background p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Featured Deal
                </span>
                <div className="flex items-center gap-2">
                  {dailyDeal.savings && (
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {dailyDeal.savings}
                    </span>
                  )}
                  {dailyDeal.price && (
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {dailyDeal.price}
                    </span>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">{dailyDeal.title}</h3>
                <p className="line-clamp-2 text-sm text-foreground/70">
                  {dailyDeal.excerpt}
                </p>
              </div>
              <div className="grid gap-4 rounded-3xl border border-border bg-card p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">Rating</p>
                  <p className="mt-2 text-3xl font-semibold text-primary">
                    {dailyDeal.rating.toFixed(1)}/5
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/50">Category</p>
                  <p className="mt-2 text-sm text-foreground/70">{dailyDeal.category}</p>
                </div>
              </div>
              <div className="rounded-3xl bg-muted p-4 text-sm text-foreground/75">
                {dailyDeal.excerpt}
              </div>
              <Link
                href={`/blog/${dailyDeal.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.01]"
              >
                Read Full Review
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
