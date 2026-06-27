import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Clock3 } from "lucide-react";

import { RatingStars } from "@/components/ui/rating-stars";
import { SectionHeading } from "@/components/ui/section-heading";
import { posts } from "@/data/posts";

export function FeaturedDeals() {
  const featuredPosts = posts.filter((post) => post.rating >= 4.7).slice(0, 2);

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Featured deals"
        title="High-conviction picks worth your attention"
        description="Quick-hit reviews with strong value signals, clear tradeoffs, and active deal tracking."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {featuredPosts.map((post) => (
          <article key={post.id} className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-glow">
            <div className="relative h-64">
              <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
            </div>
            <div className="space-y-5 p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-foreground/55">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">{post.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" />
                  {post.dealStatus}
                </span>
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight">{post.title}</h3>
                <p className="text-foreground/70">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <RatingStars rating={post.rating} />
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  <BadgeCheck className="h-4 w-4" />
                  Editor pick
                </span>
              </div>
              <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Read full review
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
