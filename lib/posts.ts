import type { Metadata } from "next";

import { posts } from "@/data/posts";
import type { Post } from "@/types/post";

export interface TocItem {
  id: string;
  level: 2 | 3;
  title: string;
}

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: Post, limit = 3) {
  return posts
    .filter((entry) => entry.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, limit);
}

export function getTableOfContents(content: string): TocItem[] {
  return content
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("## ") || line.startsWith("### "))
    .map((line) => {
      const level = line.startsWith("### ") ? 3 : 2;
      const title = line.replace(/^###?\s/, "").trim();

      return {
        id: slugifyHeading(title),
        level,
        title,
      };
    });
}

export function buildPostMetadata(post: Post): Metadata {
  const title = post.title;
  const description = post.excerpt;
  const url = `/blog/${post.slug}`;

  const baseUrl = "https://www.lifetimedealreview.xyz";
  const fullUrl = `${baseUrl}${url}`;

  return {
    title,
    description,
    keywords: [post.category, ...post.tags, "lifetime deals", "SaaS review"],
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [
        {
          url: post.coverImage,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [post.coverImage],
    },
  };
}
