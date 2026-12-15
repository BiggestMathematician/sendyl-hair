import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({ value, count, className }: { value: number; count?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-sm", className)}>
      <span role="img" aria-label={`Note : ${value.toFixed(1)} sur 5`} className="flex text-gold-deep">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden className={cn("size-3.5", i < Math.round(value) ? "fill-current" : "opacity-40")} strokeWidth={1.2} />
        ))}
      </span>
      {count !== undefined && <span className="text-cocoa">({count} avis)</span>}
    </div>
  );
}
