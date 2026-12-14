import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="mt-24 bg-accent py-24 text-[#171717] md:mt-40 md:py-40" aria-label="Start a project">
      <Container>
        <AnimatedText text="HAVE A GOOD PROJECT IN MIND?" className="t-mega !text-[clamp(2.8rem,11vw,12rem)]" />
        <div className="mt-12 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <Reveal delay={0.2}><p className="t-lead max-w-sm">Let&apos;s turn your next idea into something meaningful.</p></Reveal>
          <Reveal delay={0.3}>
            <Link href="/start-a-project" className="group t-meta inline-flex min-h-14 items-center gap-3 rounded-full bg-[#171717] px-9 py-5 text-[#F0EFEA] transition-transform duration-500 hover:scale-[1.04]">
              START A PROJECT <span aria-hidden className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
