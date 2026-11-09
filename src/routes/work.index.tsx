import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { PROJECTS } from "@/lib/site-data";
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
    </>
  );
}
