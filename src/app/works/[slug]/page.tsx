import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/portfolio/CaseStudy";
import { adjacentProjects, getProject, projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: `${p.title} - ${p.category} project (${p.year}). ${p.summary}`,
    alternates: { canonical: `/works/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, url: `/works/${p.slug}`, images: [{ url: p.hero.src, width: p.hero.width, height: p.hero.height, alt: p.hero.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = adjacentProjects(slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    dateCreated: String(project.year),
    genre: project.category,
    image: absoluteUrl(project.hero.src),
    url: absoluteUrl(`/works/${project.slug}`),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <CaseStudy project={project} prev={prev} next={next} />
    </>
  );
}
