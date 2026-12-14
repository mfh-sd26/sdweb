import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  variant?: "solid" | "accent" | "outline";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 t-meta whitespace-nowrap transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none min-h-12";
const variants = {
  solid: "bg-fg text-bg hover:bg-accent hover:text-[#171717]",
  accent: "bg-accent text-[#171717] hover:bg-fg hover:text-bg",
  outline: "border border-fg/40 text-fg hover:bg-fg hover:text-bg",
};

export function Button({ href, variant = "solid", children, className, external, ...rest }: Props) {
  const cls = cn(base, variants[variant], className);
  const inner = (
    <>
      <span>{children}</span>
      <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
    </>
  );
  if (href) {
    return external || /^(https?:|mailto:|tel:)/.test(href) ? (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{inner}</a>
    ) : (
      <Link href={href} className={cls}>{inner}</Link>
    );
  }
  return <button className={cls} {...rest}>{inner}</button>;
}
