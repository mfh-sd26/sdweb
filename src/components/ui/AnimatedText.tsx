"use client";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Word-by-word masked reveal. Renders real text for screen readers. */
export function AnimatedText({
  text, as: Tag = "h2", className, delay = 0, onView = true,
}: { text: string; as?: "h1" | "h2" | "h3" | "p" | "div"; className?: string; delay?: number; onView?: boolean }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const M = motion[Tag];
  return (
    <M className={cn(className)} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%" }}
            {...(onView
              ? { whileInView: { y: 0 }, viewport: { once: true, margin: "-10% 0px" } }
              : { animate: { y: 0 } })}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay + i * 0.06 }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </M>
  );
}
