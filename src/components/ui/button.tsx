import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const variants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius)] border border-transparent text-[0.78rem] font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-(--ease-luxe) outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-espresso text-ivory hover:bg-mocha-deep",
        gold: "bg-gold text-espresso hover:bg-ivory",
        outline: "border-espresso/80 bg-transparent text-espresso hover:bg-espresso hover:text-ivory",
        light: "border-ivory/70 bg-transparent text-ivory hover:bg-ivory hover:text-espresso",
        secondary: "bg-sand text-espresso hover:bg-linen",
        ghost: "normal-case tracking-normal text-sm hover:bg-sand",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "normal-case tracking-normal text-sm text-espresso underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-4 text-[0.72rem]",
        lg: "h-14 px-10",
        icon: "size-11",
        "icon-sm": "size-10",
        "icon-xs": "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// cn fusionne les classes conflictuelles (ex. bordure) quand le style est utilisé hors <Button>
const buttonVariants = (props?: VariantProps<typeof variants> & { className?: string }) => cn(variants(props))

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof variants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  )
}

export { Button, buttonVariants }
