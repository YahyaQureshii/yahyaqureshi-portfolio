import { cva, type VariantProps } from "class-variance-authority";

export const pillButton = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97]",
  {
    variants: {
      variant: {
        ink: "bg-ink text-ink-foreground shadow-lift hover:bg-lime hover:text-ink",
        lime: "bg-lime text-ink shadow-lime hover:bg-ink hover:text-lime",
        outline: "border border-foreground/15 bg-card/60 text-foreground backdrop-blur hover:border-foreground hover:bg-foreground hover:text-background",
        onInk: "border border-ink-border text-ink-foreground hover:bg-ink-foreground hover:text-ink",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "ink", size: "md" },
  },
);

export type PillButtonVariants = VariantProps<typeof pillButton>;
