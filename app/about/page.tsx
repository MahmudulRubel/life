import type { Metadata } from "next";
import { Shield, Target, Users } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Lifetime Deals Review — who we are, our mission, and how we help founders and creators find the best SaaS lifetime deals.",
};

const values = [
  {
    icon: Shield,
    title: "Honest Reviews",
    description:
      "Every review is based on hands-on testing. We disclose affiliate relationships and never let commissions influence our ratings.",
  },
  {
    icon: Target,
    title: "Buyer-First Approach",
    description:
      "We focus on what matters to you: value for money, long-term viability, and whether a deal is genuinely worth your time and money.",
  },
  {
    icon: Users,
    title: "Built for Creators",
    description:
      "We understand the needs of founders, freelancers, and creators because we are one of you. Our recommendations come from real experience.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="About us"
        title="Helping you make smarter SaaS decisions"
        description="Lifetime Deals Review was built to cut through the noise of the SaaS lifetime deal market and give you clear, honest, and actionable reviews."
      />

      <div className="grid gap-8 md:grid-cols-3">
        {values.map((value) => (
          <div
            key={value.title}
            className="space-y-4 rounded-2xl border border-border bg-card/60 p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <value.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold tracking-tight">{value.title}</h3>
            <p className="text-foreground/70">{value.description}</p>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <SectionHeading
          eyebrow="Our story"
          title="Why we started this"
        />
        <div className="prose-review max-w-[740px] space-y-4 text-foreground/80">
          <p>
            The SaaS lifetime deal space can be overwhelming. Dozens of new deals appear every week, each promising to solve your problems — but how do you know which ones are actually worth your money?
          </p>
          <p>
            We started Lifetime Deals Review because we got tired of guessing. We wanted a place where every tool is tested hands-on, every review is honest, and every recommendation comes with a clear breakdown of pros, cons, and who it is really for.
          </p>
          <p>
            Whether you are a solo founder looking for your next productivity tool, a freelancer comparing design software, or a team evaluating project management platforms — our goal is to give you the confidence to make the right purchase decision.
          </p>
        </div>
      </div>
    </section>
  );
}
