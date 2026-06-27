import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Post } from "@/types/post";
import { RatingStars } from "@/components/ui/rating-stars";

interface RelatedPostsProps {
  posts: Post[];
}

function getCategoryIcon(category: string) {
  const icons: Record<string, string> = {
    AI: "🤖", SEO: "🔍", Sales: "📈", Marketing: "📣",
    Video: "🎥", Design: "🎨", Productivity: "⚡", Finance: "💰",
    "Customer Support": "💬",
  };
  return icons[category] || "📦";
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/40">Keep exploring</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">More reviews you may like</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
            <article className="rounded-xl border border-border bg-background p-4 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
              <div className="flex items-center justify-between text-xs text-foreground/50">
                <span className="inline-flex items-center gap-1">
                  {getCategoryIcon(post.category)} {post.category}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    post.dealStatus === "active"
                      ? "bg-primary/8 text-primary"
                      : "bg-foreground/5 text-foreground/50"
                  }`}
                >
                  {post.dealStatus === "active" ? "Active" : "Expired"}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-semibold leading-snug tracking-tight group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-foreground/60">{post.excerpt}</p>
              <div className="mt-3 flex items-center justify-between">
                <RatingStars rating={post.rating} />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Read <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
