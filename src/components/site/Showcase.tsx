import { Play } from "lucide-react";
import { useState } from "react";
import type { GalleryImage, InstagramReel, LongformVideo, ShortVideo } from "@/lib/site-data";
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
              width={img.layout === "board" ? 640 : 1280}
              height={img.layout === "board" ? 800 : 720}
              className={cn("w-full transition-transform", img.layout === "board" ? "h-auto object-contain" : "aspect-video object-cover")}
              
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

/** Vertical YouTube Shorts embed, loads the player only on click. */
export function ShortEmbed({ video }: { video: ShortVideo }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink shadow-soft ring-1 ring-foreground/5">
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
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`} className="group absolute inset-0 h-full w-full">
            <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-ink shadow-lime transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="font-display text-base font-semibold leading-snug tracking-tight">{video.title}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{video.client}</p>
      </figcaption>
    </figure>
  );
}

export function ShortsGrid({ videos, className }: { videos: ShortVideo[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-5 md:grid-cols-3", className)}>
      {videos.map((v, i) => (
        <Reveal key={v.id} delay={(i % 3) * 80}>
          <ShortEmbed video={v} />
        </Reveal>
      ))}
    </div>
  );
}

/** Branding boards shown whole (no cropping), since they mix wide and tall layouts. */
export function BrandingGrid({ images, className }: { images: GalleryImage[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {images.map((img, i) => (
        <Reveal key={img.src} delay={(i % 2) * 80} className={img.layout === "board" ? "sm:col-span-2" : ""}>
          <a href={img.src} target="_blank" rel="noreferrer" className={cn("group grid place-items-center overflow-hidden rounded-2xl bg-muted shadow-soft ring-1 ring-foreground/5", img.layout !== "board" && "aspect-[4/3]")}>
            <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
          </a>
          <p className="mt-2 text-sm text-muted-foreground">{img.alt}</p>
        </Reveal>
      ))}
    </div>
  );
}

/** Instagram Reel embed that loads only after a click. */
export function InstagramReelEmbed({ reel }: { reel: InstagramReel }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink shadow-soft ring-1 ring-foreground/5">
        {playing ? (
          <iframe src={`https://www.instagram.com/reel/${reel.id}/embed/`} title={reel.title} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen className="absolute inset-0 h-full w-full bg-background" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${reel.title}`} className="group absolute inset-0 grid h-full w-full place-items-center p-8">
            <img src={reel.poster} alt="" loading="lazy" width={800} height={800} className="w-full object-contain opacity-80 transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute grid h-14 w-14 place-items-center rounded-full bg-lime text-ink shadow-lime transition-transform duration-300 group-hover:scale-110"><Play className="ml-1 h-6 w-6 fill-current" /></span>
          </button>
        )}
      </div>
      <figcaption className="mt-3"><p className="font-display text-base font-semibold leading-snug tracking-tight">{reel.title}</p><p className="mt-0.5 text-sm text-muted-foreground">{reel.client} · Instagram</p></figcaption>
    </figure>
  );
}

export function InstagramReelsGrid({ reels, className }: { reels: InstagramReel[]; className?: string }) {
  return <div className={cn("grid grid-cols-2 gap-5 md:grid-cols-3", className)}>{reels.map((r, i) => <Reveal key={r.id} delay={(i % 3) * 80}><InstagramReelEmbed reel={r} /></Reveal>)}</div>;
}
