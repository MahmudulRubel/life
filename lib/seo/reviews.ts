import type { Post } from "@/types/post";

const BASE_URL = "https://www.lifetimedealreview.xyz";

export function buildReviewSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    name: post.title,
    reviewBody: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    url: `${BASE_URL}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Lifetime Deals Review",
    },
    itemReviewed: {
      "@type": "SoftwareApplication",
      name: post.title.replace(/Review 2026:.*$/, "").replace(/Lifetime Deal — /g, "").trim(),
      description: post.excerpt,
      url: `${BASE_URL}/blog/${post.slug}`,
      applicationCategory: post.category,
      offers: {
        "@type": "Offer",
        price: post.price?.replace(/[^0-9.]/g, "") || "0",
        priceCurrency: "USD",
      },
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: post.rating,
      bestRating: 5,
      worstRating: 1,
    },
  };
}
