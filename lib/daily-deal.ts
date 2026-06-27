import type { Post } from "@/types/post";

/**
 * Deterministically picks one deal to feature per calendar day (UTC).
 * Runs client-side so `new Date()` reflects the visitor's browser clock,
 * but the UTC day index ensures the same deal worldwide.
 */
export function pickDailyDeal(posts: Post[]): Post | null {
  const eligible = posts
    .filter((p) => p.dealStatus === "active" && p.rating >= 4.0)
    .sort((a, b) => a.slug.localeCompare(b.slug));

  if (eligible.length === 0) return null;

  const now = new Date();
  const epochDays = Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / 86400000,
  );

  return eligible[epochDays % eligible.length];
}
