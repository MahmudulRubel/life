import { CategoryFilter } from "@/components/home/category-filter";
import { FeaturedDeals } from "@/components/home/featured-deals";
import { Hero } from "@/components/home/hero";
import { LatestReviews } from "@/components/home/latest-reviews";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { posts } from "@/data/posts";
import { pickDailyDeal } from "@/lib/daily-deal";

export default function HomePage() {
  const dailyDeal = pickDailyDeal(posts);

  return (
    <>
      <Hero dailyDeal={dailyDeal} />
      <section className="mx-auto max-w-7xl space-y-6 px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore by category"
          title="Filter the market by your workflow"
          description="Start with the deal category that matches your stack, then compare ratings and fit."
        />
        <CategoryFilter />
      </section>
      <FeaturedDeals />
      <LatestReviews />
      <NewsletterSection />
    </>
  );
}
