export function PostEditorForm() {
  return (
    <form className="space-y-6 rounded-[2rem] border border-border bg-card p-6 shadow-sm">
      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Title</span>
          <input className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Slug</span>
          <input className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </label>
      </div>

      <label className="space-y-2 text-sm font-medium">
        <span>Excerpt</span>
        <textarea rows={3} className="w-full rounded-2xl border border-border bg-background px-4 py-3 outline-none focus:border-primary" />
      </label>

      <label className="space-y-2 text-sm font-medium">
        <span>Content (MDX)</span>
        <textarea rows={12} className="w-full rounded-[1.5rem] border border-border bg-background px-4 py-3 font-mono text-sm outline-none focus:border-primary" />
      </label>

      <div className="grid gap-6 lg:grid-cols-3">
        <label className="space-y-2 text-sm font-medium">
          <span>Category</span>
          <input className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Tags</span>
          <input className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" placeholder="seo, ai, design" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Rating</span>
          <input type="number" min="1" max="5" step="0.1" className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Affiliate Link</span>
          <input className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Deal Status</span>
          <select className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary">
            <option value="active">Active</option>
            <option value="expired">Expired</option>
          </select>
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Pros</span>
          <textarea rows={5} className="w-full rounded-[1.5rem] border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="One item per line" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Cons</span>
          <textarea rows={5} className="w-full rounded-[1.5rem] border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="One item per line" />
        </label>
      </div>

      <label className="space-y-2 text-sm font-medium">
        <span>Cover Image</span>
        <input type="file" className="block w-full text-sm text-foreground/70" />
      </label>

      <div className="flex gap-3">
        <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
          Save Draft
        </button>
        <button type="button" className="rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground/70">
          Preview
        </button>
      </div>
    </form>
  );
}
