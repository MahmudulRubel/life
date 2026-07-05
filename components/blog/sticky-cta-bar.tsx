"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

interface StickyCtaBarProps {
  affiliateLink: string;
  productName: string;
  price?: string;
  dealStatus: string;
}

export function StickyCtaBar({ affiliateLink, productName, price, dealStatus }: StickyCtaBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA bar after scrolling down 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible || dealStatus !== "active") return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] border-t border-border bg-background/95 p-4 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] backdrop-blur-md animate-in slide-in-from-bottom-full duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="hidden sm:block">
          <p className="text-sm font-medium">
            <span className="text-foreground/60">Reading review: </span>
            <strong className="text-foreground">{productName}</strong>
          </p>
        </div>
        <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
          {price && (
            <div className="flex flex-col sm:items-end">
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-primary">
                <Zap className="mr-1 h-3 w-3" /> Lifetime Deal
              </span>
              <span className="text-base font-extrabold">{price}</span>
            </div>
          )}
          <Link
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-105"
          >
            Claim Deal <ArrowRight className="hidden h-4 w-4 sm:block" />
          </Link>
        </div>
      </div>
    </div>
  );
}
