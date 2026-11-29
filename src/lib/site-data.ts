import blcLogo from "@/assets/blc/logo.webp.asset.json";
import blcThumb01 from "@/assets/blc/thumb-01-norm-aganorsa.webp.asset.json";
import blcThumb02 from "@/assets/blc/thumb-02-norm-king.webp.asset.json";
import blcThumb03 from "@/assets/blc/thumb-03.webp.asset.json";
import blcThumb04 from "@/assets/blc/thumb-04.webp.asset.json";
import blcThumb05 from "@/assets/blc/thumb-05.webp.asset.json";
import blcBrand01 from "@/assets/blc/brand-icon-humidor-band.webp.asset.json";
import blcBrand02 from "@/assets/blc/brand-palette-moodboard-signage.webp.asset.json";
import blcBrand03 from "@/assets/blc/brand-podcast-bg-wide.webp.asset.json";
import blcBrand04 from "@/assets/blc/brand-podcast-bg-wide-vertical.webp.asset.json";
import louisvilleLogo from "@/assets/louisville-podcast-logo.webp.asset.json";
import lpsThumb01 from "@/assets/thumbnails/01-nichole-podcast-ep1.webp.asset.json";
import lpsThumb02 from "@/assets/thumbnails/02-610-ep6.webp.asset.json";
import lpsThumb03 from "@/assets/thumbnails/03-thad-jay-avigdor.webp.asset.json";
import lpsThumb04 from "@/assets/thumbnails/04-cam-thad-ep3.webp.asset.json";
import lpsThumb05 from "@/assets/thumbnails/05-caleb-davis-ep1-part2.webp.asset.json";
import lpsThumb06 from "@/assets/thumbnails/06-blake-noe-ep2.webp.asset.json";
import lpsThumb07 from "@/assets/thumbnails/07-daniel-cobble-ep20.webp.asset.json";
import lpsThumb08 from "@/assets/thumbnails/08-daniel-cobble-ep21.webp.asset.json";
import lpsThumb09 from "@/assets/thumbnails/09-dream-keys.webp.asset.json";
import lpsThumb10 from "@/assets/thumbnails/10-funding-father-ep12.webp.asset.json";
import lpsThumb11 from "@/assets/thumbnails/11-margie-odm-ep2.webp.asset.json";
import lpsThumb12 from "@/assets/thumbnails/12-claudia-ep36.webp.asset.json";
import lpsThumb13 from "@/assets/thumbnails/13-claudia-ep37.webp.asset.json";
import lpsThumb14 from "@/assets/thumbnails/14-live-healthy-ep31.webp.asset.json";
import lpsThumb15 from "@/assets/thumbnails/15-caleb-davis-part2-aug28.webp.asset.json";
import vcCover from "@/assets/vision-core/cover.webp.asset.json";
import vcBrandIdentity from "@/assets/vision-core/brand-identity.webp.asset.json";
import vcComparison01 from "@/assets/vision-core/comparison-01.webp.asset.json";
import vcComparison02 from "@/assets/vision-core/comparison-02.webp.asset.json";
import vcComparison03 from "@/assets/vision-core/comparison-03.webp.asset.json";
import vcComparison04 from "@/assets/vision-core/comparison-04.webp.asset.json";
import vcComparison05 from "@/assets/vision-core/comparison-05.webp.asset.json";
import vcComparison06 from "@/assets/vision-core/comparison-06.webp.asset.json";
import vcVertical01 from "@/assets/vision-core/vertical-01.webp.asset.json";
import vcVertical02 from "@/assets/vision-core/vertical-02.webp.asset.json";
import vcVertical03 from "@/assets/vision-core/vertical-03.webp.asset.json";
import vcSocialProfile from "@/assets/vision-core/social-profile.webp.asset.json";
import vcSocialReels from "@/assets/vision-core/social-reels.webp.asset.json";
import vcSocialPosts from "@/assets/vision-core/social-posts.webp.asset.json";
import rollzo from "@/assets/work-rollzo.jpg";
import oravision from "@/assets/work-oravision.jpg";
import scentInCity from "@/assets/work-scent-in-city.jpg";
import farmerOwnShop from "@/assets/work-farmer-own-shop.jpg";
import ghauri from "@/assets/work-ghauri.jpg";
import buzzfit from "@/assets/work-buzzfit.jpg";
import grappleGears from "@/assets/work-grapple-gears.jpg";
import taxFeeder from "@/assets/work-tax-feeder.jpg";
import saaire from "@/assets/work-saaire.jpg";

export const CONTACT = {
  name: "Yahya Qureshi",
  location: "Islamabad, Pakistan",
  phoneDisplay: "+92 305 3942576",
  phoneHref: "tel:+923053942576",
  whatsapp: "https://wa.me/923053942576",
  email: "yahya.qureshi004@gmail.com",
  linkedin: "https://www.linkedin.com/in/yahyaqureshi004/",
  github: "https://github.com/YahyaQureshii",
  crevant: "https://crevant-ecosystemportfolio.my.canva.site",
};

export const SPECIALTIES = [
  "Graphic Design",
  "Video Editing",
  "AI Creatives",
  "Web Development",
  "Motion Graphics",
  "AI Automation",
  "Thumbnail Design",
  "Social Media",
];

export const DISCIPLINES = ["Design", "Video", "AI", "Branding", "Web", "Motion", "Social", "Automation"];

export type Service = { title: string; blurb: string; items: string[] };

export const SERVICES: Service[] = [
  {
    title: "Graphic Design",
    blurb: "Visuals that stop the scroll and sell the idea.",
    items: ["Social media creatives", "Branding", "Advertising graphics", "Print assets", "Packaging", "Campaign visuals", "Website graphics"],
  },
  {
    title: "Video Editing",
    blurb: "Short-form and long-form edits with rhythm and story.",
    items: ["Reels & TikToks", "YouTube Shorts", "Podcast clips", "Long-form YouTube", "Branded content", "Advertisements"],
  },
  {
    title: "AI Creative Production",
    blurb: "AI-powered campaigns, visuals and storytelling.",
    items: ["AI advertising creatives", "AI videos", "Branded visual concepts", "Product advertising", "AI storytelling", "Experimental production"],
  },
  {
    title: "AI Automation",
    blurb: "Smart workflows that remove the repetitive work.",
    items: ["Creative workflow automation", "Business automation", "Content systems", "AI-based processes", "Smart digital workflows"],
  },
  {
    title: "Web Development",
    blurb: "Creative websites that feel as good as they look.",
    items: ["Creative websites", "Portfolios", "Business websites", "Landing pages", "Brand websites", "Digital experiences"],
  },
  {
    title: "Motion Graphics",
    blurb: "Movement that gives brands a pulse.",
    items: ["Animated graphics", "Typography animation", "Social motion content", "Brand animation", "Transitions", "Visual effects"],
  },
  {
    title: "Thumbnail Design",
    blurb: "High-CTR concepts built to earn the click.",
    items: ["YouTube thumbnails", "Podcast thumbnails", "Reel covers", "High-CTR concepts", "Branded thumbnail systems"],
  },
  {
    title: "Social Media Management",
    blurb: "Strategy, content and execution, end to end.",
    items: ["Content strategy", "Social graphics", "Short-form production", "Visual consistency", "Campaign creatives", "Content planning"],
  },
  {
    title: "Branding & Creative Direction",
    blurb: "Identities with a point of view.",
    items: ["Logo design", "Visual identity", "Brand systems", "Packaging", "Brand campaigns", "Creative direction"],
  },
];

export type GalleryImage = { src: string; alt: string; layout?: "board" };
export type InstagramReel = { id: string; title: string; client: string; poster: string };
export type ShortVideo = { id: string; title: string; client: string };
export type LongformVideo = { id: string; title: string; client: string };

const LPS_THUMBNAILS: GalleryImage[] = [
  { src: lpsThumb01.url, alt: "Louisville Podcast Studio thumbnail — Nichole podcast episode 1" },
  { src: lpsThumb02.url, alt: "Louisville Podcast Studio thumbnail — 610 episode 6" },
  { src: lpsThumb03.url, alt: "Louisville Podcast Studio thumbnail — Thad × Jay Avigdor" },
  { src: lpsThumb04.url, alt: "Louisville Podcast Studio thumbnail — Cam × Thad episode 3" },
  { src: lpsThumb05.url, alt: "Louisville Podcast Studio thumbnail — Caleb Davis episode 1, part 2" },
  { src: lpsThumb06.url, alt: "Louisville Podcast Studio thumbnail — Blake Noe episode 2" },
  { src: lpsThumb07.url, alt: "Louisville Podcast Studio thumbnail — Daniel Cobble episode 20" },
  { src: lpsThumb08.url, alt: "Louisville Podcast Studio thumbnail — Daniel Cobble episode 21" },
  { src: lpsThumb09.url, alt: "Louisville Podcast Studio thumbnail — Dream Keys" },
  { src: lpsThumb10.url, alt: "Louisville Podcast Studio thumbnail — Funding Father episode 12" },
  { src: lpsThumb11.url, alt: "Louisville Podcast Studio thumbnail — Margie ODM episode 2" },
  { src: lpsThumb12.url, alt: "Louisville Podcast Studio thumbnail — Claudia episode 36" },
  { src: lpsThumb13.url, alt: "Louisville Podcast Studio thumbnail — Claudia episode 37" },
  { src: lpsThumb14.url, alt: "Louisville Podcast Studio thumbnail — Live Healthy episode 31" },
  { src: lpsThumb15.url, alt: "Louisville Podcast Studio thumbnail — Caleb Davis part 2" },
];

const LPS_VIDEOS: LongformVideo[] = [
  { id: "qJlBkHTQo0k", title: "FedEx Is Getting Into Business Lending (No Broker Needed)", client: "Louisville Podcast Studio" },
  { id: "Nej4kgg3WAY", title: "Riley Engelberg: How Faith Changed Her Life and Lacrosse Journey", client: "Louisville Podcast Studio" },
  { id: "A2ilae_DmvU", title: "Kyle Hume: How I Went Viral, Turned Down Labels, and Bet on Myself", client: "Louisville Podcast Studio" },
];

const BLC = "Blind Label Cigar";
const BLC_THUMBNAILS: GalleryImage[] = [
  { src: blcThumb01.url, alt: "Blind Label Cigar thumbnail — Norm × Aganorsa episode 3" },
  { src: blcThumb02.url, alt: "Blind Label Cigar thumbnail — Norm × King episode 1, part 2" },
  { src: blcThumb03.url, alt: "Blind Label Cigar thumbnail 3" },
  { src: blcThumb04.url, alt: "Blind Label Cigar thumbnail 4" },
  { src: blcThumb05.url, alt: "Blind Label Cigar thumbnail 5" },
];
const BLC_VIDEOS: LongformVideo[] = [
  { id: "06gI1Php3Uo", title: "The TRUTH the Cigar Industry Won't Tell You", client: BLC },
  { id: "LLRgdYhB9Pc", title: "Are Cigars about to Get MORE Expensive?!", client: BLC },
  { id: "cM5amqRKkPo", title: "The Psychology of Cigar Smokers", client: BLC },
];
const BLC_SHORTS: ShortVideo[] = [
  { id: "vAFsFsl8A6M", title: "Schöelen Cigar's Success Story", client: BLC },
  { id: "sYVUHhUWcSs", title: "The first lesson I learned about cigars...", client: BLC },
  { id: "5yXaktLwfHU", title: "How big is the cigar community?", client: BLC },
];
const BLC_BRANDING: GalleryImage[] = [
  { src: blcBrand01.url, alt: "Blind Label Cigar — icon breakdown, humidor and cigar band mockups" },
  { src: blcBrand02.url, alt: "Blind Label Cigar — colour palette, mood board and storefront signage" },
  { src: blcBrand03.url, alt: "Blind Label Cigar — 16:9 podcast background graphic" },
  { src: blcBrand04.url, alt: "Blind Label Cigar — 16:9 and 9:16 podcast background graphic" },
];

const VC = "Vision Core Studio";
const VC_THUMBNAILS: GalleryImage[] = [
  { src: vcComparison01.url, alt: "Vision Core Studio — Not My Order, before and after", layout: "board" },
  { src: vcComparison02.url, alt: "Vision Core Studio — IV Therapy, before and after", layout: "board" },
  { src: vcComparison03.url, alt: "Vision Core Studio — The Secret to Consistent Leads, before and after", layout: "board" },
  { src: vcComparison04.url, alt: "Vision Core Studio — AE Pro Reel Hacks, before and after", layout: "board" },
  { src: vcComparison05.url, alt: "Vision Core Studio — Minecraft — New Worlds, before and after", layout: "board" },
  { src: vcComparison06.url, alt: "Vision Core Studio — The AI Revolution, before and after", layout: "board" },
  { src: vcVertical01.url, alt: "Vision Core Studio — 3 Golden Rules, vertical before and after", layout: "board" },
  { src: vcVertical02.url, alt: "Vision Core Studio — Dominate Your Industry, vertical before and after", layout: "board" },
  { src: vcVertical03.url, alt: "Vision Core Studio — Wealth Is Achievable, vertical before and after", layout: "board" },
 ];
const VC_BRANDING: GalleryImage[] = [
  { src: vcBrandIdentity.url, alt: "Vision Core Studio — complete brand identity and logo creation process", layout: "board" },
];
const VC_SOCIAL: GalleryImage[] = [
  { src: vcSocialProfile.url, alt: "Vision Core Studio — Instagram profile and overall grid", layout: "board" },
  { src: vcSocialReels.url, alt: "Vision Core Studio — Instagram reels grid", layout: "board" },
  { src: vcSocialPosts.url, alt: "Vision Core Studio — Instagram posts grid", layout: "board" },
];
const VC_REELS: InstagramReel[] = [
  { id: "DfiyTn0B4me", title: "Vision Core Studio — reel 01", client: VC, poster: vcCover.url },
  { id: "Da-gGs4Mw8g", title: "Vision Core Studio — reel 02", client: VC, poster: vcCover.url },
  { id: "DbboNQ8ByYP", title: "Vision Core Studio — reel 03", client: VC, poster: vcCover.url },
  { id: "DbbYklTp5bN", title: "Vision Core Studio — reel 04", client: VC, poster: vcCover.url },
  { id: "Da5auMdOHd7", title: "Vision Core Studio — reel 05", client: VC, poster: vcCover.url },
  { id: "Da5WzglB-9e", title: "Vision Core Studio — reel 06", client: VC, poster: vcCover.url },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  region: "International" | "Local";
  /** "contain" shows the whole cover (e.g. a logo) on a dark backdrop instead of cropping it. */
  imageFit?: "cover" | "contain";
  /** Real work samples shown under "Final Visuals" on the case study page. */
  gallery?: GalleryImage[];
  /** Long-form YouTube edits embedded on the case study page. */
  videos?: LongformVideo[];
  /** YouTube Shorts embedded on the case study page. */
  shorts?: ShortVideo[];
  /** Branding boards and graphics shown on the case study page. */
  branding?: GalleryImage[];
  social?: GalleryImage[];
  instagramReels?: InstagramReel[];
  featured?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  execution: string;
  deliverables: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "louisville-podcast-studio",
    name: "Louisville Podcast Studio",
    category: "Video Editing + Thumbnail Design",
    description: "Podcast production across long-form episodes, short-form clips, social content and thumbnails for an international studio.",
    tags: ["Video", "Podcast", "Thumbnails"],
    image: louisvilleLogo.url,
    imageFit: "contain",
    gallery: LPS_THUMBNAILS,
    videos: LPS_VIDEOS,
    region: "International",
    featured: true,
    overview: "Ongoing podcast video production for Louisville Podcast Studio, covering full episodes, short-form clips and the thumbnails that package them.",
    challenge: "Turn hours of multi-camera conversation into polished episodes and a steady stream of clips that hold attention on every platform.",
    approach: "Build a repeatable edit structure for long-form episodes, then pull the strongest moments into vertical clips with captions, pacing and hooks designed for short-form feeds.",
    execution: "Multi-cam syncing, cutting, audio clean-up, colour, captions and motion accents, paired with a consistent thumbnail style for each release.",
    deliverables: ["Long-form podcast edits", "Short-form clips", "Social content", "Thumbnail design"],
  },
  {
    slug: "blind-label-cigar",
    name: "Blind Label Cigar",
    category: "Podcast Video Editor + Short-Form Editor + Thumbnail Designer",
    description: "Long-form podcast editing, short-form repurposing and thumbnail design for a premium cigar brand.",
    tags: ["Video", "Podcast", "Thumbnails", "Branding"],
    image: blcLogo.url,
    imageFit: "contain",
    gallery: BLC_THUMBNAILS,
    videos: BLC_VIDEOS,
    shorts: BLC_SHORTS,
    branding: BLC_BRANDING,
    region: "International",
    featured: true,
    overview: "Podcast and short-form editing for Blind Label Cigar, matching the brand's premium, relaxed lounge atmosphere.",
    challenge: "Keep a laid-back conversational show engaging while repurposing it into punchy content for social.",
    approach: "A warm, cinematic edit style for long-form, with short-form cuts built around the most quotable moments.",
    execution: "Episode editing, clip selection, vertical reframing, captions and a thumbnail system aligned with the brand's look.",
    deliverables: ["Podcast episode edits", "Short-form clips", "Thumbnail design"],
  },
  {
    slug: "vision-core-studio",
    name: "Vision Core Studio",
    category: "Video Editing + Graphic Design + Social Media Management",
    description: "A broad creative role spanning short-form and long-form edits, graphics, thumbnails and social media.",
    tags: ["Video", "Social", "Design", "Branding", "Thumbnails"],
    image: vcCover.url,
    imageFit: "contain",
    gallery: VC_THUMBNAILS,
    branding: VC_BRANDING,
    social: VC_SOCIAL,
    instagramReels: VC_REELS,
    region: "International",
    featured: true,
    overview: "A multi-disciplinary role for Vision Core Studio covering video, design and social media execution.",
    challenge: "Deliver a consistent look across video, graphics and social channels with one creative partner.",
    approach: "Treat every output as part of one system: shared typography, colour and editing language across formats.",
    execution: "Short-form and long-form editing, thumbnails, social graphics and day-to-day social media management.",
    deliverables: ["Short-form videos", "Long-form edits", "Graphics & thumbnails", "Social media management"],
  },
  {
    slug: "rollzo-restaurant",
    name: "Rollzo Restaurant",
    category: "Brand Identity + Packaging + Graphic Design",
    description: "A full restaurant identity: logo, packaging, menus, colours and social media assets.",
    tags: ["Branding", "Packaging", "Social"],
    image: rollzo,
    region: "Local",
    featured: true,
    overview: "Brand identity case study for Rollzo Restaurant, from logo to the packaging customers take home.",
    challenge: "Create an identity that feels bold and memorable on a busy street, on a takeaway bag and on Instagram.",
    approach: "A simple, ownable mark and a confident colour palette that scale from stickers to signage.",
    execution: "Logo, colour system, packaging, menus and a library of social media templates.",
    deliverables: ["Logo design", "Brand colours", "Packaging", "Menus", "Social media design"],
  },
  {
    slug: "oravision-ai",
    name: "ORAVISION AI",
    category: "UI/UX App Design",
    description: "Interface design for an AI vision app, from user flows to polished mobile screens.",
    tags: ["UI/UX", "AI", "Product"],
    image: oravision,
    region: "International",
    featured: true,
    overview: "UI/UX design for ORAVISION AI, showing the product and technology side of the practice.",
    challenge: "Make an AI-powered product feel simple, trustworthy and quick to use.",
    approach: "Start from user flows, then design a dark, focused interface where the AI result is always the hero.",
    execution: "Wireframes, user flows, high-fidelity mobile screens and interface components.",
    deliverables: ["User flows", "Wireframes", "App UI design", "Interface mockups"],
  },
  {
    slug: "scent-in-city",
    name: "Scent In City",
    category: "AI Advertising + Social Media Design + Product Visuals + Packaging",
    description: "Commercial product creatives, AI ads, social graphics, website banners and packaging for a fragrance brand.",
    tags: ["AI", "Social", "Packaging"],
    image: scentInCity,
    region: "Local",
    featured: true,
    overview: "A commercial visual programme for Scent In City combining AI advertising with product and packaging design.",
    challenge: "Produce premium-looking product visuals and ads at the pace social media demands.",
    approach: "Blend AI-generated scenes with real product visuals to create a cinematic, luxurious campaign world.",
    execution: "AI ad creatives, social graphics, website banners, product visuals and packaging design.",
    deliverables: ["AI advertising", "Social media design", "Website banners", "Product visuals", "Packaging"],
  },
  {
    slug: "the-farmer-own-shop",
    name: "The Farmer Own Shop",
    category: "Website Development + Packaging + Social Media Management",
    description: "A complete brand ecosystem: website, packaging and social media for an organic food shop.",
    tags: ["Web", "Packaging", "Social"],
    image: farmerOwnShop,
    region: "Local",
    overview: "End-to-end brand ecosystem for The Farmer Own Shop.",
    challenge: "Bring an honest, farm-fresh brand online with one consistent voice.",
    approach: "One natural visual language shared by the website, the packaging and the social feed.",
    execution: "Website development, product packaging and ongoing social media management.",
    deliverables: ["Website development", "Packaging design", "Social media management"],
  },
  {
    slug: "ghauri-tikka-bbq",
    name: "Ghauri Tikka & BBQ",
    category: "Complete Brand Identity + Menu + Social Media Design",
    description: "Identity creation and restaurant marketing, from logo and menu to social media.",
    tags: ["Branding", "Menu", "Social"],
    image: ghauri,
    region: "Local",
    overview: "Complete brand identity and marketing design for Ghauri Tikka & BBQ.",
    challenge: "Capture the smoke, fire and flavour of a BBQ house in a recognisable brand.",
    approach: "A fiery, heritage-inspired identity with rich reds and charcoal tones.",
    execution: "Logo, menu design and a social media design system for promotions.",
    deliverables: ["Brand identity", "Menu design", "Social media design"],
  },
  {
    slug: "buzzfit-gym",
    name: "BUZZFIT Gym",
    category: "Social Media Management + Graphics + Short-Form Video",
    description: "Fitness marketing with short-form content, campaign graphics and consistent branding.",
    tags: ["Social", "Video", "Design"],
    image: buzzfit,
    region: "International",
    overview: "Social media, graphics and short-form video for BUZZFIT Gym.",
    challenge: "Keep a fitness brand's feed energetic, consistent and posting on schedule.",
    approach: "High-energy edits and bold campaign graphics under one visual system.",
    execution: "Social media management, campaign graphics and short-form video production.",
    deliverables: ["Social media management", "Campaign graphics", "Short-form video"],
  },
  {
    slug: "grapple-gears",
    name: "Grapple Gears",
    category: "AI Creative Specialist",
    description: "AI-generated commercial creatives and experimentation for a grappling gear brand.",
    tags: ["AI", "Advertising"],
    image: grappleGears,
    region: "International",
    overview: "AI creative production for Grapple Gears.",
    challenge: "Create striking product imagery without traditional photoshoots.",
    approach: "Use AI tools to stage the gear in dramatic, cinematic arenas.",
    execution: "AI-generated product creatives and ad concepts.",
    deliverables: ["AI commercial creatives", "Ad concepts"],
  },
  {
    slug: "tax-feeder-software",
    name: "Tax Feeder Software",
    category: "Branding + Graphic Design",
    description: "Branding and graphic design for a software and technology business.",
    tags: ["Branding", "Tech"],
    image: taxFeeder,
    region: "International",
    overview: "Branding and design for Tax Feeder Software.",
    challenge: "Make a finance software brand feel modern, clear and trustworthy.",
    approach: "A clean geometric identity and a calm, confident colour palette.",
    execution: "Brand identity and supporting graphic design.",
    deliverables: ["Branding", "Graphic design"],
  },
  {
    slug: "saaire",
    name: "SAAIRE.COM",
    category: "AI Creative Specialist",
    description: "Contemporary AI-driven advertising and visual experimentation for a fashion label.",
    tags: ["AI", "Fashion"],
    image: saaire,
    region: "International",
    overview: "AI creative direction for SAAIRE.COM.",
    challenge: "Give a fashion label a fresh, editorial campaign look on a lean budget.",
    approach: "Use AI to build surreal, dreamlike settings around the collection.",
    execution: "AI-driven ad visuals and experimental campaign imagery.",
    deliverables: ["AI advertising", "Campaign visuals"],
  },
];

export const INTERNATIONAL_CLIENTS = [
  "Blind Label Cigar",
  "CBC Agency",
  "Louisville Podcast Studio",
  "Vision Core Studio",
  "BUZZFIT Gym",
  "Centia Health Care",
  "Brixton Growth",
  "Channels Wala",
  "Flip Clip",
  "Plot Twist",
  "Grapple Gears",
  "ORAVISION AI",
  "Douglasdale Barbershop",
  "Caveman Barbershop",
  "Bizkia International",
  "Tax Feeder Software",
  "SAAIRE.COM",
  "JP Trade Contract Furniture",
];

export const LOCAL_CLIENTS = [
  "Pluto Agency",
  "Rollzo Restaurant",
  "Qalandar Damdama Rooftop Dining",
  "Pak Motors",
  "Tellpec",
  "Parbat Flour Mills",
  "Divine Bake Shop",
  "Divine Pizza Cafe",
  "Marketing Boosters",
  "Daha Group Real Estate",
  "Memona.pk",
  "Bahar e Aam",
  "The Farmer Own Shop",
  "Assaabiqoon Foundation",
  "Faisalabad Punjab Sweets & Bakers",
  "Meezban Restaurant",
  "Nature's Essence by Mishi",
  "The Pips Mafia",
  "Khushnood.pk",
  "Pixel Health Care",
  "Ghauri Tikka & BBQ",
  "Scent In City",
  "ACS Fertilizer",
  "NEXDEER",
];

export const SKILLS = [
  "Graphic Design",
  "Video Editing",
  "AI Creative Production",
  "AI Automation",
  "Web Development",
  "Motion Graphics",
  "Thumbnail Design",
  "Social Media Management",
  "Brand Identity",
  "UI/UX Design",
  "Creative Direction",
  "Content Production",
];

export const PROCESS = [
  { n: "01", title: "Discover", text: "Understand the brand, audience, objective, and creative challenge." },
  { n: "02", title: "Concept", text: "Develop visual directions, ideas, references, and creative strategies." },
  { n: "03", title: "Create", text: "Produce design, video, AI content, websites, animation, or brand assets." },
  { n: "04", title: "Refine & Deliver", text: "Polish the work, optimize for its platform, and deliver a production-ready final result." },
];

export const CREVANT_SERVICES = [
  "Graphic design",
  "Video editing",
  "AI creative services",
  "Web development",
  "Motion design",
  "Social media",
  "Branding",
  "Thumbnail design",
  "Automation",
];

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/experience", label: "Experience" },
  { to: "/crevant", label: "CREVANT" },
  { to: "/contact", label: "Contact" },
] as const;

export const SITE_TITLE = "Yahya Qureshi | Creative Technologist, Designer & AI Creative Specialist";
export const SITE_DESCRIPTION =
  "Portfolio of Yahya Qureshi, Creative Technologist and founder of CREVANT specializing in graphic design, video editing, AI creatives, web development, motion graphics, branding, thumbnails, and social media.";

/** Every thumbnail and long-form edit across projects, for the Work page showcases. */
export const ALL_THUMBNAILS: GalleryImage[] = PROJECTS.flatMap((p) => p.gallery ?? []);
export const ALL_LONGFORM: LongformVideo[] = PROJECTS.flatMap((p) => p.videos ?? []);
export const ALL_SHORTS: ShortVideo[] = PROJECTS.flatMap((p) => p.shorts ?? []);
export const ALL_BRANDING: (GalleryImage & { project: string; slug: string })[] = PROJECTS.flatMap((p) =>
  (p.branding ?? []).map((b) => ({ ...b, project: p.name, slug: p.slug })),
);

export const ALL_SOCIAL: GalleryImage[] = PROJECTS.flatMap((p) => p.social ?? []);
export const ALL_INSTAGRAM_REELS: InstagramReel[] = PROJECTS.flatMap((p) => p.instagramReels ?? []);
