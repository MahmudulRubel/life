# Lifetime Deals Review

A full-stack SaaS review blog built with Next.js 14, TypeScript, Tailwind CSS, and MDX.

## Features

- 🏠 **Homepage**: Hero, featured deals, latest reviews, category filter, newsletter section
- 📝 **Blog**: Full MDX support with table of contents, rating widgets, pros/cons tables
- 🔖 **Taxonomy**: Category and tag archive pages
- 🛠️ **Admin Dashboard**: Post management interface (ready for InsForge integration)
- 🎨 **Design**: Modern SaaS aesthetic with warm green primary color and orange accents
- 🌙 **Dark Mode**: Full theme support with next-themes
- 📱 **Responsive**: Mobile-first design
- 🔍 **SEO**: Dynamic metadata, JSON-LD schema, sitemap, robots.txt

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: MDX via next-mdx-remote
- **Icons**: Lucide React
- **Theme**: next-themes
- **Backend** (planned): InsForge for auth, database, and storage

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── layout.tsx              # Root layout with theme provider
├── page.tsx                # Homepage
├── globals.css             # Global styles
├── blog/
│   ├── page.tsx            # Blog archive
│   └── [slug]/page.tsx     # Single post with MDX rendering
├── category/[slug]/        # Category archives
├── tag/[slug]/             # Tag archives
├── admin/                  # Admin dashboard
│   ├── page.tsx            # Post management
│   └── posts/
│       ├── new/            # Create new post
│       └── [id]/edit/      # Edit existing post
├── sitemap.ts              # Dynamic sitemap
└── robots.ts               # Robots.txt

components/
├── home/                   # Homepage sections
├── blog/                   # Blog components (MDX, TOC, pros/cons)
├── admin/                  # Admin forms
├── layout/                 # Header, footer, theme provider
└── ui/                     # Reusable UI components

lib/
├── posts.ts                # Post helpers and metadata
├── seo/                    # SEO utilities
├── insforge/               # InsForge client (placeholder)
└── utils.ts                # Utility functions

data/
└── mock-posts.ts           # Mock post data (replace with DB later)

types/
└── post.ts                 # Post interface
```

## InsForge Integration (Next Steps)

1. Sign up for InsForge and create a project
2. Add environment variables to `.env.local`:
```env
NEXT_PUBLIC_INSFORGE_PROJECT_ID=your_project_id
NEXT_PUBLIC_INSFORGE_URL=https://your-project.insforge.io
NEXT_PUBLIC_INSFORGE_ANON_KEY=your_anon_key
```

3. Install InsForge SDK:
```bash
npm install @insforge/sdk
```

4. Replace the placeholder in `lib/insforge/client.ts` with the real SDK
5. Wire admin routes to InsForge database and storage APIs
6. Add authentication for protected routes

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## License

MIT
