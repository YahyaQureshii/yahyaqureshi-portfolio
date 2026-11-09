import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { CONTACT, NAV_LINKS } from "@/lib/site-data";
import { pillButton } from "./buttons";
import { Magnetic } from "./Magnetic";
import { Marquee } from "./Marquee";

export function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-ink-foreground">
      {showCta ? (
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 md:pt-32">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 bg-glow opacity-25 blur-3xl" />
          <p className="eyebrow relative text-ink-muted">/ Let's talk</p>
          <h2 className="relative mt-4 text-5xl font-semibold leading-[0.92] sm:text-6xl md:text-8xl">
            Have an idea?
            <br />
            <span className="serif-accent text-lime">Let's build</span> something unforgettable.
          </h2>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <Magnetic>
              <Link to="/contact" className={pillButton({ variant: "lime", size: "lg" })}>
                Start a Project <ArrowUpRight className="h-5 w-5 transition-transform group-hover/btn:rotate-45" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${CONTACT.email}`} className={pillButton({ variant: "onInk", size: "lg" })}>
                Send an Email
              </a>
            </Magnetic>
          </div>
        </div>
      ) : null}

      <Marquee
        className="border-y border-ink-border py-5"
        items={["Yahya Qureshi", "Creative Technologist", "Founder of CREVANT", "Islamabad → Worldwide"]}
        itemClassName="font-display text-3xl font-bold tracking-tight md:text-5xl"
        separator={<span className="mx-6 inline-block h-3 w-3 rounded-full bg-lime md:mx-10" />}
        duration={40}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold">
            YQ <span className="text-ink-muted">/</span> <span className="serif-accent font-normal">CREVANT</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            Building bold digital experiences through design, video, AI, technology, and creative strategy.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink-muted">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="hover:text-lime">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.github} target="_blank" rel="noreferrer" className="hover:text-lime">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.crevant} target="_blank" rel="noreferrer" className="hover:text-lime">
                CREVANT Portfolio ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="hover:text-lime">
                WhatsApp · {CONTACT.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-ink-border px-5 py-6 text-xs text-ink-muted sm:px-8">
        <p>© {new Date().getFullYear()} Yahya Qureshi. All rights reserved.</p>
        <p>{CONTACT.location} · Available for Global Projects</p>
      </div>
    </footer>
  );
}
