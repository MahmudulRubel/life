"use client";

import Link from "next/link";
import { Flame, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { ThemeToggle } from "@/components/ui/theme-toggle";

export interface DailyDeal {
  title: string;
  slug: string;
  price?: string;
}

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ dailyDeal }: { dailyDeal?: DailyDeal }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <img
            src="/logo.svg"
            alt="Lifetime Deals Review"
            className="h-10 w-10 rounded-2xl shadow-glow dark:hidden"
          />
          <img
            src="/logo-dark.svg"
            alt="Lifetime Deals Review"
            className="hidden h-10 w-10 rounded-2xl shadow-glow dark:block"
          />
          <span>
            Lifetime Deals <span className="text-primary">Review</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-foreground/80 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.label + link.href} href={link.href} className="transition hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-foreground/80 transition hover:text-primary md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.label + link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-muted hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Daily featured deal bar */}
      {dailyDeal && (
        <div className="border-t border-primary/20 bg-primary/5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-sm sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2">
              <Flame className="h-4 w-4 shrink-0 text-primary" />
              <span className="shrink-0 font-semibold text-primary">Today&apos;s Deal:</span>
              <span className="truncate font-medium text-foreground/80">
                {dailyDeal.title}
                {dailyDeal.price && (
                  <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                    {dailyDeal.price}
                  </span>
                )}
              </span>
            </div>
            <Link
              href={`/blog/${dailyDeal.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 hover:shadow-md"
            >
              Get This Deal
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
