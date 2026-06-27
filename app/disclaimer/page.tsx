import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "How affiliate links work on Lifetime Deals Review and our commitment to honest, unbiased reviews.",
};

export default function DisclaimerPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Legal"
        title="Affiliate Disclosure"
        description="Last updated: June 2026"
      />

      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-foreground/80">
            <strong>In compliance with the FTC Guidelines:</strong> This page explains how affiliate links work on our site and our commitment to providing honest, independent reviews.
          </p>
        </div>
      </div>

      <div className="prose-review max-w-[740px] space-y-6 text-foreground/80">
        <h2 className="text-2xl font-semibold tracking-tight">What Are Affiliate Links?</h2>
        <p>
          Some of the links on Lifetime Deals Review are affiliate links. This means that if you click on one of these links and complete a purchase, we may receive a commission or referral fee from the vendor. This comes at no additional cost to you — you pay the same price whether you use our link or go directly to the vendor.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">Why We Use Affiliate Links</h2>
        <p>
          Affiliate commissions are the primary way we fund this website. Creating detailed, honest, hands-on reviews takes a significant amount of time and resources. Affiliate revenue helps us:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>Purchase and test tools that we review</li>
          <li>Maintain and improve the website</li>
          <li>Continue producing free, high-quality content</li>
          <li>Keep the site free of intrusive advertising</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">Our Promise</h2>
        <p>
          We want to be completely clear about our editorial process:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li><strong>Reviews are based on real experience.</strong> We test every tool we review hands-on before writing about it.</li>
          <li><strong>Ratings are honest.</strong> We do not inflate ratings for products that pay us commissions. A low rating will stay low regardless of any affiliate relationship.</li>
          <li><strong>Cons are always included.</strong> We never hide drawbacks. Every review includes both pros and cons.</li>
          <li><strong>No paid placements.</strong> We do not accept payment for positive reviews or higher placement. All editorial decisions are made independently.</li>
          <li><strong>Vendor relationships do not influence content.</strong> Having an affiliate partnership with a vendor does not change how we rate or review their product.</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">How to Identify Affiliate Links</h2>
        <p>
          Affiliate links on our site are typically identified by the text &quot;Get This Deal&quot; or similar call-to-action buttons. These links are often tracked using URL parameters from affiliate networks such as Impact.com.
        </p>
        <p>
          If you prefer not to use affiliate links, you can always search for the product directly on the vendor&apos;s website. You will pay the same price and still get the same deal.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">Deal Status and Pricing</h2>
        <p>
          Lifetime deals are time-sensitive by nature. The prices, availability, and terms shown in our reviews may change at any time. We do our best to keep information current, but always verify the latest details on the vendor&apos;s website before purchasing.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">Product Opinions</h2>
        <p>
          The opinions expressed on this site are our own and are not influenced by any advertiser, affiliate partner, or sponsor. We only recommend products we genuinely believe provide value to our readers.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
        <p>
          If you have questions about our affiliate relationships or editorial policies, feel free to contact us at:
        </p>
        <p>
          <strong>Email:</strong> disclosure@lifetimedealreview.xyz
        </p>
      </div>
    </section>
  );
}
