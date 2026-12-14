import type { Category } from "./projects";

export type Service = {
  slug: string;
  title: string;
  /** Set false to remove a service from the whole site until it is confirmed. */
  enabled: boolean;
  description: string;
  overview: string;
  deliverables: string[];
  /** Portfolio categories used to surface related projects. */
  relatedCategories: Category[];
  image: { src: string; width: number; height: number; alt: string };
};

const art = (file: string, alt: string, w = 512, h = 640) => ({ src: `/images/work/${file}.jpg`, width: w, height: h, alt });

/**
 * PROPOSED service list. The brief lists these as potential services -
 * confirm with the studio and flip `enabled` to false for anything it does not offer.
 */
export const services: Service[] = [
  { slug: "brand-identity", title: "Brand Identity", enabled: true, description: "Identities that make a business recognisable and consistent.", overview: "From positioning and naming direction to visual language and guidelines, we build identity systems that hold together across every touchpoint.", deliverables: ["Brand strategy workshop", "Logo & visual identity", "Colour and typography", "Brand guidelines"], relatedCategories: ["Branding"], image: art("ig-01","Tranzent logo") },
  { slug: "logo-design", title: "Logo Design", enabled: true, description: "Distinctive marks, drawn with precision.", overview: "Simple, memorable marks designed to work at every size, in every context - from favicon to signage.", deliverables: ["Primary logo", "Secondary marks", "Usage variations", "Master files"], relatedCategories: ["Branding", "Graphic Design"], image: art("ig-05","Phoenix logo mark") },
  { slug: "graphic-design", title: "Graphic Design", enabled: true, description: "Print and digital communication with a clear point of view.", overview: "Posters, editorial, collateral and presentations - layouts built on strong typography and clear hierarchy.", deliverables: ["Print collateral", "Editorial layouts", "Presentations", "Posters"], relatedCategories: ["Graphic Design"], image: art("ig-08","Aspect Studio poster") },
  { slug: "website-design", title: "Website Design", enabled: true, description: "Considered websites that look sharp and convert.", overview: "Art-directed, responsive websites designed around your content and the actions you want visitors to take.", deliverables: ["Sitemap & wireframes", "Responsive design", "Design system", "Developer handover"], relatedCategories: ["Digital"], image: art("ig-10","Formade website mockup") },
  { slug: "ui-ux-design", title: "UI/UX Design", enabled: true, description: "Interfaces that are clear, usable and quietly beautiful.", overview: "Research-informed product design: flows, interfaces and components that make complex things feel simple.", deliverables: ["User flows", "Interface design", "Prototypes", "Component library"], relatedCategories: ["Digital"], image: art("ig-03","FinVault app icon and mockups") },
  { slug: "packaging-design", title: "Packaging Design", enabled: true, description: "Packaging that earns attention on the shelf and at home.", overview: "Structure-aware packaging design, from concept through print-ready artwork.", deliverables: ["Packaging concept", "Dieline artwork", "Label systems", "Print-ready files"], relatedCategories: ["Packaging"], image: art("ig-04","Uncle Dough brand visual") },
  { slug: "social-media-design", title: "Social Media Design", enabled: true, description: "Social visuals that feel like one voice.", overview: "Templates and campaign assets that keep your feed consistent, recognisable and easy to maintain.", deliverables: ["Template systems", "Campaign assets", "Story & reel graphics", "Profile branding"], relatedCategories: ["Campaigns"], image: art("ig-02","Cookies on Repeat social post") },
  { slug: "art-direction", title: "Art Direction", enabled: true, description: "A single creative thread through everything you make.", overview: "Creative direction for campaigns, shoots and launches - so every output reinforces the same idea.", deliverables: ["Creative concept", "Moodboards", "Shoot direction", "Asset review"], relatedCategories: ["Campaigns", "Branding"], image: art("ig-07","Modis Fashion Academy logo") },
];

export const activeServices = () => services.filter((s) => s.enabled);

