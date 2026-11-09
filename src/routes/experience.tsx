import { createFileRoute } from "@tanstack/react-router";
import { Globe2, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { ClientMarquees } from "@/components/site/sections";
import { INTERNATIONAL_CLIENTS, LOCAL_CLIENTS, PROJECTS } from "@/lib/site-data";
import { Link } from "@tanstack/react-router";

const TITLE = "Experience & Clients | Yahya Qureshi — International and Local Brands";
const DESC =
  "Clients Yahya Qureshi has worked with, from international podcast studios, agencies and tech products to restaurants, retail and real estate brands in Pakistan.";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: ExperiencePage,
});

function ClientColumn({ title, icon, clients }: { title: string; icon: React.ReactNode; clients: string[] }) {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-foreground/15 pb-4">
        <h2 className="flex items-center gap-3 text-2xl font-semibold md:text-3xl">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-lime">{icon}</span>
          {title}
        </h2>
        <span className="font-display text-sm text-muted-foreground">{clients.length} brands</span>
      </div>
      <ul>
        {clients.map((c, i) => {
          const project = PROJECTS.find((p) => p.name === c);
          const inner = (
            <>
              <span className="font-display text-xs text-muted-foreground group-hover:text-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0 truncate text-lg font-medium transition-transform duration-300 group-hover:translate-x-2 md:text-xl">{c}</span>
              {project ? (
                <span className="shrink-0 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-lime">Case study</span>
              ) : (
                <span />
              )}
            </>
          );
          const cls =
            "group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-foreground/10 px-2 py-3.5 transition-colors duration-300 hover:bg-lime";
          return (
            <Reveal as="li" key={c} delay={Math.min(i, 8) * 30}>
              {project ? (
                <Link to="/work/$slug" params={{ slug: project.slug }} className={cls}>
                  {inner}
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title={
          <>
            Global reach,
            <br />
            <span className="serif-accent font-normal">local roots.</span>
          </>
        }
      >
        Podcast studios, agencies and tech products abroad — restaurants, retail, real estate and FMCG brands at home.
      </PageHero>

      <section className="overflow-hidden border-y border-foreground/10 py-10">
        <ClientMarquees />
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 md:grid-cols-2 md:gap-12">
          <ClientColumn title="International" icon={<Globe2 className="h-5 w-5" />} clients={INTERNATIONAL_CLIENTS} />
          <ClientColumn title="Local" icon={<MapPin className="h-5 w-5" />} clients={LOCAL_CLIENTS} />
        </div>
      </section>
    </>
  );
}
