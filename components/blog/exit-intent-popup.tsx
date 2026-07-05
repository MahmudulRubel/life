"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight, Zap } from "lucide-react";

interface ExitIntentPopupProps {
  affiliateLink: string;
  productName: string;
}

export function ExitIntentPopup({ affiliateLink, productName }: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Check if mouse leaves through the top of the window (intent to close tab/go to address bar)
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };
    
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-primary/20 bg-card p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-4 rounded-full p-2 text-foreground/50 hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="mb-2 text-2xl font-bold tracking-tight">Wait! Don&apos;t miss this deal.</h3>
          <p className="mb-6 text-foreground/70 leading-relaxed">
            Get lifetime access to <strong className="text-foreground">{productName}</strong> before the AppSumo deal expires. 60-day money-back guarantee included!
          </p>
          <Link
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsVisible(false)}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-[1.02]"
          >
            Claim 10% Off New Account <ArrowRight className="h-4 w-4" />
          </Link>
          <button 
            onClick={() => setIsVisible(false)}
            className="mt-5 text-sm font-medium text-foreground/50 transition-colors hover:text-foreground"
          >
            No thanks, I&apos;ll pay full price later
          </button>
        </div>
      </div>
    </div>
  );
}
