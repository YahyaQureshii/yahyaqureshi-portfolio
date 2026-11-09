import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProcessSection, ServicesList } from "@/components/site/sections";

const TITLE = "Services | Graphic Design, Video Editing, AI Creatives & Web — Yahya Qureshi";
const DESC =
  "Graphic design, video editing, AI creative production, AI automation, web development, motion graphics, thumbnail design, social media management and branding by Yahya Qureshi.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            What I <span className="serif-accent font-normal">create</span>
          </>
        }
      >
        Nine disciplines, one creative partner. Pick a single service or hand over the whole ecosystem.
      </PageHero>
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ServicesList />
        </div>
      </section>
      <ProcessSection />
    </>
  );
}
