import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { activeServices } from "@/data/services";
import { pad } from "@/lib/utils";

export function Services() {
  const list = activeServices();
  return (
    <section className="rule py-24 md:py-40" aria-label="Services">
      <Container>
        <SectionHeading index="03" label="Services" title="What We Do." />
        <ul className="mt-16 md:mt-24">
          {list.map((s, i) => (
            <li key={s.slug}>
              <Reveal y={20}>
                <div className="group grid-12 items-baseline gap-y-3 border-t border-line py-7 transition-colors duration-500 hover:bg-fg hover:text-bg md:px-4 md:py-9">
                  <span className="t-meta col-span-2 text-muted group-hover:text-bg/60 md:col-span-1">{pad(i + 1)}</span>
                  <h3 className="t-h1 col-span-10 md:col-span-5">
                    <Link href={`/services#${s.slug}`} className="transition-transform duration-500 group-hover:translate-x-2 inline-block">{s.title}</Link>
                  </h3>
                  <p className="t-body col-span-12 text-muted group-hover:text-bg/70 md:col-span-3 md:col-start-7">{s.description}</p>
                  <ul className="t-meta col-span-12 flex flex-wrap gap-x-4 gap-y-1 text-muted group-hover:text-bg/70 md:col-span-3 md:col-start-10 md:block md:space-y-1">
                    {s.deliverables.slice(0, 3).map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
          <li className="border-t border-line" />
        </ul>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/services" variant="outline">All services</Button>
          <Button href="/start-a-project" variant="accent">Enquire about a service</Button>
        </div>
      </Container>
    </section>
  );
}
