import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

/** Renders nothing until real testimonials are added to data/testimonials.ts */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="rule py-24 md:py-40" aria-label="Testimonials">
      <Container>
        <SectionHeading index="05" label="Kind words" title="What clients say." />
        <ul className="mt-16 grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name + t.company}>
              <figure>
                <blockquote className="t-h2">“{t.quote}”</blockquote>
                <figcaption className="t-meta mt-6 text-muted">
                  <span className="text-fg">{t.name}</span> - {t.company} / {t.projectType}
                  {t.projectSlug && <Link href={`/works/${t.projectSlug}`} className="link-u ml-3">View project ↗</Link>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
