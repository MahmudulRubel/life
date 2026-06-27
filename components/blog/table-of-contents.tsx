import Link from "next/link";
import { List } from "lucide-react";

import type { TocItem } from "@/lib/posts";

interface TableOfContentsProps {
  items: TocItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2">
        <List className="h-4 w-4 text-primary" />
        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50">On this page</p>
      </div>
      <nav className="mt-4">
        <ul className="space-y-2.5 text-sm">
          {items.map((item) => (
            <li key={item.id} className={item.level === 3 ? "ml-4" : ""}>
              <Link
                href={`#${item.id}`}
                className="group inline-flex items-center gap-2 text-foreground/60 transition-colors hover:text-primary"
              >
                <span
                  className={`block w-1.5 rounded-full transition-colors group-hover:bg-primary ${
                    item.level === 2 ? "h-1.5 bg-primary/40" : "h-1 bg-foreground/20"
                  }`}
                />
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
