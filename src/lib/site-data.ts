import data from "./projects.json";

/** All portfolio content comes from projects.json; this module only adds types. */
export type ViewType = "creative" | "software" | "tech" | "academic";
export type Service = { title: string; blurb: string; items: string[] };
export type GalleryImage = { src: string; alt: string; layout?: "board" };
export type InstagramReel = { id: string; title: string; client: string; poster: string };
export type ShortVideo = { id: string; title: string; client: string };
export type LongformVideo = { id: string; title: string; client: string };
export type Mp4Video = { src: string; title: string };
export type PdfLink = { href: string; title: string };
export type ClientLogo = { name: string; src: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  view_type: ViewType;
  image: string;
  region: "International" | "Local";
  imageFit?: "cover" | "contain";
  gallery?: GalleryImage[];
  videos?: LongformVideo[];
  shorts?: ShortVideo[];
  branding?: GalleryImage[];
  social?: GalleryImage[];
  instagramReels?: InstagramReel[];
  mp4s?: Mp4Video[];
  pdfs?: PdfLink[];
  featured?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  execution: string;
  deliverables: string[];
};

type PortfolioData = {
  contact: { name: string; location: string; phoneDisplay: string; phoneHref: string; whatsapp: string; email: string; linkedin: string; github: string; crevant: string };
  specialties: string[];
  disciplines: string[];
  services: Service[];
  projects: Project[];
  client_logos: ClientLogo[];
  international_clients: string[];
  local_clients: string[];
  skills: string[];
  process: { n: string; title: string; text: string }[];
  crevant_services: string[];
  nav_links: { to: "/" | "/about" | "/work" | "/services" | "/experience" | "/crevant" | "/contact"; label: string }[];
  site_title: string;
  site_description: string;
  views: Record<ViewType, { headline: string }>;
  mentorship: { title: string; points: string[] };
};

const DATA = data as unknown as PortfolioData;

export const CONTACT = DATA.contact;
export const SPECIALTIES = DATA.specialties;
export const DISCIPLINES = DATA.disciplines;
export const SERVICES = DATA.services;
export const PROJECTS = DATA.projects;
export const CLIENT_LOGOS = DATA.client_logos;
export const INTERNATIONAL_CLIENTS = DATA.international_clients;
export const LOCAL_CLIENTS = DATA.local_clients;
export const SKILLS = DATA.skills;
export const PROCESS = DATA.process;
export const CREVANT_SERVICES = DATA.crevant_services;
export const NAV_LINKS = DATA.nav_links;
export const SITE_TITLE = DATA.site_title;
export const SITE_DESCRIPTION = DATA.site_description;
export const VIEWS = DATA.views;
export const MENTORSHIP = DATA.mentorship;

export const projectsForView = (view: ViewType) => PROJECTS.filter((p) => p.view_type === view);
/** Filter tabs come from the tags actually used by the given projects. */
export const categoriesFor = (projects: Project[]) => ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

const creative = projectsForView("creative");
export const ALL_THUMBNAILS: GalleryImage[] = creative.flatMap((p) => p.gallery ?? []);
export const ALL_LONGFORM: LongformVideo[] = creative.flatMap((p) => p.videos ?? []);
export const ALL_SHORTS: ShortVideo[] = creative.flatMap((p) => p.shorts ?? []);
export const ALL_BRANDING: (GalleryImage & { project: string; slug: string })[] = creative.flatMap((p) =>
  (p.branding ?? []).map((b) => ({ ...b, project: p.name, slug: p.slug })),
);
export const ALL_SOCIAL: GalleryImage[] = creative.flatMap((p) => p.social ?? []);
export const ALL_INSTAGRAM_REELS: InstagramReel[] = creative.flatMap((p) => p.instagramReels ?? []);
