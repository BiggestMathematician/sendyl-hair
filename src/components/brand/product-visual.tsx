import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Visual } from "@/lib/types";
import { Brand } from "@/components/brand/logo";

const light = ["sable", "ivoire", "miel"];

interface ProductVisualProps {
  visual: Visual;
  index?: number;
  priority?: boolean;
  className?: string;
  alt?: string;
}

// Visuel provisoire : texture soie précompilée + illustration de marque, en attendant les photos
export function ProductVisual({ visual, index = 0, priority, className, alt }: ProductVisualProps) {
  const isPhoto = visual.src.includes("/") || visual.src.startsWith("http");
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden bg-sand", className)}>
      <img
        src={isPhoto ? visual.src : asset(`/textures/${visual.src}.webp`)}
        alt={alt ?? visual.alt}
        width={800}
        height={1000}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      {!isPhoto && (
        <Brand
          shape="mark"
          decorative
          className={cn(
            "absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 opacity-80",
            light.includes(visual.tone) ? "text-espresso/70" : "text-ivory/85",
            index % 2 === 1 && "w-[78%] -translate-y-[44%]",
            index % 4 === 2 && "w-[46%]",
          )}
        />
      )}
    </div>
  );
}
