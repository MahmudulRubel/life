import Link from "next/link";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl font-bold tracking-tight text-primary/20">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 max-w-md text-foreground/60">
        The page you are looking for does not exist or has been moved. Check the URL or head back to a page that does.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Go home
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary"
        >
          Browse reviews
        </Link>
      </div>
    </section>
  );
}
