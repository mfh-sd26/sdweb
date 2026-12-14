export const categories = ["Branding", "Graphic Design", "Digital", "Packaging", "Campaigns"] as const;
export type Category = (typeof categories)[number];

export type Img = { src: string; width: number; height: number; alt: string };

export type GalleryItem = Img & {
  caption?: string;
  /** full = edge-to-edge, half = one of two columns, wide = offset 2/3 column */
  layout: "full" | "half" | "wide";
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: Category;
  year: number;
  /** true = placeholder, labelled in the UI. All current projects are real posts from the studio's Instagram. */
  sample: boolean;
  featured: boolean;
  thumbnail: Img;
  hero: Img;
  summary: string;
  overview: string;
  /** Leave "" to hide the section on the case-study page. */
  challenge: string;
  direction: string;
  solution: string;
  deliverables: string[];
  gallery: GalleryItem[];
};

const P = { w: 512, h: 640 }; // portrait 4:5 (Instagram 640px export)
const S = { w: 640, h: 640 };

/**
 * Work imported from https://www.instagram.com/simpledesign22g/ (640px post images).
 * Titles are the brand names shown in each post. Case-study text (challenge /
 * direction / solution) is intentionally empty until the studio writes it.
 * Replace images in /public/images/work with full-resolution originals.
 */
const work = (
  n: string, slug: string, title: string, category: Category, year: number, featured: boolean,
  deliverables: string[], alt: string, size = P,
): Project => {
  const image = { src: `/images/work/ig-${n}.jpg`, width: size.w, height: size.h, alt };
  return {
    slug, title, client: "Brand shown in post", category, year, sample: false, featured,
    thumbnail: image, hero: image,
    summary: `${category} work for ${title}.`,
    overview: `${title} - ${category.toLowerCase()} work by SimpleDesign, originally shared on the studio's Instagram in ${year}. A full case study with the story behind the project is coming soon.`,
    challenge: "", direction: "", solution: "",
    deliverables, gallery: [],
  };
};

export const projects: Project[] = [
  work("01", "tranzent", "Tranzent", "Branding", 2026, true, ["Logomark", "Wordmark"], "Tranzent logo: compass-star mark above a white wordmark on black"),
  work("03", "finvault", "FinVault", "Branding", 2026, true, ["Logo & app icon", "Brand applications"], "FinVault yellow brand system: logo, app icon, smartwatch, tote bag and phone mockups"),
  work("07", "modis-fashion-academy", "Modis Fashion Academy", "Branding", 2025, true, ["Logo", "Serif wordmark lockup"], "Modis Fashion Academy white logo on a black background with flowing curves"),
  work("10", "formade", "Formade", "Digital", 2025, true, ["Wordmark", "Website concept"], "Formade website mockup with a bold wordmark and architecture photography"),
  work("04", "uncle-dough", "Uncle Dough", "Branding", 2025, true, ["Logo lockups", "Brand visual"], "Uncle Dough script logo over chocolate-covered croissants"),
  work("02", "cookies-on-repeat", "Cookies on Repeat", "Campaigns", 2026, true, ["Social media design", "Typography"], "Social media post: stacked cookies with script type and sticker labels"),
  work("08", "aspect-studio", "Aspect Studio", "Graphic Design", 2025, false, ["Identity", "Layout"], "Aspect studio poster with a bold wordmark over a photography studio"),
  work("05", "phoenix-mark", "Phoenix Mark", "Branding", 2025, false, ["Logo mark"], "Red flame phoenix logo mark on light grey"),
  work("06", "triceratops-mark", "Triceratops Mark", "Branding", 2025, false, ["Logo mark"], "Black geometric triceratops logo mark on light grey", S),
  work("09", "still", "Still", "Graphic Design", 2025, false, ["Wordmark", "Type exploration"], "Blurred, grainy 'still' wordmark on grey"),
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const adjacentProjects = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
};
