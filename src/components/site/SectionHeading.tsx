import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  align?: "left" | "center";
  tone?: "paper" | "ink";
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, className, align = "left", tone = "paper", children }: Props) {
  return (
    <Reveal className={cn(align === "center" ? "mx-auto text-center" : "", "max-w-4xl", className)}>
      <p className={cn("eyebrow", tone === "ink" && "text-ink-muted")}>/ {eyebrow}</p>
      <h2 className="mt-3 text-4xl font-semibold leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">{title}</h2>
      {children ? (
        <div className={cn("mt-5 max-w-xl text-base sm:text-lg", tone === "ink" ? "text-ink-muted" : "text-muted-foreground", align === "center" && "mx-auto")}>
          {children}
        </div>
      ) : null}
    </Reveal>
  );
}
