import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { featuredProjects } from "@/data/projects";

export function FeaturedWork() {
  return (
    <section id="selected-works" className="scroll-mt-20 py-24 md:py-40" aria-labelledby="selected-works-title">
      <Container>
        <SectionHeading index="01" label="Work" title="Selected Works." text="A collection of ideas brought to life through design." />
        <ProjectGrid projects={featuredProjects().slice(0, 6)} />
        <div className="mt-20 flex justify-center md:mt-28">
          <Button href="/works">View all works</Button>
        </div>
      </Container>
    </section>
  );
}
