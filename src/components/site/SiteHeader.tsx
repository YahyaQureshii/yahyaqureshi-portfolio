import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT, NAV_LINKS } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { pillButton } from "./buttons";
import { Magnetic } from "./Magnetic";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Pages with a dark top section need light header text until the bar gets its paper backdrop.
  const onDark = !scrolled && (pathname === "/contact" || pathname === "/crevant");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full px-3 py-2 transition-all duration-500 sm:pl-6 lg:grid-cols-[auto_1fr_auto]",
            scrolled ? "bg-background/80 shadow-soft ring-1 ring-foreground/5 backdrop-blur-xl" : "bg-transparent",
            onDark && "text-ink-foreground",
          )}
        >
          <Link to="/" className="flex min-w-0 items-baseline gap-2 font-display text-lg font-bold tracking-tight">
            <span>YQ</span>
            <span className="text-muted-foreground">/</span>
            <span className="truncate serif-accent text-xl font-normal">CREVANT</span>
          </Link>

          <nav className="hidden items-center justify-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-colors",
                  onDark
                    ? "text-ink-muted hover:text-ink-foreground data-[status=active]:bg-lime data-[status=active]:text-ink"
                    : "text-muted-foreground hover:text-foreground data-[status=active]:bg-foreground data-[status=active]:text-background",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-flex">
              <Link to="/contact" className={pillButton({ variant: onDark ? "lime" : "ink", size: "sm" })}>
                Let's Work Together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:rotate-45" />
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border backdrop-blur transition lg:hidden",
                onDark ? "border-ink-border bg-ink-foreground/10" : "border-foreground/15 bg-card/70 hover:bg-foreground hover:text-background",
              )}
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-ink text-ink-foreground transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] lg:hidden",
          open ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0)]",
        )}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <span className="font-display text-lg font-bold">
            YQ <span className="text-ink-muted">/</span> <span className="serif-accent font-normal">CREVANT</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full bg-lime text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className={cn(
                "font-display text-5xl font-bold tracking-tight transition-all duration-500 data-[status=active]:text-lime sm:text-6xl",
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 px-6 pb-8 text-sm text-ink-muted">
          <a href={`mailto:${CONTACT.email}`} className="block hover:text-lime">
            {CONTACT.email}
          </a>
          <p>{CONTACT.location} · Available for Global Projects</p>
        </div>
      </div>
    </>
  );
}
