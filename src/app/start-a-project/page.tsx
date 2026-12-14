import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { Availability } from "@/components/ui/Availability";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Request a quote from SimpleDesign. Tell us about your project, budget and timeline.",
  alternates: { canonical: "/start-a-project" },
};

export default async function StartProject({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Start a project / Request a quote" title="Start a project." text="A few quick questions help us understand what you need. It takes about three minutes." />
      <Container className="pb-24 md:pb-40">
        <div className="grid-12 gap-y-12">
          <aside className="col-span-12 md:col-span-3"><Availability /><p className="t-body mt-4 text-muted">Every inquiry is read by the studio. No sales scripts, just a considered reply.</p></aside>
          <div className="col-span-12 md:col-span-8 md:col-start-5"><ProjectInquiryForm initialService={typeof service === "string" ? service : undefined} /></div>
        </div>
      </Container>
    </>
  );
}
