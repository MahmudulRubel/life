import { Star, Tag, ShieldCheck, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ReviewSummaryProps {
  rating: number;
  dealStatus: "active" | "expired";
  category: string;
  tags: string[];
}

function getCategoryIcon(category: string) {
  const icons: Record<string, string> = {
    AI: "🤖", SEO: "🔍", Sales: "📈", Marketing: "📣",
    Video: "🎥", Design: "🎨", Productivity: "⚡", Finance: "💰",
    "Customer Support": "💬",
  };
  return icons[category] || "📦";
}

export function ReviewSummary({ rating, dealStatus, category, tags }: ReviewSummaryProps) {
  return (
    <aside className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card lg:sticky lg:top-24">
      {/* Score */}
      <div className="p-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Rating</p>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="text-5xl font-bold tracking-tight text-primary">{rating.toFixed(1)}</span>
          <div className="flex flex-col items-start gap-0.5">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${i + 1 <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-foreground/20"}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-foreground/60">out of 5</span>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Status</p>
        <div className="mt-2 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
              dealStatus === "active"
                ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-foreground/5 text-foreground/60"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${dealStatus === "active" ? "bg-green-500" : "bg-foreground/30"}`} />
            {dealStatus === "active" ? "Active Deal" : "Expired"}
          </span>
          <ShieldCheck className="h-4 w-4 text-green-500" />
        </div>
        <p className="mt-1.5 text-xs text-foreground/60">60-day money-back guarantee</p>
      </div>

      {/* Category */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Category</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium">
          <span aria-hidden="true">{getCategoryIcon(category)}</span> {category}
        </p>
      </div>

      {/* Tags */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60">Tags</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 8).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-foreground/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Browse more CTA */}
      <div className="p-5">
        <Link
          href="/blog"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground/70 transition hover:border-primary hover:text-primary"
        >
          Browse all reviews <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </aside>
  );
}
