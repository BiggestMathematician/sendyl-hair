import Link from "@/i18n/link";
import { Brand } from "@/components/brand/logo";
import { SilkCanvas } from "@/components/three/silk-canvas";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/fr";

export function Hero({ t }: { t: Dictionary["home"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-7rem)] items-center overflow-hidden text-ivory">
      <SilkCanvas className="-z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgb(18_11_7/0.55)_100%)]" />
      <div className="container-luxe flex flex-col items-center py-24 text-center">
        <Brand shape="mark" decorative className="w-28 text-gold sm:w-36" />
        <p className="eyebrow mt-8 text-gold">{t.hero.eyebrow}</p>
        <h1 id="hero-title" className="mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
          {t.hero.title}<em className="font-serif italic text-[#e8d3ad]">{t.hero.titleEm}</em>
        </h1>
        <p className="mt-6 max-w-xl text-base text-ivory/85 sm:text-lg">
          {t.hero.text}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/perruques/" className={buttonVariants({ variant: "gold", size: "lg" })}>
            {t.hero.wigs}
          </Link>
          <Link href="/nouveautes/" className={buttonVariants({ variant: "light", size: "lg" })}>
            {t.hero.new}
          </Link>
        </div>
      </div>
    </section>
  );
}
