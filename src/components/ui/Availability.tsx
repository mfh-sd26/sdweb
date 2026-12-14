import { site } from "@/data/site";

export function Availability({ className = "" }: { className?: string }) {
  const { open, label } = site.availability;
  return (
    <p className={`t-meta inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className={`pulse-dot h-2 w-2 rounded-full ${open ? "bg-[#6fb300]" : "bg-[#d64a2b]"}`} />
      {open ? label : "Currently fully booked"}
    </p>
  );
}
