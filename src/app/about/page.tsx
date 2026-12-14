import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { FinalCTA } from "@/components/home/FinalCTA";
import { activeServices } from "@/data/services";
import { projects } from "@/data/projects";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Small studio. Big ideas. Learn how SimpleDesign thinks and works.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["Clarity first", "If an idea can't be explained simply, it isn't finished. We remove until only what matters remains."],
  ["Typography leads", "Type carries tone, structure and personality. We treat it as the primary design material."],
  ["Craft in the details", "Spacing, rhythm, alignment. The small decisions are the ones people feel."],
  ["Purpose over decoration", "Every element earns its place by serving the message or the user."],
];

const collab = [
  ["Direct", "You work with the people designing your project - no layers, no hand-offs."],
  ["Transparent", "Clear scope, clear stages, regular check-ins."],
  ["Collaborative", "Your knowledge of your business plus our design thinking."],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About / Studio" title="Small studio. Big ideas." />
      <Container>
        <div className="grid-12 gap-y-12 pb-24 md:pb-36">
          <Reveal className="col-span-12 md:col-span-5">
            <p className="t-h2">SimpleDesign is an independent creative studio focused on identities, digital experiences and visual communication.</p>
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 space-y-5 md:col-span-4 md:col-start-8">
            <p className="t-body text-muted">We believe good design is a form of clear thinking. Our work is guided by strategy, shaped by typography, and finished with care for detail.</p>
            <p className="t-body text-muted">We keep the studio small on purpose, so every project gets focused attention.</p>
          </Reveal>
        </div>
        <ProjectImage image={projects[1].hero} parallax ratio="21 / 9" sizes="100vw" className="max-md:!aspect-[4/3]" />
        <p className="t-meta mt-3 text-muted">{projects[1].title} - {projects[1].category}</p>
      </Container>

      <Container className="mt-24 md:mt-40">
        <p className="t-meta mb-10 text-muted"><span className="text-fg">01</span> / Design principles</p>
        <ul>
          {principles.map(([t, d], i) => (
            <li key={t}><Reveal y={20}><div className="rule grid-12 gap-y-3 py-8 md:py-10"><span className="t-meta col-span-2 text-muted md:col-span-1">{pad(i + 1)}</span><h2 className="t-h1 col-span-10 md:col-span-5">{t}</h2><p className="t-lead col-span-12 text-muted md:col-span-4 md:col-start-8">{d}</p></div></Reveal></li>
          ))}
          <li className="rule" />
        </ul>
      </Container>

      <section className="theme-dark mt-24 bg-bg py-24 text-fg md:mt-40 md:py-36" aria-label="Collaboration and expertise">
        <Container>
          <div className="grid-12 gap-y-16">
            <div className="col-span-12 md:col-span-6">
              <p className="t-meta mb-8 text-muted"><span className="text-fg">02</span> / How we collaborate</p>
              <ul className="space-y-8">{collab.map(([t, d]) => <li key={t}><h3 className="t-h2 text-accent">{t}</h3><p className="t-body mt-2 max-w-md text-muted">{d}</p></li>)}</ul>
            </div>
            <div className="col-span-12 md:col-span-4 md:col-start-9">
              <p className="t-meta mb-8 text-muted"><span className="text-fg">03</span> / Areas of expertise</p>
              <ul>{activeServices().map((s) => <li key={s.slug} className="t-h3 border-t border-line py-3">{s.title}</li>)}<li className="border-t border-line" /></ul>
            </div>
          </div>
        </Container>
      </section>

      <Container className="mt-24 md:mt-36">
        <p className="t-meta text-muted"><span className="text-fg">04</span> / Team</p>
        <p className="t-h2 mt-6 max-w-xl text-muted">Founder and team introductions will appear here once the studio supplies them.</p>
      </Container>
      <FinalCTA />
    </>
  );
}
