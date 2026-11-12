import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { pillButton } from "@/components/site/buttons";
import { Magnetic } from "@/components/site/Magnetic";
import { Reveal } from "@/components/site/Reveal";
import { CONTACT, SERVICES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// EmailJS public credentials (publishable, safe in browser code)
const EMAILJS = {
  serviceId: "service_wshamz5",
  templateId: "template_kuoc8br",
  publicKey: "NW8NcPGG-szgUfnQb",
};

const TITLE = "Contact Yahya Qureshi | Start a Creative Project";
const DESC =
  "Get in touch with Yahya Qureshi in Islamabad, Pakistan for design, video editing, AI creatives, web development and branding projects worldwide.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const inputCls =
  "w-full rounded-2xl border border-ink-border bg-transparent px-5 py-4 text-ink-foreground placeholder:text-ink-muted/70 transition focus:border-lime focus:outline-none";

function ContactPage() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const services = picked.join(", ") || "Not specified";
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: {
            name, from_name: name, email, from_email: email, reply_to: email,
            services, title: `New project enquiry from ${name}`,
            message: `${message}\n\nInterested in: ${services}`,
            time: new Date().toLocaleString(),
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      setPicked([]);
      form.reset();
      toast.success("Message sent! I'll get back to you soon.");
    } catch {
      setStatus("error");
      toast.error("Couldn't send your message. Please try again or email me directly.");
    }
  };

  const details = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: "Phone / WhatsApp", value: CONTACT.phoneDisplay, href: CONTACT.whatsapp, external: true },
    { icon: MapPin, label: "Based in", value: CONTACT.location },
  ];

  const links = [
    { icon: Linkedin, label: "LinkedIn", href: CONTACT.linkedin },
    { icon: Github, label: "GitHub", href: CONTACT.github },
    { icon: ArrowUpRight, label: "CREVANT Portfolio", href: CONTACT.crevant },
  ];

  return (
    <section className="grain relative overflow-hidden bg-ink pb-24 pt-36 text-ink-foreground md:pt-44">
      <div className="pointer-events-none absolute -left-40 top-20 h-[34rem] w-[50rem] bg-glow opacity-25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow animate-word-in text-ink-muted">/ Contact</p>
        <h1 className="text-mega mt-4 animate-word-in text-5xl [animation-delay:100ms] sm:text-7xl md:text-8xl lg:text-[8.5rem]">
          Have an idea?
          <br />
          <span className="serif-accent font-normal text-lime">Let's build</span> something unforgettable.
        </h1>

        <div className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <a href="#start" className={pillButton({ variant: "lime", size: "lg" })}>
              Start a Project
            </a>
          </Magnetic>
          <Magnetic>
            <a href={`mailto:${CONTACT.email}`} className={pillButton({ variant: "onInk", size: "lg" })}>
              <Mail className="h-5 w-5" /> Send an Email
            </a>
          </Magnetic>
          <Magnetic>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={pillButton({ variant: "onInk", size: "lg" })}>
              <Linkedin className="h-5 w-5" /> Connect on LinkedIn
            </a>
          </Magnetic>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            {details.map((d) => {
              const content = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-ink">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.18em] text-ink-muted">{d.label}</span>
                    <span className="block truncate text-lg font-medium">{d.value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-3xl border border-ink-border p-5 transition-colors hover:border-lime";
              return (
                <Reveal key={d.label}>
                  {d.href ? (
                    <a href={d.href} target={d.external ? "_blank" : undefined} rel={d.external ? "noreferrer" : undefined} className={cls}>
                      {content}
                    </a>
                  ) : (
                    <div className={cls}>{content}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal>
              <div className="flex flex-wrap gap-2 pt-2">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-lime hover:text-ink"
                  >
                    <l.icon className="h-4 w-4" /> {l.label}
                  </a>
                ))}
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-lime hover:text-ink"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <form id="start" onSubmit={onSubmit} className="scroll-mt-28 space-y-5 rounded-[2rem] border border-ink-border bg-ink-foreground/[0.03] p-6 md:p-10">
              <h2 className="text-3xl font-semibold">Start a project</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required maxLength={100} placeholder="Your name" className={inputCls} aria-label="Your name" />
                <input name="email" type="email" required maxLength={200} placeholder="Your email" className={inputCls} aria-label="Your email" />
              </div>
              <div>
                <p className="mb-3 text-sm text-ink-muted">What do you need?</p>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => toggle(s.title)}
                      aria-pressed={picked.includes(s.title)}
                      className={cn(
                        "rounded-full border px-3.5 py-2 text-sm transition-colors",
                        picked.includes(s.title) ? "border-lime bg-lime text-ink" : "border-ink-border hover:border-ink-foreground",
                      )}
                    >
                      {s.title}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                name="message"
                required
                maxLength={2000}
                rows={5}
                placeholder="Tell me about your idea, timeline and goals…"
                className={cn(inputCls, "resize-none")}
                aria-label="Project details"
              />
              <button type="submit" disabled={status === "sending"} className={pillButton({ variant: "lime", size: "lg", className: "w-full sm:w-auto" })}>
                {status === "sending" ? "Sending…" : "Send project brief"} <ArrowUpRight className="h-5 w-5" />
              </button>
              <p className="text-xs text-ink-muted" aria-live="polite">
                {status === "sent"
                  ? "Thanks! Your brief has been sent — I'll reply by email soon."
                  : status === "error"
                    ? `Something went wrong. You can also email me at ${CONTACT.email}.`
                    : "Your brief goes straight to my inbox."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
