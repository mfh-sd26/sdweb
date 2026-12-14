/** Shared (client + server) inquiry schema and validation. */
export const budgets = ["Under $500", "$500–$1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000–$10,000", "$10,000+", "Not sure yet"] as const;
export const timelines = ["ASAP", "Within 2–4 weeks", "Within 1–2 months", "Flexible"] as const;
export const assetOptions = ["Yes, I have existing branding", "Partly - some assets", "No, starting from scratch"] as const;

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  website: string;
  country: string;
  services: string[];
  details: string;
  objectives: string;
  assets: string;
  budget: string;
  timeline: string;
  /** honeypot - must stay empty */
  hp?: string;
};

export const emptyInquiry: Inquiry = {
  name: "", email: "", company: "", website: "", country: "",
  services: [], details: "", objectives: "", assets: "", budget: "", timeline: "", hp: "",
};

export type Errors = Partial<Record<keyof Inquiry, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Step indexes: 0 about, 1 project, 2 budget, 3 timeline, 4 review */
export function validateStep(step: number, d: Inquiry): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (d.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!emailRe.test(d.email.trim())) e.email = "Enter a valid email address, e.g. name@company.com.";
    if (!d.company.trim()) e.company = "Add your company or project name.";
    if (d.website.trim() && !/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i.test(d.website.trim()))
      e.website = "That doesn't look like a valid web address.";
    if (!d.country.trim()) e.country = "Let us know where you're based.";
  }
  if (step === 1) {
    if (d.services.length === 0) e.services = "Choose at least one service.";
    if (d.details.trim().length < 20) e.details = "A few more words please - at least 20 characters.";
    if (!d.objectives.trim()) e.objectives = "Tell us what you want to achieve.";
    if (!d.assets) e.assets = "Select one option.";
  }
  if (step === 2 && !d.budget) e.budget = "Pick the range closest to your budget.";
  if (step === 3 && !d.timeline) e.timeline = "Choose a timeline.";
  return e;
}

export function validateAll(d: Inquiry): Errors {
  return [0, 1, 2, 3].reduce<Errors>((acc, s) => ({ ...acc, ...validateStep(s, d) }), {});
}
