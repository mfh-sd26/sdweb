"use client";
export function ProjectFilter({ options, active, onChange, count }: { options: string[]; active: string; onChange: (v: string) => void; count: number }) {
  return (
    <div className="rule flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-5" role="group" aria-label="Filter projects by category">
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((o) => (
          <li key={o}>
            <button
              type="button"
              onClick={() => onChange(o)}
              aria-pressed={active === o}
              className={`t-meta relative min-h-11 py-2 transition-colors ${active === o ? "text-fg" : "text-muted hover:text-fg"}`}
            >
              {o}
              <span className={`absolute inset-x-0 bottom-1 h-px bg-fg transition-transform duration-500 origin-left ${active === o ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          </li>
        ))}
      </ul>
      <p className="t-meta text-muted">{String(count).padStart(2, "0")} {count === 1 ? "project" : "projects"}</p>
    </div>
  );
}
