"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index, priority, sizes = "(min-width:768px) 55vw, 100vw" }: { project: Project; index?: number; priority?: boolean; sizes?: string }) {
  const [hover, setHover] = useState(false);
  const t = project.thumbnail;
  return (
    <Link
      href={`/works/${project.slug}`}
      className="group block"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`${project.title}, ${project.category}, ${project.year}${project.sample ? " (sample project)" : ""}`}
    >
      <div className="relative overflow-hidden bg-fg/5" style={{ aspectRatio: `${t.width} / ${t.height}` }}>
        <Image
          src={t.src} alt={t.alt} width={t.width} height={t.height} sizes={sizes} priority={priority}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <span aria-hidden className={`t-meta absolute bottom-4 right-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-[#171717] transition-all duration-500 ease-[var(--ease-out-expo)] ${hover ? "scale-100 opacity-100" : "scale-50 opacity-0"} max-md:hidden`}>
          View ↗
        </span>
        {project.sample && <span className="t-meta absolute left-3 top-3 bg-bg px-2 py-1 text-fg">Sample</span>}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h3 className="t-h3 transition-transform duration-500 group-hover:translate-x-1">
          {typeof index === "number" && <span className="t-meta mr-3 text-muted">{String(index + 1).padStart(2, "0")}</span>}
          {project.title}
        </h3>
        <p className="t-meta shrink-0 text-muted">{project.category} <span className="text-fg">{project.year}</span></p>
      </div>
    </Link>
  );
}
