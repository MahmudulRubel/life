import { PostEditorForm } from "@/components/admin/post-editor-form";

export default function NewPostPage() {
  return (
    <section className="mx-auto max-w-5xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Admin</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Create a new review</h1>
        <p className="mt-3 text-foreground/70">Rich editor scaffold for publishing a new lifetime deal review.</p>
      </div>
      <PostEditorForm />
    </section>
  );
}
