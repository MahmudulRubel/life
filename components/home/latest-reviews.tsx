import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { RatingStars } from "@/components/ui/rating-stars";
import { SectionHeading } from "@/components/ui/section-heading";
import { posts } from "@/data/posts";
import { interlinkMap } from "@/data/review-assets";

export function LatestReviews() {
  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Latest reviews"
          title="Fresh analysis from the SaaS deal market"
          description="Browse recent breakdowns by rating, use case, and deal status."
        />
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          View all posts
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {posts.slice(0, 6).map((post) => {
          const asset = interlinkMap.get(post.slug);
          const heroImage = asset?.hero || post.coverImage;

          return (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
                {/* Cover Image */}
                {heroImage && heroImage !== "/og/default.png" && (
                  <div className="relative aspect-[16/9] mb-4 overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={heroImage}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="mb-4 flex items-center justify-between text-sm text-foreground/60">
                  <span>{post.category}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      post.dealStatus === "active"
                        ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-foreground/5 text-foreground/60"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        post.dealStatus === "active" ? "bg-green-500" : "bg-foreground/30"
                      }`}
                    />
                    {post.dealStatus === "active" ? "Active" : "Expired"}
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold leading-snug tracking-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-foreground/60">{post.excerpt}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <RatingStars rating={post.rating} />
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
                    Read review <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
