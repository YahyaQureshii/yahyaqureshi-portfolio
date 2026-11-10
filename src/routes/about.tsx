import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap } from "lucide-react";
import profile from "@/assets/yahya-profile.webp.asset.json";
import { pillButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ProcessSection, SkillsGrid } from "@/components/site/sections";

const TITLE = "About Yahya Qureshi | Creative Technologist & CS Graduate";
const DESC =
  "Yahya Qureshi is a Creative Technologist, Computer Science graduate and founder of CREVANT, working across graphic design, video editing, AI creatives, web development and branding.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Hybrid creative.
            <br />
            <span className="serif-accent font-normal">Technologist.</span>
          </>
        }
      >
        Design, video, AI, web and strategy — handled as one connected craft.
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <Reveal className="md:sticky md:top-28">
            <div className="relative">
              <div className="absolute -left-3 -top-3 h-full w-full rotate-[-3deg] rounded-[2rem] bg-lime" />
              <div className="relative overflow-hidden rounded-[2rem] bg-secondary">
                <img
                  src={profile.url}
                  alt="Yahya Qureshi portrait"
                  width={800}
                  height={800}
                  loading="lazy"
                  className="w-full"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-background/85 px-4 py-3 text-sm backdrop-blur">
                  <span className="font-semibold">Yahya Qureshi</span>
                  <span className="text-muted-foreground">Founder, CREVANT</span>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8 text-lg leading-relaxed text-foreground/80">
            <Reveal>
              <p className="font-display text-3xl font-medium leading-tight tracking-tight text-foreground md:text-4xl">
                Yahya Qureshi is a Creative Technologist and recent Computer Science graduate from NFC Institute of Engineering & Technology, Multan.
              </p>
            </Reveal>
            <Reveal>
              <p>
                He runs <strong className="text-foreground">CREVANT</strong>, a digital creative studio focused on combining creativity, technology, AI, and digital storytelling.
              </p>
            </Reveal>
            <Reveal>
              <p>
                His experience spans graphic design, video editing, branding, motion graphics, social media, AI-generated creative production, automation, web development, UI/UX, thumbnail design, and digital marketing.
              </p>
            </Reveal>
            <Reveal>
              <p>
                His strength isn't being limited to one discipline. He handles complete digital ecosystems — from brand identity and social media to websites, advertisements, AI content, videos, and creative strategy — for international and local clients alike.
              </p>
            </Reveal>
            <Reveal>
              <blockquote className="rounded-3xl bg-ink p-8 text-ink-foreground md:p-10">
                <p className="serif-accent text-3xl leading-tight md:text-4xl">
                  “I don't just design assets. I build <span className="text-lime">complete digital experiences.</span>”
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Expertise" title={<>Skills, <span className="serif-accent">not percentages</span></>}>
            Twelve disciplines practised together, so every project gets the full picture.
          </SectionHeading>
          <div className="mt-14">
            <SkillsGrid />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-10 rounded-[2.5rem] border border-foreground/10 bg-card p-8 shadow-soft md:grid-cols-[auto_1fr_1fr] md:items-center md:p-14">
              <span className="grid h-20 w-20 place-items-center rounded-3xl bg-lime">
                <GraduationCap className="h-9 w-9" />
              </span>
              <div>
                <p className="eyebrow">/ Education</p>
                <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Bachelor's Degree in Computer Science</h2>
                <p className="mt-2 text-muted-foreground">NFC Institute of Engineering & Technology, Multan · Graduated 2026</p>
              </div>
              <p className="serif-accent text-2xl leading-snug md:text-3xl">
                “Computer Science gave me the technical foundation. Creative work gave me the language to turn technology into experiences.”
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessSection />

      <section className="pb-24">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-5">
          <Link to="/work" className={pillButton({ variant: "ink", size: "lg" })}>
            View Selected Work <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/contact" className={pillButton({ variant: "outline", size: "lg" })}>
            Let's Work Together
          </Link>
        </div>
      </section>
    </>
  );
}
