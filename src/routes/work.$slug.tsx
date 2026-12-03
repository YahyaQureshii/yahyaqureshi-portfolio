import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { pillButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/Reveal";
import { BrandingGrid, InstagramReelsGrid, LongformGrid, ShortsGrid, ThumbnailGrid } from "@/components/site/Showcase";
import { PROJECTS } from "@/lib/site-data";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = PROJECTS.findIndex((p) => p.slug === params.slug);
    const project = PROJECTS[index];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    if (index === -1 || !project || !next) throw notFound();
    return { project, next };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project not found | Yahya Qureshi" }, { name: "robots", content: "noindex" }] };
    const { project } = loaderData;
    const title = `${project.name} — ${project.category} | Yahya Qureshi`;
    return {
      meta: [
        { title },
        { name: "description", content: project.description },
        { property: "og:title", content: title },
        { property: "og:description", content: project.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 pt-24 text-center">
      <h1 className="text-5xl font-semibold">Project not found</h1>
      <Link to="/work" className={pillButton({ variant: "ink" })}>
        Back to work
      </Link>
    </div>
  ),
  component: CaseStudy,
});

function CaseStudy() {
  const { project, next } = Route.useLoaderData();

  const sections = [
    { label: "Overview", body: project.overview },
    { label: "Challenge", body: project.challenge },
    { label: "Creative Approach", body: project.approach },
    { label: "Execution", body: project.execution },
  ];

  return (
    <article>
      <header className="bg-hero pb-12 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link to="/work" className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> All work
          </Link>
          <p className="eyebrow mt-8 animate-word-in">/ {project.category}</p>
          <h1 className="text-mega mt-3 animate-word-in text-5xl [animation-delay:100ms] sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            {project.name}
          </h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full bg-background/80 px-3.5 py-1.5 text-sm font-medium shadow-soft">
                {t}
              </span>
            ))}
            <span className="rounded-full bg-ink px-3.5 py-1.5 text-sm font-medium text-ink-foreground">{project.region}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            {project.imageFit === "contain" ? (
              <div className="mx-auto grid aspect-square w-full max-w-3xl place-items-center bg-ink p-10 md:p-14">
                <img src={project.image} alt={`${project.name} logo`} width={800} height={800} className="h-full w-auto object-contain" />
              </div>
            ) : (
              <img src={project.image} alt={`${project.name} hero visual`} width={1600} height={1104} className="w-full object-cover" />
            )}
          </div>
        </Reveal>
      </div>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 md:grid-cols-[18rem_1fr]">
          <aside className="md:sticky md:top-28 md:self-start">
            <dl className="space-y-6 rounded-3xl bg-secondary p-6 text-sm">
              <div>
                <dt className="text-muted-foreground">Client</dt>
                <dd className="mt-1 font-semibold">{project.name}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Role</dt>
                <dd className="mt-1 font-semibold">{project.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Market</dt>
                <dd className="mt-1 font-semibold">{project.region}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Deliverables</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.deliverables.map((d) => (
                    <span key={d} className="rounded-full bg-background px-2.5 py-1 text-xs font-medium">
                      {d}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="space-y-16">
            {sections.map((s, i) => (
              <Reveal key={s.label}>
                <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                  <p className="font-display text-sm font-medium text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} — {s.label}
                  </p>
                  <p className="font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">{s.body}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">05 — Deliverables</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 rounded-2xl bg-secondary px-4 py-3 font-medium">
                      <span className="h-2.5 w-2.5 rounded-full bg-lime-deep" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">
                  06 — {project.gallery?.length ? (project.gallery.some((g) => g.layout === "board") ? "Before / After Thumbnails" : "Thumbnails") : "Final Visuals"}
                </p>
                {project.gallery?.length ? (
                  <ThumbnailGrid images={project.gallery} />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <img src={project.image} alt={`${project.name} visual detail`} loading="lazy" width={1600} height={1104} className="aspect-square w-full rounded-3xl object-cover object-left" />
                    <img src={project.image} alt={`${project.name} visual detail`} loading="lazy" width={1600} height={1104} className="aspect-square w-full rounded-3xl object-cover object-right" />
                  </div>
                )}
              </div>
            </Reveal>
            {project.videos?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">07 — Long-form edits</p>
                <LongformGrid videos={project.videos} />
              </div>
            ) : null}
            {project.mp4s?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Videos</p>
                <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
                  {project.mp4s.map((v) => (
                    <figure key={v.src}>
                      <video src={v.src} controls playsInline preload="metadata" className="aspect-[9/16] w-full rounded-2xl bg-ink object-cover shadow-soft" />
                      <figcaption className="mt-3 font-display text-base font-semibold">{v.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ) : null}
            {project.pdfs?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Documents</p>
                <div className="flex flex-wrap gap-3">
                  {project.pdfs.map((d) => (
                    <a key={d.href} href={d.href} target="_blank" rel="noreferrer" className={pillButton({ variant: "outline" })}>
                      <FileText className="h-4 w-4" /> {d.title}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
            {project.shorts?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Short-form edits</p>
                <ShortsGrid videos={project.shorts} />
              </div>
            ) : null}
            {project.instagramReels?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Instagram reels</p>
                <InstagramReelsGrid reels={project.instagramReels} />
              </div>
            ) : null}
            {project.social?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Social media</p>
                <ThumbnailGrid images={project.social} className="sm:grid-cols-3" />
              </div>
            ) : null}
            {project.branding?.length ? (
              <div className="grid gap-4 border-t border-foreground/10 pt-8 md:grid-cols-[10rem_1fr]">
                <p className="font-display text-sm font-medium text-muted-foreground">Branding</p>
                <BrandingGrid images={project.branding} />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <Link
        to="/work/$slug"
        params={{ slug: next.slug }}
        className="group block border-t border-foreground/10 bg-secondary transition-colors duration-500 hover:bg-lime"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-16 sm:px-8 md:py-24">
          <div className="min-w-0">
            <p className="eyebrow">/ Next project</p>
            <p className="mt-2 truncate font-display text-4xl font-bold tracking-tight md:text-7xl">{next.name}</p>
          </div>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ink text-lime transition-transform duration-500 group-hover:translate-x-2 md:h-24 md:w-24">
            <ArrowRight className="h-7 w-7" />
          </span>
        </div>
      </Link>
    </article>
  );
}
