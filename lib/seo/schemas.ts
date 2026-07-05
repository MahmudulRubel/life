import type { Post } from "@/types/post";

const BASE_URL = "https://www.lifetimedealreview.xyz";

export function buildBreadcrumbSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${BASE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${BASE_URL}/blog/${post.slug}`,
      },
    ],
  };
}

export function buildProductSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: post.title,
    description: post.excerpt,
    url: `${BASE_URL}/blog/${post.slug}`,
    applicationCategory: post.category,
    offers: {
      "@type": "Offer",
      price: post.price?.replace(/[^0-9.]/g, "") || "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: post.rating,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Lifetime Deals Review",
    url: BASE_URL,
    description: "Honest SaaS lifetime deal reviews, ratings, and buying guides for founders and creators.",
    publisher: {
      "@type": "Organization",
      name: "Lifetime Deals Review",
      url: BASE_URL,
    },
  };
}
