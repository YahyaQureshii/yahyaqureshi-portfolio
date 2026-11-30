import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { BrandingGrid, InstagramReelsGrid, LongformGrid, ShortsGrid, ThumbnailGrid } from "@/components/site/Showcase";
import { ALL_BRANDING, ALL_INSTAGRAM_REELS, ALL_LONGFORM, ALL_SOCIAL, ALL_SHORTS, ALL_THUMBNAILS, PROJECTS } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const TITLE = "Selected Work | Yahya Qureshi — Design, Video, AI & Branding";
const DESC =
  "Curated projects by Yahya Qureshi: podcast video editing, thumbnails, restaurant branding, AI advertising, UI/UX app design, websites and social media.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkPage,
});

const FILTERS = ["All", "Video", "Branding", "AI", "Social", "Web", "UI/UX", "Packaging", "Thumbnails"];

function WorkPage() {
  const [filter, setFilter] = useState("All");
  const list = useMemo(
    () => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter))),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            Selected <span className="serif-accent font-normal">work</span>
          </>
        }
      >
        A curated mix of video, branding, AI, product and web — for international studios and local brands.
      </PageHero>

      <section className="pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="sticky top-20 z-30 -mx-2 mb-12 flex gap-2 overflow-x-auto px-2 py-3 [scrollbar-width:none]">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  filter === f
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-foreground/15 bg-background/80 backdrop-blur hover:border-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 120} className={i % 2 === 1 ? "md:mt-20" : ""}>
                <ProjectCard project={p} index={PROJECTS.indexOf(p)} />
              </Reveal>
            ))}
          </div>
          {list.length === 0 ? <p className="text-center text-muted-foreground">No projects in this category yet.</p> : null}
        </div>
      </section>

      {ALL_LONGFORM.length ? (
        <section id="longform" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Long-form" title={<>Long-form <span className="serif-accent font-normal">edits</span></>}>
              Full podcast and interview episodes, cut for pacing, story and retention.
            </SectionHeading>
            <LongformGrid videos={ALL_LONGFORM} className="mt-14 md:grid-cols-2 lg:grid-cols-3" />
          </div>
        </section>
      ) : null}

      {ALL_SHORTS.length ? (
        <section id="shortform" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Short-form" title={<>Short-form <span className="serif-accent font-normal">edits</span></>}>
              Vertical clips with hooks, captions and pacing built for Shorts, Reels and TikTok.
            </SectionHeading>
            <ShortsGrid videos={ALL_SHORTS} className="mt-14 lg:grid-cols-4" />
          </div>
        </section>
      ) : null}

      {ALL_INSTAGRAM_REELS.length ? (
        <section id="instagram-reels" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Instagram" title={<>Instagram <span className="serif-accent font-normal">reels</span></>}>Short-form reels edited for brand social feeds.</SectionHeading>
            <InstagramReelsGrid reels={ALL_INSTAGRAM_REELS} className="mt-14 lg:grid-cols-6" />
          </div>
        </section>
      ) : null}

      {ALL_THUMBNAILS.length ? (
        <section id="thumbnails" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Thumbnails" title={<>Thumbnail <span className="serif-accent font-normal">design</span></>}>
              Click-worthy podcast thumbnails designed as a consistent series for each show.
            </SectionHeading>
            <ThumbnailGrid images={ALL_THUMBNAILS} className="mt-14 lg:grid-cols-3" />
          </div>
        </section>
      ) : null}

      {ALL_SOCIAL.length ? (
        <section id="social-media" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Social media" title={<>Social media <span className="serif-accent font-normal">management</span></>}>Profile, reels and posts grids planned as one consistent feed.</SectionHeading>
            <ThumbnailGrid images={ALL_SOCIAL} className="mt-14 sm:grid-cols-3" />
          </div>
        </section>
      ) : null}

      {ALL_BRANDING.length ? (
        <section id="branding" className="scroll-mt-24 border-t border-foreground/10 py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Branding" title={<>Brand <span className="serif-accent font-normal">identity</span></>}>
              Logos, palettes, mockups and show graphics that give each brand a recognisable look.
            </SectionHeading>
            <BrandingGrid images={ALL_BRANDING} className="mt-14" />
          </div>
        </section>
      ) : null}
    </>
  );
}
