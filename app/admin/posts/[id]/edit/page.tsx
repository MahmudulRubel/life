import { notFound } from "next/navigation";

import { PostEditorForm } from "@/components/admin/post-editor-form";
import { posts } from "@/data/posts";

interface EditPostPageProps {
  params: { id: string };
}

export default function EditPostPage({ params }: EditPostPageProps) {
  const post = posts.find((entry) => entry.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-5xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Admin</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Edit review</h1>
        <p className="mt-3 text-foreground/70">Editing scaffold for: {post.title}</p>
      </div>
      <PostEditorForm />
    </section>
  );
}
