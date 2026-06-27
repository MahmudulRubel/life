import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Affiliate Disclosure" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 text-sm text-foreground/70 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Lifetime Deals Review.</p>
        </div>
      </div>
    </footer>
  );
}
