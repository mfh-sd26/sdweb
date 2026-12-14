export type Testimonial = {
  quote: string;
  name: string;
  company: string;
  projectType: string;
  projectSlug?: string;
};

/**
 * Add REAL client testimonials here. While this array is empty the
 * Testimonials section is not rendered at all - nothing is fabricated.
 */
export const testimonials: Testimonial[] = [];
