import Link from "next/link";

import { posts } from "@/data/posts";
import { isInsforgeConfigured } from "@/lib/insforge/client";

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Admin dashboard</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Manage posts</h1>
          <p className="mt-3 max-w-2xl text-foreground/70">
            Protected dashboard shell for InsForge auth, post management, uploads, and publishing workflows.
          </p>
        </div>
        <Link href="/admin/posts/new" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground">
          New post
        </Link>
      </div>

      <div className="rounded-[1.75rem] border border-border bg-card p-5 text-sm text-foreground/70">
        InsForge status: {isInsforgeConfigured() ? "configured" : "missing environment variables"}
      </div>

      <div className="grid gap-4">
        {posts.map((post) => (
          <article key={post.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-border bg-card p-6 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">{post.title}</h2>
              <p className="mt-2 text-sm text-foreground/70">{post.category} · {post.dealStatus}</p>
            </div>
            <Link href={`/admin/posts/${post.id}/edit`} className="text-sm font-semibold text-primary">
              Edit post
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
