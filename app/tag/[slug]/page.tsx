import { posts } from "@/data/posts";

interface TagPageProps {
  params: { slug: string };
}

export default function TagPage({ params }: TagPageProps) {
  const filtered = posts.filter((post) =>
    post.tags.some((tag) => tag.toLowerCase().replace(/\s+/g, "-") === params.slug),
  );

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Tag archive</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">#{params.slug}</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {filtered.length ? (
          filtered.map((post) => (
            <article key={post.id} className="rounded-[1.75rem] border border-border bg-card p-6 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight">{post.title}</h2>
              <p className="mt-3 text-sm text-foreground/70">{post.excerpt}</p>
            </article>
          ))
        ) : (
          <p className="text-foreground/70">No posts yet with this tag.</p>
        )}
      </div>
    </section>
  );
}
