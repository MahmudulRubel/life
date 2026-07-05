import type { Metadata } from "next";
import Image from "next/image";
import { compileMDX } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { CalendarDays, Clock, Tag } from "lucide-react";

import { AffiliateCta } from "@/components/blog/affiliate-cta";
import { mdxComponents } from "@/components/blog/mdx-components";
import { ProsConsTable } from "@/components/blog/pros-cons-table";
import { RelatedPosts } from "@/components/blog/related-posts";
import { ReviewSummary } from "@/components/blog/review-summary";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { RatingStars } from "@/components/ui/rating-stars";
import { buildReviewSchema } from "@/lib/seo/reviews";
import { buildBreadcrumbSchema, buildProductSchema } from "@/lib/seo/schemas";
import { buildPostMetadata, getPostBySlug, getRelatedPosts, getTableOfContents } from "@/lib/posts";
import { interlinkMap } from "@/data/review-assets";
import dynamic from "next/dynamic";
import { ExitIntentPopup } from "@/components/blog/exit-intent-popup";
import { StickyCtaBar } from "@/components/blog/sticky-cta-bar";

const AppSumoGallery = dynamic(() => import("@/components/blog/appsumo-gallery").then((mod) => mod.AppSumoGallery), {
  ssr: false,
});
const AppSumoVideo = dynamic(() => import("@/components/blog/appsumo-video").then((mod) => mod.AppSumoVideo), {
  ssr: false,
});

interface BlogPostPageProps {
  params: { slug: string };
}

import { posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Post not found" };
  return buildPostMetadata(post);
}

function getCategoryIcon(category: string) {
  const icons: Record<string, string> = {
    AI: "🤖", SEO: "🔍", Sales: "📈", Marketing: "📣",
    Video: "🎥", Design: "🎨", Productivity: "⚡", Finance: "💰",
    "Customer Support": "💬",
  };
  return icons[category] || "📦";
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = getRelatedPosts(post);
  const reviewSchema = buildReviewSchema(post);
  const breadcrumbSchema = buildBreadcrumbSchema(post);
  const productSchema = buildProductSchema(post);
  const tableOfContents = getTableOfContents(post.content);
  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
    options: { parseFrontmatter: false },
  });

  // Get AppSumo assets for this post
  const assets = interlinkMap.get(post.slug);

  // Estimated read time based on word count of content
  const wordCount = post.content.split(/\s+/).length;
  const readTime = Math.max(1, Math.round(wordCount / 200));

  return (
    <article className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      {/* Conversion Elements */}
      <ExitIntentPopup affiliateLink={post.affiliateLink} productName={post.title} />
      <StickyCtaBar 
        affiliateLink={post.affiliateLink} 
        productName={post.title} 
        price={post.price}
        dealStatus={post.dealStatus} 
      />

      {/* ── Hero area ── */}
      <div className="space-y-6">
        {/* Breadcrumb-style meta */}
        <div className="flex flex-wrap items-center gap-2.5 text-sm text-foreground/50">
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
            {getCategoryIcon(post.category)} {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {readTime} min read
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              post.dealStatus === "active"
                ? "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-foreground/5 text-foreground/60"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${post.dealStatus === "active" ? "bg-green-500" : "bg-foreground/30"}`} />
            {post.dealStatus === "active" ? "Active deal" : "Expired"}
          </span>
          {post.price && (
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
              {post.price}
              {post.savings && <span className="ml-1 text-primary/70">({post.savings})</span>}
            </span>
          )}
        </div>

        {/* Title & excerpt */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{post.title}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-foreground/60">{post.excerpt}</p>

        {/* Rating row */}
        <div className="flex items-center gap-4">
          <RatingStars rating={post.rating} />
          <span className="text-sm text-foreground/40">·</span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:text-primary/80"
          >
            <span className="underline underline-offset-4">Jump to verdict</span>
          </button>
        </div>
      </div>

      {/* ── Cover image (if exists) ── */}
      {post.coverImage && post.coverImage !== "/og/default.png" && (
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-border bg-muted">
          <Image
            src={post.coverImage}
            alt={`${post.title} cover`}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>
      )}

      {/* ── Main content grid ── */}
      <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:items-start">
        {/* Content */}
        <div className="min-w-0 space-y-8">
          <TableOfContents items={tableOfContents} />
          <div className="prose-review mx-auto max-w-[740px]">
            {content}
          </div>

          {/* AppSumo Gallery & Video */}
          {assets && (
            <>
              {assets.features && assets.features.length > 0 && (
                <AppSumoGallery features={assets.features} productName={post.title} />
              )}
              {assets.videoUrl && (
                <AppSumoVideo videoUrl={assets.videoUrl} productName={post.title} />
              )}
            </>
          )}

          <div className="mx-auto max-w-[740px]">
            <ProsConsTable pros={post.pros} cons={post.cons} />
          </div>
          <div className="mx-auto max-w-[740px]">
            <AffiliateCta href={post.affiliateLink} dealStatus={post.dealStatus} />
          </div>
          <div className="mx-auto max-w-[740px]">
            <RelatedPosts posts={relatedPosts} />
          </div>
        </div>

        {/* Sidebar */}
        <ReviewSummary
          rating={post.rating}
          dealStatus={post.dealStatus}
          category={post.category}
          tags={post.tags}
        />
      </div>
    </article>
  );
}
