/**
 * Central brand + contact configuration.
 * Everything brand-specific lives here (and in styles/globals.css for colours/fonts)
 * so it can be swapped once the studio supplies its real assets.
 */
export const site = {
  name: "SimpleDesign",
  logoText: "SIMPLEDESIGN",
  logoMark: "®",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "SimpleDesign is an independent creative studio crafting identities, digital experiences and visual communication.",
  statement:
    "Independent creative studio crafting identities, digital experiences and visual communication.",
  instagram: "https://www.instagram.com/simpledesign22g/",
  instagramHandle: "@simpledesign22g",
  /** Leave env vars empty to hide email / WhatsApp everywhere. Nothing is invented. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  /** Availability indicator. Set `open: false` to switch to a "fully booked" state. */
  availability: { open: true, label: "Available for new projects" },
  /** Testimonials: add real ones in data/testimonials.ts; the section stays hidden until then. */
  year: new Date().getFullYear(),
} as const;

export const whatsappLink = () =>
  site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : "";
