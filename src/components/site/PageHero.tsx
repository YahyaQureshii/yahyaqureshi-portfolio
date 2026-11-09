import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-hero pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow animate-word-in">/ {eyebrow}</p>
        <h1 className="text-mega mt-4 text-6xl animate-word-in [animation-delay:100ms] sm:text-7xl md:text-8xl lg:text-[9rem]">{title}</h1>
        {children ? (
          <div className="mt-8 max-w-2xl text-lg text-foreground/75 animate-word-in [animation-delay:200ms] md:text-xl">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
