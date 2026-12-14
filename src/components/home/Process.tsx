"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  { n: "01", t: "Discover", d: "Understanding the business, goals, audience, and challenges." },
  { n: "02", t: "Strategize", d: "Developing the direction, creative approach, and design strategy." },
  { n: "03", t: "Create", d: "Exploring ideas, developing concepts, and refining the work." },
  { n: "04", t: "Deliver", d: "Finalizing assets, presenting deliverables, and handing over the project." },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="theme-dark bg-bg py-24 text-fg md:py-40" aria-label="Process">
      <Container>
        <SectionHeading index="04" label="Process" title="From first conversation to final creation." titleClass="t-h1" />
        <ol ref={ref} className="relative mt-20 md:mt-28">
          <span aria-hidden className="absolute left-0 top-0 hidden h-full w-px bg-line md:block" />
          <motion.span aria-hidden style={{ height: reduce ? "100%" : h }} className="absolute left-0 top-0 hidden w-px bg-accent md:block" />
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="grid-12 items-baseline gap-y-3 border-t border-line py-10 md:border-t-0 md:py-14 md:pl-10"
            >
              <span className="t-display col-span-12 text-accent md:col-span-2">{s.n}</span>
              <h3 className="t-h1 col-span-12 md:col-span-4">{s.t}</h3>
              <p className="t-lead col-span-12 max-w-md text-muted md:col-span-4 md:col-start-8">{s.d}</p>
              <span className="sr-only">Step {i + 1} of {steps.length}</span>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
