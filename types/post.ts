export type DealStatus = "active" | "expired";

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  rating: number;
  pros: string[];
  cons: string[];
  price?: string;
  savings?: string;
  affiliateLink: string;
  dealStatus: DealStatus;
  publishedAt: string;
  updatedAt: string;
  authorId: string;
  featured?: boolean;
}
