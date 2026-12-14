import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { projects } from "@/data/projects";

export function StudioIntro() {
  const img = projects[0].hero;
  return (
    <section className="rule py-24 md:py-40" aria-label="Studio introduction">
      <Container>
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 md:col-span-6">
            <p className="t-meta mb-8 text-muted"><span className="text-fg">02</span> <span className="ml-2">/ Studio</span></p>
            <AnimatedText text="Design with intention. Create with purpose." className="t-h1" />
            <Reveal delay={0.2} className="mt-10 max-w-md space-y-5">
              <p className="t-lead">SimpleDesign is an independent creative studio. We work on identities, digital experiences and visual communication - with clarity as the goal and craft as the standard.</p>
              <p className="t-body text-muted">Every project starts with a conversation and ends with something considered: nothing added without a reason, nothing left to chance.</p>
              <Link href="/about" className="t-meta link-u mt-4 inline-block">About the studio ↗</Link>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 md:mt-24">
            <ProjectImage image={img} parallax ratio="4 / 5" sizes="(min-width:768px) 40vw, 100vw" />
            <p className="t-meta mt-3 text-muted">{projects[0].title} - {projects[0].category}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
