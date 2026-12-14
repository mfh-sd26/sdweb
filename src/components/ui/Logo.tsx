import Link from "next/link";
import { site } from "@/data/site";
import { LogoMark } from "./LogoMark";

/** Logomark + SIMPLEDESIGN wordmark (same grotesk as the headlines). */
export function Logo({ className = "", size = "text-[1.15rem] md:text-[1.35rem]", mark = true }: { className?: string; size?: string; mark?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} - home`} className={`inline-flex items-center gap-2.5 font-display font-semibold leading-none tracking-[-0.05em] ${size} ${className}`}>
      {mark && <LogoMark className="h-[1.9em] w-[1.9em] shrink-0" />}
      <span>
        {site.logoText}
        <sup className="ml-0.5 align-top text-[.45em] font-medium">{site.logoMark}</sup>
      </span>
    </Link>
  );
}
