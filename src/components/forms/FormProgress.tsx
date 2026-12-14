"use client";
export function FormProgress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div aria-label={`Step ${current + 1} of ${steps.length}: ${steps[current]}`} role="group">
      <div className="flex gap-1.5" aria-hidden>
        {steps.map((s, i) => (
          <span key={s} className="h-[3px] flex-1 overflow-hidden bg-line">
            <span className="block h-full bg-fg transition-transform duration-700 ease-[var(--ease-out-expo)] origin-left" style={{ transform: `scaleX(${i <= current ? 1 : 0})` }} />
          </span>
        ))}
      </div>
      <p className="t-meta mt-3 flex justify-between text-muted"><span><span className="text-fg">{String(current + 1).padStart(2, "0")}</span> / {String(steps.length).padStart(2, "0")}</span><span>{steps[current]}</span></p>
    </div>
  );
}
