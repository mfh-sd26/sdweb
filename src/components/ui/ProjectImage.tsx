"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

type Img = { src: string; width: number; height: number; alt: string };

/** Image with optional subtle parallax inside a fixed-ratio frame. */
export function ProjectImage({
  image, sizes, priority, parallax = false, className = "", ratio,
}: { image: Img; sizes: string; priority?: boolean; parallax?: boolean; className?: string; ratio?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const on = parallax && !reduce;
  return (
    <div ref={ref} className={`relative overflow-hidden bg-fg/5 ${className}`} style={{ aspectRatio: ratio ?? `${image.width} / ${image.height}` }}>
      <motion.div className="absolute inset-0" style={on ? { y, scale: 1.14 } : undefined}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} className="h-full w-full object-cover" />
      </motion.div>
    </div>
  );
}
