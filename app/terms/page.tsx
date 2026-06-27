import type { Metadata } from "next";

import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions governing your use of the Lifetime Deals Review website.",
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated: June 2026"
      />

      <div className="prose-review max-w-[740px] space-y-6 text-foreground/80">
        <p>
          Welcome to Lifetime Deals Review. By accessing or using our website at lifetimedealreview.xyz, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">1. Acceptance of Terms</h2>
        <p>
          By using this website, you confirm that you are at least 18 years old and agree to comply with and be bound by these Terms of Service and our Privacy Policy.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">2. Website Purpose</h2>
        <p>
          Lifetime Deals Review provides editorial content including product reviews, buying guides, and deal roundups related to SaaS lifetime deals. Our content is for informational purposes only and is intended to help you make informed purchasing decisions.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">3. Affiliate Disclosure</h2>
        <p>
          Some of the links on this website are affiliate links. This means we may earn a commission if you click on a link and make a purchase, at no additional cost to you. This commission helps us maintain the site and continue producing free content. For full details, see our <a href="/disclaimer" className="text-primary underline underline-offset-4 transition hover:text-primary/80">Affiliate Disclosure</a>.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">4. Intellectual Property</h2>
        <p>
          All content on this website, including text, graphics, logos, and software, is the property of Lifetime Deals Review and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without prior written permission.
        </p>
        <p>
          You may share our articles by linking to them directly. Brief excerpts may be used for reference with proper attribution and a link back to the original article.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">5. User Conduct</h2>
        <p>
          When using this website, you agree not to:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>Use the site for any unlawful purpose</li>
          <li>Attempt to gain unauthorized access to any part of the site</li>
          <li>Interfere with or disrupt the site or its servers</li>
          <li>Scrape, crawl, or use automated tools to extract content without permission</li>
          <li>Impersonate another person or entity</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">6. Content Accuracy</h2>
        <p>
          We strive to provide accurate and up-to-date information. However, product prices, features, and deal statuses can change without notice. We do not guarantee that all information on this site is complete, current, or error-free. Always verify details on the vendor&apos;s website before making a purchase.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">7. Limitation of Liability</h2>
        <p>
          Lifetime Deals Review is provided &quot;as is&quot; without warranties of any kind. We shall not be held liable for any damages arising from your use of this website, including but not limited to direct, indirect, incidental, or consequential damages.
        </p>
        <p>
          We are not responsible for any issues arising from purchases you make based on our reviews. Your relationship with any product vendor is governed by their own terms and conditions.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">8. Third-Party Links</h2>
        <p>
          Our website contains links to third-party websites. We are not responsible for the content, privacy practices, or accuracy of any third-party sites. Use of third-party sites is at your own risk.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">9. Termination</h2>
        <p>
          We reserve the right to restrict or terminate your access to this website at our sole discretion, without notice, for conduct that we believe violates these terms or is harmful to others.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">10. Changes to Terms</h2>
        <p>
          We may revise these Terms of Service at any time by updating this page. Your continued use of the site after any changes constitutes your acceptance of the revised terms.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">11. Governing Law</h2>
        <p>
          These Terms of Service are governed by and construed in accordance with applicable laws. Any disputes arising from these terms shall be resolved in the appropriate courts of the relevant jurisdiction.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">12. Contact</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us at:
        </p>
        <p>
          <strong>Email:</strong> legal@lifetimedealreview.xyz
        </p>
      </div>
    </section>
  );
}
