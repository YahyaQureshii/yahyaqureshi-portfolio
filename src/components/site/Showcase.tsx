import { Play } from "lucide-react";
import { useState } from "react";
import type { GalleryImage, LongformVideo } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function ThumbnailGrid({ images, className }: { images: GalleryImage[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {images.map((img, i) => (
        <Reveal key={img.src} delay={(i % 3) * 80}>
          <a
            href={img.src}
            target="_blank"
            rel="noreferrer"
            className="group block overflow-hidden rounded-2xl bg-muted shadow-soft ring-1 ring-foreground/5"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              width={1280}
              height={720}
              className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </a>
        </Reveal>
      ))}
    </div>
  );
}

/** YouTube embed that only loads the player after a click, so pages stay fast. */
export function YouTubeEmbed({ video }: { video: LongformVideo }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink shadow-soft ring-1 ring-foreground/5">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: ${video.title}`}
            className="group absolute inset-0 h-full w-full"
          >
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-lime transition-transform duration-300 group-hover:scale-110 md:h-20 md:w-20">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="font-display text-lg font-semibold leading-snug tracking-tight md:text-xl">{video.title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{video.client}</p>
      </figcaption>
    </figure>
  );
}

export function LongformGrid({ videos, className }: { videos: LongformVideo[]; className?: string }) {
  return (
    <div className={cn("grid gap-8", className)}>
      {videos.map((v, i) => (
        <Reveal key={v.id} delay={(i % 2) * 100}>
          <YouTubeEmbed video={v} />
        </Reveal>
      ))}
    </div>
  );
}
