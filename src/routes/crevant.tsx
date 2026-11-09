import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { pillButton } from "@/components/site/buttons";
import { Magnetic } from "@/components/site/Magnetic";
import { Marquee } from "@/components/site/Marquee";
import { Reveal } from "@/components/site/Reveal";
import { CONTACT, CREVANT_SERVICES } from "@/lib/site-data";

const TITLE = "CREVANT | Digital Creative Studio by Yahya Qureshi";
const DESC =
  "CREVANT is a digital creative studio in Pakistan combining design, technology, AI, content and strategy — graphic design, video, AI creatives, web, motion, social and branding.";

export const Route = createFileRoute("/crevant")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/crevant" }],
  }),
  component: CrevantPage,
});

function CrevantPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-ink pb-20 pt-36 text-ink-foreground md:pt-44">
        <div className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] bg-glow opacity-30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow animate-word-in text-ink-muted">/ The studio</p>
          <h1 className="text-mega mt-4 animate-word-in text-[22vw] text-lime [animation-delay:100ms] lg:text-[15rem]">CREVANT</h1>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
            <p className="max-w-2xl animate-word-in font-display text-3xl font-medium leading-tight tracking-tight [animation-delay:200ms] md:text-5xl">
              A digital creative studio combining <span className="serif-accent font-normal text-lime">design, technology, AI,</span> content, and strategy.
            </p>
            <div className="space-y-4">
              <p className="text-ink-muted">
                Founded by Yahya Qureshi, CREVANT brings every creative discipline under one roof — so brands get one partner for their whole digital presence.
              </p>
              <Magnetic>
                <a href={CONTACT.crevant} target="_blank" rel="noreferrer" className={pillButton({ variant: "lime", size: "lg" })}>
                  Explore CREVANT Portfolio <ArrowUpRight className="h-5 w-5 transition-transform group-hover/btn:rotate-45" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lime py-5 text-ink">
        <Marquee
          items={CREVANT_SERVICES.map((s) => s.toUpperCase())}
          itemClassName="font-display text-2xl font-bold tracking-tight md:text-4xl"
          separator={<span className="mx-6 md:mx-10">✦</span>}
          duration={35}
        />
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">/ What CREVANT provides</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl md:text-6xl">
              One studio. <span className="serif-accent">Every format.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CREVANT_SERVICES.map((s, i) => (
              <Reveal key={s} delay={(i % 3) * 90}>
                <div className="group flex h-full min-h-44 flex-col justify-between rounded-3xl border border-foreground/10 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:text-ink-foreground">
                  <span className="font-display text-sm text-muted-foreground group-hover:text-lime">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-3xl font-semibold capitalize">{s}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 flex flex-wrap justify-center gap-3">
            <a href={CONTACT.crevant} target="_blank" rel="noreferrer" className={pillButton({ variant: "ink", size: "lg" })}>
              Explore CREVANT Portfolio <ArrowUpRight className="h-5 w-5" />
            </a>
            <Link to="/contact" className={pillButton({ variant: "outline", size: "lg" })}>
              Start a Project
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
