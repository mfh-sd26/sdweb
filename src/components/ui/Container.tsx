import { cn } from "@/lib/utils";

export function Container({ children, className, as: Tag = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "section" | "header" | "footer" }) {
  return <Tag className={cn("container-x", className)}>{children}</Tag>;
}
