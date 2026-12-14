"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Availability } from "@/components/ui/Availability";
import { activeServices } from "@/data/services";
import { site } from "@/data/site";

const lines = ["WE MAKE", "DESIGN", "MATTER."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const names = activeServices().map((s) => s.title);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-end pb-0 pt-[calc(var(--nav-h)+2rem)]">
      <Container className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-6 pt-4">
          <Availability />
          <p className="t-meta hidden text-muted md:block">Independent creative studio<br />Portfolio {site.year}</p>
        </div>

        <h1 className="t-mega relative mt-10 md:mt-6" aria-label="We make design matter.">
          {lines.map((l, i) => (
            <motion.span key={l} aria-hidden style={{ x: i === 1 ? x1 : i === 2 ? x2 : 0 }} className={`block overflow-hidden pb-[0.06em] ${i === 1 ? "md:pl-[12vw]" : i === 2 ? "md:pl-[3vw]" : ""}`}>
              <motion.span
                className="block"
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {i === 2 ? (<>MATTER<span className="text-accent" style={{ WebkitTextStroke: "0" }}>.</span></>) : l}
              </motion.span>
            </motion.span>
          ))}
          <motion.span
            aria-hidden
            initial={reduce ? false : { scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[8%] hidden h-[14vw] w-[14vw] max-h-52 max-w-52 rounded-full bg-accent md:block"
          />
        </h1>

        <div className="grid-12 items-end gap-y-8 pb-10 pt-12">
          <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }} className="t-lead col-span-12 max-w-md md:col-span-4">
            {site.statement}
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.9 }} className="col-span-12 flex flex-wrap items-center gap-4 md:col-span-5 md:col-start-6">
            <Button href="/works" variant="accent">View selected work</Button>
            <Button href="/start-a-project" variant="outline">Start a project</Button>
          </motion.div>
          <Link href="#selected-works" className="t-meta col-span-12 hidden items-center justify-end gap-3 md:col-span-2 md:col-start-11 md:flex" aria-label="Scroll to selected works">
            Scroll
            <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-fg/20">
              <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-fg" animate={reduce ? undefined : { y: ["-100%", "200%"] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} />
            </span>
          </Link>
        </div>
      </Container>

      <div className="border-y border-line py-4 overflow-hidden" aria-hidden>
        <div className="marquee-track t-meta">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center">
              {names.map((n) => (<li key={n + k} className="flex items-center whitespace-nowrap">{n}<span className="mx-8 text-muted">✦</span></li>))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
