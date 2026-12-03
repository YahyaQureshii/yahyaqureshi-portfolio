import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Project } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  index?: number;
  size?: "lg" | "md";
  className?: string;
  /** Natural image height (masonry) so tall designs are never cropped. */
  masonry?: boolean;
};

export function ProjectCard({ project, index, size = "md", className, masonry = false }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };

  return (
    <Link
      ref={ref}
      to="/work/$slug"
      params={{ slug: project.slug }}
      onMouseMove={onMove}
      onMouseLeave={() => setPos(null)}
      className={cn("group block cursor-none focus-visible:outline-none", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl bg-muted shadow-soft ring-1 ring-foreground/5",
          (!masonry || project.imageFit === "contain") && "aspect-square",
        )}
      >
        <img
          src={project.image}
          alt={`${project.name} — ${project.category}`}
          loading="lazy"
          width={1600}
          height={1104}
          className={cn(
            masonry && project.imageFit !== "contain" ? "h-auto w-full" : "h-full w-full",
            "transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]",
            project.imageFit === "contain" ? "bg-ink object-contain p-8 md:p-10" : "object-cover",
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
              {t}
            </span>
          ))}
        </div>

        {typeof index === "number" ? (
          <span className="absolute right-5 top-4 font-display text-sm font-semibold text-ink-foreground/90">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}

        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-ink-foreground">
          <span className="text-xs uppercase tracking-[0.18em] opacity-90">{project.region}</span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 group-hover:rotate-45 md:hidden">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        {/* Cursor-follow bubble (desktop) */}
        <span
          className={cn(
            "pointer-events-none absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-ink shadow-lime transition-[opacity,scale] duration-300 md:inline-flex",
            pos ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
          style={pos ? { left: pos.x, top: pos.y } : { left: "50%", top: "50%" }}
        >
          View Case Study <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h3 className={cn("font-semibold leading-tight", size === "lg" ? "text-2xl md:text-3xl" : "text-xl md:text-2xl")}>
            {project.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>
        </div>
      </div>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{project.description}</p>
    </Link>
  );
}
