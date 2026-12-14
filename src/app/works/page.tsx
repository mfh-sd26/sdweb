import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { FinalCTA } from "@/components/home/FinalCTA";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Works",
  description: "Selected design work by SimpleDesign: branding, graphic design, digital, packaging and campaigns.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <PageHeader eyebrow="Works / Index" title="Works." text="Identities, digital experiences and visual communication. Selected pieces from the studio, with full case studies on the way." />
      <Container className="pb-8">
        <ProjectGrid projects={projects} filterable />
      </Container>
      <FinalCTA />
    </>
  );
}
