import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { FinalCTA } from "@/components/home/FinalCTA";

const meta = (p: Project): [string, string][] => [["Client", p.client], ["Category", p.category], ["Year", String(p.year)]];

function Block({ label, text }: { label: string; text: string }) {
  return (
    <Reveal className="rule grid-12 gap-y-4 py-8">
      <h2 className="t-meta col-span-12 text-muted md:col-span-3">{label}</h2>
      <p className="t-lead col-span-12 md:col-span-7 md:col-start-5">{text}</p>
    </Reveal>
  );
}

const span: Record<string, string> = { full: "md:col-span-12", half: "md:col-span-6", wide: "md:col-span-8" };

export function CaseStudy({ project, prev, next }: { project: Project; prev: Project; next: Project }) {
  return (
    <article>
      <Container className="pt-[calc(var(--nav-h)+3rem)] md:pt-[calc(var(--nav-h)+5rem)]">
        <p className="t-meta text-muted"><Link href="/works" className="link-u">← All works</Link>{project.sample && <span className="ml-4 bg-fg px-2 py-1 text-bg">Sample project</span>}</p>
        <AnimatedText as="h1" text={project.title} className="t-display mt-8 break-words" onView={false} />
        <dl className="rule mt-12 grid grid-cols-2 gap-6 pt-5 md:grid-cols-4">
          {meta(project).map(([k, v]) => (
            <div key={k}><dt className="t-meta text-muted">{k}</dt><dd className="t-h3 mt-1">{v}</dd></div>
          ))}
          <div><dt className="t-meta text-muted">Services</dt><dd className="t-body mt-1">{project.deliverables.slice(0, 2).join(", ")}</dd></div>
        </dl>
      </Container>

      <Container className="mt-12">
        <div className="mx-auto max-w-[min(100%,56rem)]"><ProjectImage image={project.hero} priority sizes="(min-width:1024px) 56rem, 100vw" /></div>
      </Container>

      <Container className="mt-20 md:mt-32">
        <Block label="Overview" text={project.overview} />
        {project.challenge && <Block label="The challenge" text={project.challenge} />}
        {project.direction && <Block label="Creative direction" text={project.direction} />}
        {project.solution && <Block label="The solution" text={project.solution} />}
      </Container>

      {project.gallery.length > 0 && <Container className="mt-20 md:mt-32">
        <ul className="grid-12 gap-y-6 md:gap-y-8">
          {project.gallery.map((g, i) => (
            <li key={g.src} className={`col-span-12 ${span[g.layout]} ${g.layout === "wide" ? "md:col-start-3" : ""}`}>
              <Reveal>
                <figure>
                  <div className="overflow-hidden bg-fg/5" style={{ aspectRatio: `${g.width} / ${g.height}` }}>
                    <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes={g.layout === "full" ? "100vw" : "(min-width:768px) 50vw, 100vw"} loading={i < 1 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                  </div>
                  {g.caption && <figcaption className="t-meta mt-3 text-muted">{String(i + 1).padStart(2, "0")} - {g.caption}</figcaption>}
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>}

      <Container className="mt-20 md:mt-32">
        <div className="rule grid-12 gap-y-6 pt-8">
          <h2 className="t-meta col-span-12 text-muted md:col-span-3">Deliverables</h2>
          <ul className="col-span-12 md:col-span-7 md:col-start-5">
            {project.deliverables.map((d, i) => (
              <li key={d} className="t-h2 flex items-baseline gap-4 border-b border-line py-3"><span className="t-meta text-muted">{String(i + 1).padStart(2, "0")}</span>{d}</li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="mt-24 md:mt-36">
        <nav aria-label="Project navigation" className="grid grid-cols-2 border-y border-line">
          {[{ p: prev, dir: "Previous", al: "text-left" }, { p: next, dir: "Next", al: "text-right border-l border-line" }].map(({ p, dir, al }) => (
            <Link key={dir} href={`/works/${p.slug}`} className={`group block px-0 py-8 md:py-12 ${al} ${dir === "Next" ? "pl-6" : "pr-6"}`}>
              <span className="t-meta text-muted">{dir === "Previous" ? "← " : ""}{dir}{dir === "Next" ? " →" : ""}</span>
              <span className="t-h1 mt-3 block break-words transition-transform duration-500 group-hover:translate-x-1">{p.title}</span>
            </Link>
          ))}
        </nav>
      </Container>

      <FinalCTA />
    </article>
  );
}
