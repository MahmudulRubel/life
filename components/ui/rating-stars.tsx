import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
}

export function RatingStars({ rating }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-foreground/80" role="img" aria-label={`Rating: ${rating.toFixed(1)} out of 5`}>
      <div className="flex items-center gap-1 text-amber-400" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => {
          const fill = index + 1 <= Math.round(rating);
          return <Star key={index} className={`h-4 w-4 ${fill ? "fill-current" : ""}`} />;
        })}
      </div>
      <span>{rating.toFixed(1)}/5</span>
    </div>
  );
}
