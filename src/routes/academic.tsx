import { createFileRoute } from "@tanstack/react-router";
import { HomeView } from "@/components/site/HomeView";
import { SITE_DESCRIPTION } from "@/lib/site-data";

const TITLE = "Yahya Qureshi | CS Graduate & BCI Researcher";

export const Route = createFileRoute("/academic")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/academic" }],
  }),
  component: () => <HomeView view="academic" />,
});
