"use client";

import Image from "next/image";
import { Play } from "lucide-react";

interface AppSumoVideoProps {
  videoUrl: string;
  productName: string;
}

export function AppSumoVideo({ videoUrl, productName }: AppSumoVideoProps) {
  if (!videoUrl) return null;

  // Extract video ID from embed URL for thumbnail
  const videoId = videoUrl.split("/embed/")[1]?.split("?")[0];
  const thumbnailUrl = videoId
    ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
    : "";

  return (
    <section className="mx-auto max-w-[740px] space-y-4" aria-label={`${productName} AppSumo video`}>
      <h2 className="text-xl font-semibold">AppSumo Product Demo</h2>

      {thumbnailUrl && (
        <div
          className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted cursor-pointer"
          onClick={() => window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank");
            }
          }}
        >
          <Image
            src={thumbnailUrl}
            alt={`${productName} AppSumo demo video thumbnail`}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 740px"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity hover:bg-black/50">
            <Play className="h-16 w-16 text-white drop-shadow-lg transition-transform hover:scale-110" />
          </div>
          {/* YouTube badge */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            <svg className="h-3.5 w-3.5 text-red-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.166 3.166 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.166 3.166 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.166 3.166 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.166 3.166 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
              <path d="M10.03 17.234V6.781l8.573 5.226-8.573 5.227z" fill="white" />
            </svg>
            Watch on YouTube
          </div>
        </div>
      )}

      <p className="text-sm text-foreground/60">
        Click to watch the AppSumo demo video on YouTube (opens in new tab).
      </p>
    </section>
  );
}