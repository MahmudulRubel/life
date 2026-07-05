"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Lock } from "lucide-react";

import type { DealStatus } from "@/types/post";

interface AffiliateCtaProps {
  href: string;
  dealStatus: DealStatus;
}

export function AffiliateCta({ href, dealStatus }: AffiliateCtaProps) {
  const isActive = dealStatus === "active";
  const [revealed, setRevealed] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isActive && !revealed) {
      setRevealed(true);
      // The Link component handles navigation, and target="_blank" opens the new tab.
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-primary/5 p-6 sm:p-8">
      {/* Decorative background element */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Zap className="h-3 w-3" /> Limited Time Offer
          </p>
          <h3 className="text-2xl font-bold tracking-tight">
            {isActive ? "Ready to grab this deal?" : "Deal is no longer active"}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-foreground/60">
            {isActive
              ? "Click below to reveal the best price and claim your lifetime access before the cost goes up. All AppSumo deals come with a 60-day money-back guarantee."
              : "This deal may have expired. Check AppSumo for current offers on similar products."}
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-foreground/50">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-green-500" /> 60-day guarantee
            </span>
            <span className="inline-flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-amber-500" /> Lifetime access
            </span>
          </div>
        </div>
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold shadow-sm transition-all ${
            isActive
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-md"
              : "bg-foreground/10 text-foreground/70"
          }`}
        >
          {isActive ? (
            revealed ? (
              <>
                Go to AppSumo <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" /> Click to Reveal Price
              </>
            )
          ) : (
            "View Listing"
          )}
        </Link>
      </div>
    </div>
  );
}
