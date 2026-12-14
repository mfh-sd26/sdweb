"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter } from "./ProjectFilter";

/** Asymmetric 12-col placement pattern; repeats every 4 items. */
export const slots = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-5 md:col-start-2 md:-mt-8",
  "md:col-span-6 md:col-start-7 md:mt-24",
];

export function ProjectGrid({ projects, filterable = false }: { projects: Project[]; filterable?: boolean }) {
  const [active, setActive] = useState<string>("All");
  const available = useMemo(() => categories.filter((c) => projects.some((p) => p.category === c)), [projects]);
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      {filterable && (
        <ProjectFilter options={["All", ...available]} active={active} onChange={setActive} count={shown.length} />
      )}
      <motion.ul layout className="grid-12 mt-10 gap-y-14 md:gap-y-12" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`col-span-12 ${slots[i % slots.length]}`}
            >
              <ProjectCard project={p} index={i} priority={i < 2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="t-lead py-24 text-muted">No projects in this category yet.</p>}
    </div>
  );
}
