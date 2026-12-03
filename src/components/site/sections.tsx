import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  CONTACT,
  CREVANT_SERVICES,
  INTERNATIONAL_CLIENTS,
  LOCAL_CLIENTS,
  PROCESS,
  SERVICES,
  SKILLS,
  CLIENT_LOGOS,
  MENTORSHIP,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { pillButton } from "./buttons";
import { Magnetic } from "./Magnetic";
import { Marquee } from "./Marquee";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const Dot = () => <span className="mx-5 inline-block h-2 w-2 rounded-full bg-lime-deep md:mx-8" />;

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[60rem] -translate-x-1/2 bg-glow opacity-50 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Creative Process" align="center" title={<>Here's how <span className="serif-accent">it works</span></>} />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.n} delay={i * 110}>
              <div
                className={cn(
                  "group relative flex h-full min-h-72 flex-col justify-between rounded-3xl bg-card/80 p-7 shadow-soft ring-1 ring-foreground/5 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:rotate-0 hover:bg-lime",
                  i % 2 === 0 ? "lg:-rotate-2" : "lg:mt-10 lg:rotate-2",
                )}
              >
                <span className="font-display text-6xl font-light tracking-tighter">{step.n}</span>
                <div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/80">{step.text}</p>
                </div>
                <span className="absolute right-6 top-7 h-3 w-3 rounded-full border-2 border-lime-deep bg-background transition-colors group-hover:bg-ink" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClientMarquees({ tone = "paper" }: { tone?: "paper" | "ink" }) {
  const item = cn(
    "font-display text-2xl font-semibold tracking-tight md:text-4xl transition-colors",
    tone === "ink" ? "text-ink-foreground/80 hover:text-lime" : "text-foreground/35 hover:text-foreground",
  );
  return (
    <div className="space-y-4 py-6">
      <Marquee items={INTERNATIONAL_CLIENTS} itemClassName={item} separator={<Dot />} duration={70} />
      <Marquee items={LOCAL_CLIENTS} itemClassName={item} separator={<Dot />} duration={80} reverse />
    </div>
  );
}

export function ServicesList({ limit }: { limit?: number }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <ul className="border-t border-foreground/10">
      {list.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 50}>
          <div className="group relative border-b border-foreground/10 transition-colors duration-500 hover:bg-lime">
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-2 py-6 md:gap-8 md:px-6 md:py-8">
              <span className="font-display text-sm font-medium text-muted-foreground group-hover:text-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-3xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">{s.title}</h3>
                <p className="mt-1 serif-accent text-lg text-muted-foreground group-hover:text-foreground/75 md:text-xl">{s.blurb}</p>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <div className="flex flex-wrap gap-2 pt-4">
                      {s.items.map((it) => (
                        <span key={it} className="rounded-full border border-foreground/15 px-3 py-1 text-xs font-medium">
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-foreground/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-lime md:h-16 md:w-16">
                <Plus className="h-5 w-5" />
              </span>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function SkillsGrid() {
  return (
    <div className="grid grid-cols-1 border-l border-t border-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
      {SKILLS.map((skill, i) => (
        <Reveal key={skill} delay={(i % 3) * 80}>
          <div className="group relative flex h-full min-h-36 items-end overflow-hidden border-b border-r border-foreground/10 p-6 transition-colors duration-500 hover:bg-ink hover:text-ink-foreground">
            <span className="absolute right-5 top-5 font-display text-xs text-muted-foreground group-hover:text-lime">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-2xl font-semibold leading-tight transition-transform duration-500 group-hover:-translate-y-1 md:text-3xl">
              {skill}
            </h3>
            <span className="absolute bottom-0 left-0 h-1 w-0 bg-lime transition-all duration-700 group-hover:w-full" />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CrevantBlock() {
  return (
    <section className="px-3 py-10 sm:px-5 md:py-16">
      <Reveal>
        <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-lime px-6 py-14 text-ink sm:px-10 md:px-16 md:py-20">
          <p className="pointer-events-none absolute -bottom-10 -right-6 select-none text-mega text-outline text-[28vw] leading-none opacity-15 md:text-[16rem]">
            CREVANT
          </p>
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div>
              <p className="font-serif text-lg italic opacity-70">/ The studio</p>
              <h2 className="mt-3 text-6xl font-bold leading-[0.9] tracking-tighter md:text-8xl">CREVANT</h2>
              <p className="mt-6 max-w-lg text-xl font-medium leading-snug md:text-2xl">
                A digital creative studio combining design, technology, AI, content, and strategy.
              </p>
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                {CREVANT_SERVICES.map((s) => (
                  <span key={s} className="rounded-full border border-ink/20 bg-background/30 px-3.5 py-1.5 text-sm font-medium">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <a href={CONTACT.crevant} target="_blank" rel="noreferrer" className={pillButton({ variant: "ink", size: "lg" })}>
                    Explore CREVANT Portfolio <ArrowUpRight className="h-5 w-5 transition-transform group-hover/btn:rotate-45" />
                  </a>
                </Magnetic>
                <Link to="/crevant" className="inline-flex h-14 items-center px-2 text-base font-semibold underline decoration-2 underline-offset-4 hover:no-underline">
                  About the studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function LogoMarquee() {
  return (
    <section aria-label="Client logos" className="relative z-20 bg-ink py-8">
      <Marquee
        items={CLIENT_LOGOS.map((l) => (
          <img key={l.src} src={l.src} alt={l.name} loading="lazy" width={160} height={56} className="h-12 w-auto max-w-40 object-contain opacity-80 transition-opacity hover:opacity-100 md:h-14" />
        ))}
        separator={<span className="mx-10 inline-block h-2 w-2 rounded-full bg-lime md:mx-14" />}
        duration={25}
      />
    </section>
  );
}

export function MentorshipSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-8 rounded-[2.5rem] bg-ink p-8 text-ink-foreground md:grid-cols-[1fr_auto] md:items-end md:p-14">
            <div>
              <p className="eyebrow text-ink-muted">/ Mentorship & Leadership</p>
              <h2 className="mt-3 text-4xl font-semibold md:text-6xl">{MENTORSHIP.title}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {MENTORSHIP.points.map((pt) => (
                <span key={pt} className="rounded-full bg-lime px-5 py-2.5 font-display text-lg font-semibold text-ink">{pt}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
