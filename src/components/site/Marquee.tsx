import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  separator?: ReactNode;
  reverse?: boolean;
  duration?: number;
};

export function Marquee({ items, className, itemClassName, separator, reverse, duration = 30 }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <div key={i} className="flex shrink-0 items-center">
          <span className={itemClassName}>{item}</span>
          {separator ?? null}
        </div>
      ))}
    </div>
  );

  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
