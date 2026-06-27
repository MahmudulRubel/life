export function NewsletterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-border bg-card px-6 py-10 shadow-sm sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Newsletter</p>
            <h2 className="text-3xl font-semibold tracking-tight">Get new lifetime deal reviews in your inbox.</h2>
            <p className="text-foreground/70">
              Weekly deal alerts, honest verdicts, and quick recommendations. Static UI for now,
              ready to wire into your email platform later.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-full border border-border bg-background px-5 text-sm outline-none transition focus:border-primary"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
