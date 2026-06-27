import { ThumbsUp, ThumbsDown } from "lucide-react";

interface ProsConsTableProps {
  pros: string[];
  cons: string[];
}

export function ProsConsTable({ pros, cons }: ProsConsTableProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-foreground/40">The verdict</p>
        <h3 className="mt-1 text-2xl font-bold tracking-tight">Pros & Cons</h3>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* Pros */}
        <div className="rounded-2xl border border-emerald-200/60 bg-gradient-to-b from-emerald-50/50 to-card p-5 dark:border-emerald-900/30 dark:from-emerald-950/10">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
              <ThumbsUp className="h-4 w-4" />
            </div>
            <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-400">Pros</h3>
          </div>
          <ul className="mt-4 space-y-2">
            {pros.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl bg-white/60 px-4 py-3 text-sm leading-relaxed text-foreground/80 shadow-sm dark:bg-white/5">
                <span className="mt-0.5 shrink-0 text-emerald-500">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Cons */}
        <div className="rounded-2xl border border-rose-200/60 bg-gradient-to-b from-rose-50/50 to-card p-5 dark:border-rose-900/30 dark:from-rose-950/10">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/50 dark:text-rose-400">
              <ThumbsDown className="h-4 w-4" />
            </div>
            <h3 className="text-lg font-bold text-rose-700 dark:text-rose-400">Cons</h3>
          </div>
          <ul className="mt-4 space-y-2">
            {cons.map((item) => (
              <li key={item} className="flex items-start gap-2.5 rounded-xl bg-white/60 px-4 py-3 text-sm leading-relaxed text-foreground/80 shadow-sm dark:bg-white/5">
                <span className="mt-0.5 shrink-0 text-rose-500">✗</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
