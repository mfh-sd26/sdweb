import { AnimatedText } from "./AnimatedText";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({ index, label, title, text, className, titleClass = "t-display" }: { index?: string; label?: string; title: string; text?: string; className?: string; titleClass?: string }) {
  return (
    <div className={cn("grid-12 gap-y-8", className)}>
      {(index || label) && (
        <p className="t-meta col-span-12 md:col-span-3 text-muted">
          {index && <span className="text-fg">{index}</span>} {label && <span className="ml-2">/ {label}</span>}
        </p>
      )}
      <div className="col-span-12 md:col-span-9">
        <AnimatedText text={title} className={titleClass} />
        {text && (
          <Reveal delay={0.2} className="mt-6 max-w-xl">
            <p className="t-lead text-muted">{text}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
