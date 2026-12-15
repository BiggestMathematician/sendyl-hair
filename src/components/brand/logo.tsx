import type { CSSProperties } from "react";
import { asset } from "@/lib/site";
import { cn } from "@/lib/utils";

const shapes = {
  wordmark: { file: "/brand/wordmark.svg", ratio: "2782/476", label: "SENDYL Hair" },
  mark: { file: "/brand/mark.svg", ratio: "1064/1136", label: "Illustration SENDYL Hair : visage féminin aux cheveux au vent" },
  tagline: { file: "/brand/tagline.svg", ratio: "2228/140", label: "100% Premium Fiber Hair" },
};

interface BrandProps {
  shape?: keyof typeof shapes;
  className?: string;
  decorative?: boolean;
}

// Logo vectorisé, recolorable via currentColor (masque CSS, fichier mis en cache)
export function Brand({ shape = "wordmark", className, decorative }: BrandProps) {
  const s = shapes[shape];
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : s.label}
      aria-hidden={decorative || undefined}
      className={cn("brand-mask block", className)}
      style={{ "--mask": `url(${asset(s.file)})`, aspectRatio: s.ratio } as CSSProperties}
    />
  );
}
