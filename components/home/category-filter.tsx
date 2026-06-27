import { categories } from "@/data/posts";

export function CategoryFilter() {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/75 transition hover:border-primary hover:text-primary"
        >
          {category}
        </button>
      ))}
    </div>
  );
}
