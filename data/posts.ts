import fs from "fs";
import path from "path";

import type { Post } from "@/types/post";

const REVIEWS_DIR = path.resolve(process.cwd(), "..", "content", "blog", "reviews");
const CATEGORY_MAP: Record<string, string> = {
  chatbot: "AI",
  "ai chatbot": "AI",
  "customer support": "Customer Support",
  "help desk": "Customer Support",
  "book writing": "AI",
  "ai writing": "AI",
  "prompt engineering": "AI",
  "ai prompts": "AI",
  "ai content": "AI",
  "ai workspace": "AI",
  "multi-model": "AI",
  "ai sales": "Sales",
  "white-label": "Sales",
  "ai video": "Video",
  "interactive video": "Video",
  "video hosting": "Video",
  "stock photos": "Design",
  "ai image generation": "Design",
  "creative assets": "Design",
  "lead generation": "Marketing",
  "sales outreach": "Marketing",
  "linkedin outreach": "Marketing",
  seo: "SEO",
  geo: "SEO",
  "content optimization": "SEO",
  "ai search": "SEO",
  scheduling: "Productivity",
  calendar: "Productivity",
  "text expander": "Productivity",
  dictation: "Productivity",
  "contact management": "Productivity",
  investing: "Finance",
  "stock market": "Finance",
  "cold email": "Marketing",
  outreach: "Marketing",
  "content creation": "AI",
};

function deriveCategory(tags: string[]): string {
  for (const tag of tags) {
    const lower = tag.toLowerCase().trim();
    if (CATEGORY_MAP[lower]) return CATEGORY_MAP[lower];
  }
  if (tags.length > 1) return deriveCategory([tags[1]]);
  return "General";
}

/* ── Frontmatter ── */
interface Frontmatter {
  title: string;
  description: string;
  published_date: string;
  tags: string[];
  endIndex: number;
}

function parseFrontmatter(raw: string): Frontmatter | null {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!match) return null;

  const fm: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    const key = line.slice(0, sep).trim();
    let value = line.slice(sep + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    fm[key] = value;
  }

  return {
    title: fm.title || "Untitled",
    description: fm.description || "",
    published_date: fm.published_date || "2026-06-25",
    tags: (fm.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    endIndex: match[0].length,
  };
}

/* ── Rating ── */
function extractRating(body: string): number {
  const m = body.match(/\*\*Rating:\*\*\s*⭐\s*([\d.]+)/);
  return m ? Number.parseFloat(m[1]) : 0;
}

/* ── Pros / Cons ── */
function extractListItems(body: string, heading: string, until: string): string[] {
  const esc = (s: string) => s.replace(/[*?[\]\\]/g, "\\$&");
  const re = new RegExp(`\\*\\*${esc(heading)}:\\*\\*\\s*\\n([\\s\\S]*?)(?:\\n\\*\\*${esc(until)}|\\n---|$)`);
  const section = body.match(re);
  if (!section) return [];
  return section[1]
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.startsWith("- "))
    .map((l) => l.replace(/^- /, "").trim());
}

function extractPros(body: string): string[] {
  return extractListItems(body, "Pros", "Cons");
}

function extractCons(body: string): string[] {
  return extractListItems(body, "Cons", "Pricing");
}

/* ── Price ── */
function extractPrice(body: string): string {
  const m = body.match(/\*\*Price:\*\*\s*\$?([\d,]+)\s*(lifetime|one-time)?/);
  return m ? `$${m[1]}${m[2] ? ` ${m[2]}` : ""}` : "";
}

function extractSavings(body: string): string {
  const m = body.match(/\*\*Price:\*\*.*?—\s*\*\*(\d+%\s*off)\*\*/);
  return m ? m[1] : "";
}

/* ── Affiliate link ── */
function extractAffiliateLink(body: string): string {
  const m = body.match(/\]\(https:\/\/appsumo\.8odi\.net\/rQ7DJd\?u=[^)]+\)/);
  if (!m) return "#";
  // Extract just the URL
  const url = m[0].slice(1, -1); // remove leading ] and trailing )
  return url;
}

/* ── Cover image ── */
function extractCoverImage(body: string): string {
  const m = body.match(/!\[.*?\]\(([^)]+)\)/);
  return m ? m[1] : "/og/default.png";
}

/* ── Read all posts ── */
export const posts: Post[] = (() => {
  try {
    if (!fs.existsSync(REVIEWS_DIR)) {
      console.warn(`Reviews directory not found: ${REVIEWS_DIR}`);
      return [];
    }
    const files = fs.readdirSync(REVIEWS_DIR).filter((f) => f.endsWith(".md"));
    const result: Post[] = [];

    for (const file of files) {
      const raw = fs.readFileSync(path.join(REVIEWS_DIR, file), "utf-8");
      const fm = parseFrontmatter(raw);
      if (!fm) continue;

      const body = raw.slice(fm.endIndex).trim();
      const slug = path.basename(file, ".md").replace(/-review$/, "");
      const tags = fm.tags.filter((t) => t !== "appsumo" && t !== "review" && t !== "lifetime deals");

      result.push({
        id: slug,
        title: fm.title,
        slug,
        excerpt: fm.description,
        content: body,
        coverImage: extractCoverImage(body),
        category: deriveCategory(tags),
        tags: fm.tags,
        rating: extractRating(body),
        pros: extractPros(body),
        cons: extractCons(body),
        price: extractPrice(body),
        savings: extractSavings(body),
        affiliateLink: extractAffiliateLink(body),
        dealStatus: "active",
        publishedAt: fm.published_date,
        updatedAt: fm.published_date,
        authorId: "admin",
        featured: false,
      });
    }

    return result;
  } catch (err) {
    console.error("Failed to load posts:", err);
    return [];
  }
})();

export const categories = [
  "All",
  ...Array.from(new Set(posts.map((p) => p.category))).sort(),
];
