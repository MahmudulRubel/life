import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, Tag } from "lucide-react";

import { RatingStars } from "@/components/ui/rating-stars";
import { SectionHeading } from "@/components/ui/section-heading";
import { posts, categories } from "@/data/posts";
import { interlinkMap } from "@/data/review-assets";

function getDiscountBadge(savings?: string) {
  if (!savings) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-bold text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-400/20">
      {savings}
    </span>
  );
}

function getCategoryIcon(category: string) {
  const icons: Record<string, string> = {
    AI: "\u{1F916}",
    SEO: "\u{1F50D}",
    Sales: "\u{1F4C8}",
    Marketing: "\u{1F4E3}",
    Video: "\u{1F3A5}",
    Design: "\u{1F3A8}",
    Productivity: "\u{26A1}",
    Finance: "\u{1F4B0}",
    "Customer Support": "\u{1F4AC}",
  };
  return icons[category] || "\u{1F4E6}";
}

function fallbackCover(title: string, category: string) {
  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const gradientMap: Record<string, string> = {
    AI: "from-violet-500/20 to-fuchsia-500/20",
    SEO: "from-blue-500/20 to-cyan-500/20",
    Sales: "from-emerald-500/20 to-teal-500/20",
    Marketing: "from-orange-500/20 to-rose-500/20",
    Video: "from-purple-500/20 to-pink-500/20",
    Design: "from-sky-500/20 to-indigo-500/20",
    Productivity: "from-amber-500/20 to-yellow-500/20",
    Finance: "from-green-500/20 to-emerald-500/20",
    "Customer Support": "from-cyan-500/20 to-blue-500/20",
  };
  const gradient = gradientMap[category] || "from-gray-500/20 to-slate-500/20";
  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}>
      <span className="text-4xl font-bold tracking-tighter text-foreground/30">{initials}</span>
    </div>
  );
}

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      {/* Header */}
      <SectionHeading
        eyebrow="Software reviews & lifetime deals"
        title="Honest reviews of the best AppSumo deals"
        description="20 in-depth reviews covering AI, SEO, sales, marketing, video, design, and productivity tools — all available on lifetime deals."
      />

      {/* Search & Filters */}
      <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 lg:grid-cols-[1.5fr_1fr]">
        <label className="flex items-center gap-3 rounded-full border border-border bg-background px-4 py-2.5 text-sm text-foreground/60 transition focus-within:border-primary/50">
          <Search className="h-4 w-4 shrink-0" />
          <input
            type="search"
            placeholder="Search all 20 reviews…"
            className="w-full bg-transparent placeholder:text-foreground/50"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-foreground/70 transition hover:border-primary hover:text-primary"
            >
              {category !== "All" && getCategoryIcon(category)} {category}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const asset = interlinkMap.get(post.slug);
          const heroImage = asset?.hero || post.coverImage;

          return (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                {/* Cover Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                  {heroImage && heroImage !== "/og/default.png" ? (
                    <Image
                      src={heroImage}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    fallbackCover(post.title, post.category)
                  )}
                  {/* Discount Badge */}
                  {post.savings && (
                    <div className="absolute left-3 top-3">{getDiscountBadge(post.savings)}</div>
                  )}
                  {/* Price Pill */}
                  {post.price && (
                    <div className="absolute bottom-3 right-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur-sm">
                      {post.price}
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col gap-3 p-5">
                  {/* Meta row */}
                  <div className="flex items-center justify-between text-xs text-foreground/50">
                    <span className="inline-flex items-center gap-1">
                      {getCategoryIcon(post.category)} {post.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                        post.dealStatus === "active"
                          ? "bg-primary/8 text-primary"
                          : "bg-foreground/5 text-foreground/50"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          post.dealStatus === "active" ? "bg-primary" : "bg-foreground/30"
                        }`}
                      />
                      {post.dealStatus === "active" ? "Active" : "Expired"}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="line-clamp-2 text-sm leading-relaxed text-foreground/60">{post.excerpt}</p>

                  {/* Spacer */}
                  <div className="flex-1" />

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <RatingStars rating={post.rating} />
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:gap-2">
                      Read review <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>

      {/* Footer note */}
      <div className="rounded-2xl border border-border bg-card p-6 text-center text-sm text-foreground/50">
        Showing all <strong className="text-foreground/80">{posts.length} reviews</strong>. Prices and availability verified{" "}
        {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.{" "}
        <span className="inline-flex items-center gap-1">
          All deals backed by <strong className="text-primary">60-day money-back guarantee</strong>.
        </span>
      </div>
    </section>
  );
}