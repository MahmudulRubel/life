import type { Metadata } from "next";

import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Lifetime Deals Review collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: June 2026"
      />

      <div className="prose-review max-w-[740px] space-y-6 text-foreground/80">
        <p>
          Your privacy is important to us. This Privacy Policy explains how Lifetime Deals Review (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and protects your personal information when you visit our website at lifetimedealreview.xyz.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">1. Information We Collect</h2>
        <p>
          We may collect the following types of information:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li><strong>Automatically collected data:</strong> IP address, browser type, operating system, referring URLs, pages visited, time spent on pages, and other standard web analytics data.</li>
          <li><strong>Voluntarily provided data:</strong> Email address if you subscribe to our newsletter, and any information you provide through contact forms.</li>
          <li><strong>Cookies and tracking:</strong> We use cookies and similar technologies for analytics purposes and to remember your preferences.</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">2. How We Use Your Information</h2>
        <p>
          We use the collected information to:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>Operate and maintain our website</li>
          <li>Improve user experience and site performance</li>
          <li>Send newsletters and updates (only if you opt in)</li>
          <li>Analyze site traffic and usage patterns</li>
          <li>Detect and prevent fraud or abuse</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">3. Third-Party Services</h2>
        <p>
          We use the following third-party services that may collect information:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li><strong>Vercel Analytics:</strong> For privacy-focused website analytics</li>
          <li><strong>Vercel Speed Insights:</strong> For performance monitoring</li>
          <li><strong>Affiliate networks:</strong> When you click affiliate links, those partners may set their own cookies per their privacy policies</li>
        </ul>

        <h2 className="text-2xl font-semibold tracking-tight">4. Cookies</h2>
        <p>
          We use cookies for the following purposes:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li><strong>Essential cookies:</strong> Required for the site to function (theme preference, session state)</li>
          <li><strong>Analytics cookies:</strong> Help us understand how visitors interact with our site</li>
          <li><strong>Preference cookies:</strong> Remember your dark/light mode choice</li>
        </ul>
        <p>
          You can control cookies through your browser settings. Disabling certain cookies may affect site functionality.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">5. Data Security</h2>
        <p>
          We implement industry-standard security measures to protect your personal information. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">6. Your Rights</h2>
        <p>
          Depending on your location, you may have the right to:
        </p>
        <ul className="list-inside list-disc space-y-2 pl-4">
          <li>Access the personal data we hold about you</li>
          <li>Request deletion of your personal data</li>
          <li>Opt out of marketing communications</li>
          <li>Request a copy of your data</li>
        </ul>
        <p>
          To exercise any of these rights, please contact us at the email address below.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">7. Children&apos;s Privacy</h2>
        <p>
          Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the &quot;Last updated&quot; date above.
        </p>

        <h2 className="text-2xl font-semibold tracking-tight">9. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at:
        </p>
        <p>
          <strong>Email:</strong> privacy@lifetimedealreview.xyz
        </p>
      </div>
    </section>
  );
}
