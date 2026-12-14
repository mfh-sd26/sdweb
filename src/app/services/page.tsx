import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { activeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description: "Brand identity, logo, graphic, website, UI/UX, packaging and social media design, plus art direction.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const list = activeServices();
  return (
    <>
      <PageHeader eyebrow="Services / What we do" title="Services." text="Focused disciplines, handled by one small studio - so the thinking stays consistent from idea to delivery." />
      <Container>
        {list.map((s, i) => {
          const related = projects.filter((p) => s.relatedCategories.includes(p.category)).slice(0, 3);
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-t`} className="rule scroll-mt-24 py-16 md:py-28">
              <div className="grid-12 gap-y-10">
                <p className="t-meta col-span-12 text-muted md:col-span-1">{pad(i + 1)}</p>
                <div className={`col-span-12 md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : "md:col-start-2"}`}>
                  <Reveal>
                    <h2 id={`${s.slug}-t`} className="t-h1">{s.title}</h2>
                    <p className="t-lead mt-6 max-w-lg">{s.overview}</p>
                    <h3 className="t-meta mb-3 mt-10 text-muted">Deliverables</h3>
                    <ul className="max-w-lg">
                      {s.deliverables.map((d) => <li key={d} className="t-body border-t border-line py-3">{d}</li>)}
                      <li className="border-t border-line" />
                    </ul>
                    {related.length > 0 && (
                      <p className="t-meta mt-8 flex flex-wrap gap-x-4 gap-y-1 text-muted">Related:
                        {related.map((p) => <Link key={p.slug} href={`/works/${p.slug}`} className="link-u text-fg">{p.title}</Link>)}
                      </p>
                    )}
                    <div className="mt-10"><Button href={`/start-a-project?service=${encodeURIComponent(s.title)}`} variant="accent">Enquire about {s.title.toLowerCase()}</Button></div>
                  </Reveal>
                </div>
                <div className={`col-span-12 md:col-span-4 ${i % 2 ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}>
                  <ProjectImage image={s.image} parallax ratio="4 / 5" sizes="(min-width:768px) 33vw, 100vw" />
                  <p className="t-meta mt-3 text-muted">{s.image.alt}</p>
                </div>
              </div>
            </section>
          );
        })}
        <div className="rule" />
      </Container>
      <FinalCTA />
    </>
  );
}
