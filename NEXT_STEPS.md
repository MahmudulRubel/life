# Next Steps: InsForge Integration

## 1. Set Up InsForge Project

1. Sign up at [InsForge](https://insforge.io)
2. Create a new project
3. Copy your credentials

## 2. Configure Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_INSFORGE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_INSFORGE_URL=https://your-project.insforge.io
NEXT_PUBLIC_INSFORGE_ANON_KEY=your_anon_key_here
```

## 3. Install InsForge SDK

```bash
npm install @insforge/sdk
```

## 4. Update InsForge Client

Replace `lib/insforge/client.ts` with:

```typescript
import { createClient } from '@insforge/sdk';

export const insforge = createClient(
  process.env.NEXT_PUBLIC_INSFORGE_URL!,
  process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY!
);

export function isInsforgeConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_INSFORGE_URL && 
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY
  );
}
```

## 5. Create Database Schema

In InsForge dashboard, create a `posts` table with:

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  rating DECIMAL(2,1) CHECK (rating >= 1 AND rating <= 5),
  pros TEXT[] DEFAULT '{}',
  cons TEXT[] DEFAULT '{}',
  affiliate_link TEXT,
  deal_status TEXT CHECK (deal_status IN ('active', 'expired')),
  published_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  author_id UUID REFERENCES auth.users(id),
  featured BOOLEAN DEFAULT false
);

-- Indexes
CREATE INDEX posts_slug_idx ON posts(slug);
CREATE INDEX posts_category_idx ON posts(category);
CREATE INDEX posts_published_at_idx ON posts(published_at DESC);
```

## 6. Set Up Storage for Cover Images

1. Create a `post-covers` bucket in InsForge
2. Set bucket policy to public read
3. Update admin form to upload images

## 7. Replace Mock Data

Update `lib/posts.ts` to fetch from database:

```typescript
import { insforge } from '@/lib/insforge/client';

export async function getPosts() {
  const { data, error } = await insforge
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false });
    
  if (error) throw error;
  return data;
}

export async function getPostBySlug(slug: string) {
  const { data, error } = await insforge
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single();
    
  if (error) return null;
  return data;
}
```

## 8. Add Authentication

1. Enable auth in InsForge
2. Create admin middleware to protect `/admin` routes
3. Add sign-in page
4. Wire admin forms to authenticated mutations

## 9. Test Locally

```bash
npm run dev
# Visit http://localhost:3000
```

## 10. Deploy

```bash
npm run build
# Deploy to Vercel or your preferred platform
# Add environment variables in deployment dashboard
```

## Current Status

✅ Full UI scaffolded and functional with mock data
✅ MDX rendering working
✅ SEO and metadata complete
✅ Dark mode working
⏳ Backend integration ready to wire

**Estimated time to complete InsForge integration: 2-3 hours**
