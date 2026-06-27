"use client";

import Image from "next/image";
import { useState } from "react";

interface AppSumoGalleryProps {
  features: string[];
  productName: string;
}

export function AppSumoGallery({ features, productName }: AppSumoGalleryProps) {
  if (!features || features.length === 0) return null;

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <section className="mx-auto max-w-[740px] space-y-4" aria-label={`${productName} feature screenshots`}>
      <h2 className="text-xl font-semibold">AppSumo Screenshots</h2>

      {/* Main featured image */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
        <Image
          src={features[selectedIndex]}
          alt={`${productName} feature screenshot ${selectedIndex + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 740px"
          priority={selectedIndex === 0}
        />
      </div>

      {/* Thumbnails */}
      {features.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {features.map((src, index) => (
            <button
              key={src}
              onClick={() => setSelectedIndex(index)}
              className={`flex-shrink-0 relative h-16 w-28 rounded-lg overflow-hidden border-2 transition-all ${
                index === selectedIndex
                  ? "border-primary scale-105 shadow-md"
                  : "border-transparent hover:border-border/50"
              }`}
              aria-label={`View screenshot ${index + 1}`}
              aria-current={index === selectedIndex ? "true" : "false"}
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover"
                sizes="112px"
              />
            </button>
          ))}
        </div>
      )}

      <p className="text-sm text-foreground/60">
        Screenshots from the AppSumo product page. Click thumbnails to view full size.
      </p>
    </section>
  );
}