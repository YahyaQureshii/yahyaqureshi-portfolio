import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import profile from "@/assets/yahya-profile.webp.asset.json";
import { pillButton } from "@/components/site/buttons";
import { Magnetic } from "@/components/site/Magnetic";
import { Marquee } from "@/components/site/Marquee";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { RotatingWords } from "@/components/site/RotatingWords";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ClientMarquees, CrevantBlock, LogoMarquee, MentorshipSection, ProcessSection, ServicesList } from "./sections";
import {
  CONTACT,
  DISCIPLINES,
  INTERNATIONAL_CLIENTS,
  LOCAL_CLIENTS,
  PROJECTS,
  VIEWS,
  categoriesFor,
  projectsForView,
  type ViewType,
  SPECIALTIES,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

const FLOAT_PILLS = [
  { label: "Graphic Design", className: "left-[2%] top-[8%]" },
  { label: "Video Editing", className: "left-[6%] top-[46%]" },
  { label: "AI Creatives", className: "left-[1%] top-[80%]" },
  { label: "Web Development", className: "right-[2%] top-[6%]" },
  { label: "Motion Graphics", className: "right-[5%] top-[44%]" },
  { label: "Brand Identity", className: "right-[1%] top-[80%]" },
];

export function HomeView({ view }: { view: ViewType }) {
  const projects = projectsForView(view);
  const categories = categoriesFor(projects);
  const [filter, setFilter] = useState("All");
  const featured = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))), [filter, projects]);
  const brandCount = INTERNATIONAL_CLIENTS.length + LOCAL_CLIENTS.length;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero pt-28 sm:pt-32">
        <div className="relative z-20 mx-auto max-w-7xl px-5 text-center sm:px-8">
          <div className="inline-flex animate-word-in items-center gap-2 rounded-full bg-background/70 px-4 py-1.5 text-sm shadow-soft backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-lime-deep animate-pulse-dot" />
            Founder of <span className="font-semibold">CREVANT</span> creative studio
          </div>
          <h1 className="mt-6">
            <span className="text-mega block animate-word-in text-[16vw] [animation-delay:80ms] sm:text-[13vw] lg:text-[10.5rem]">
              Yahya Qureshi
            </span>
            <span className="serif-accent relative z-30 -mt-[2vw] block animate-word-in text-[13vw] leading-none [animation-delay:200ms] sm:text-[11vw] lg:-mt-6 lg:text-[8.5rem]">
              {VIEWS[view].headline}
            </span>
          </h1>
        </div>

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative z-10 mx-auto -mt-[6vw] w-[min(560px,86vw)] lg:-mt-16">
            <div className="absolute inset-x-8 bottom-10 top-1/4 rounded-full bg-glow blur-2xl" />
            <img
              src={profile.url}
              alt="Portrait of Yahya Qureshi, Creative Technologist and founder of CREVANT"
              width={800}
              height={800}
              className="relative w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
            />
          </div>

          {/* Left column */}
          <div className="relative z-20 -mt-24 space-y-6 pb-6 lg:absolute lg:bottom-24 lg:left-8 lg:mt-0 lg:w-72 lg:pb-0">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-background px-4 py-2.5 text-sm shadow-soft">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-deep animate-pulse-dot" />
              Available for Global Projects
            </div>
            <div className="flex items-start gap-3 text-sm text-foreground/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                {CONTACT.location}
                <br />
                <span className="font-semibold text-foreground">{brandCount}+ brands</span> across international & local markets.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="relative z-20 pb-16 lg:absolute lg:bottom-24 lg:right-8 lg:w-[22rem] lg:pb-0">
            <p className="text-lg leading-snug md:text-xl">
              Building bold digital experiences through design, video, AI, technology, and creative strategy.
            </p>
            <p className="mt-4 flex items-baseline gap-2 font-display text-2xl font-semibold">
              <span className="text-muted-foreground">↳</span>
              <RotatingWords words={SPECIALTIES} className="text-foreground" />
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <Link to="/work" className={pillButton({ variant: "ink" })}>
                  View Selected Work <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/contact" className={pillButton({ variant: "outline" })}>
                  Let's Work Together
                </Link>
              </Magnetic>
            </div>
            <a
              href={CONTACT.crevant}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-lime-deep decoration-2 underline-offset-4 hover:decoration-foreground"
            >
              View CREVANT Portfolio <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <LogoMarquee />

      {view === "creative" ? <MentorshipSection /> : null}

      {/* MARQUEE */}
      <section className="relative z-20 -mt-2 bg-ink py-5 text-ink-foreground">
        <Marquee
          items={DISCIPLINES}
          itemClassName="font-display text-3xl font-bold uppercase tracking-tight md:text-5xl"
          separator={<span className="mx-6 text-lime md:mx-10">✦</span>}
          duration={28}
        />
      </section>

      {/* INTRO */}
      <section className="relative py-24 md:py-36">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            {FLOAT_PILLS.map((p, i) => (
              <span
                key={p.label}
                className={cn(
                  "absolute inline-flex animate-float items-center gap-2 rounded-full bg-card px-3.5 py-2 text-sm shadow-soft ring-1 ring-foreground/5",
                  p.className,
                )}
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                <span className={cn("h-2.5 w-2.5 rounded-full", i % 2 ? "bg-ink" : "bg-lime-deep")} />
                {p.label}
              </span>
            ))}
          </div>
          <Reveal className="relative mx-auto max-w-3xl text-center">
            <p className="eyebrow">Hello!</p>
            <p className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
              I turn ideas into brands, content, digital products, AI creatives, and{" "}
              <span className="text-muted-foreground/60">experiences that people remember.</span>
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline decoration-lime-deep decoration-2 underline-offset-4">
              More about me <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="pb-24 md:pb-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Best Projects" title={<>Selected <span className="serif-accent">Works</span></>} />
            <Reveal>
              <Link to="/work" className={pillButton({ variant: "outline" })}>
                All projects <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 flex gap-2 overflow-x-auto py-2 [scrollbar-width:none]">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  filter === c ? "border-ink bg-ink text-ink-foreground" : "border-foreground/15 bg-background/80 hover:border-foreground",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-10 columns-1 gap-8 md:columns-2">
            {featured.map((p, i) => (
              <Reveal key={p.slug} className="mb-14 break-inside-avoid" delay={(i % 2) * 120}>
                <ProjectCard project={p} index={i} size={i % 3 === 0 ? "lg" : "md"} masonry />
              </Reveal>
            ))}
          </div>
          {featured.length === 0 ? <p className="mt-10 text-center text-muted-foreground">Projects for this view are coming soon.</p> : null}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Services" title={<>What I <span className="serif-accent">Create</span></>}>
              Not limited to one discipline — complete digital ecosystems, from identity to video to the website.
            </SectionHeading>
            <Reveal>
              <Link to="/services" className={pillButton({ variant: "ink" })}>
                All services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14">
            <ServicesList limit={5} />
          </div>
        </div>
      </section>

      <ProcessSection />

      {/* CLIENTS */}
      <section className="border-y border-foreground/10 py-14">
        <div className="mx-auto mb-6 flex max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <p className="eyebrow">/ Trusted by brands worldwide</p>
          <Link to="/experience" className="text-sm font-semibold underline decoration-lime-deep decoration-2 underline-offset-4">
            See experience
          </Link>
        </div>
        <ClientMarquees />
      </section>

      <CrevantBlock />
    </>
  );
}
