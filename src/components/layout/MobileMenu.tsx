"use client";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation, cta } from "@/data/navigation";
import { site } from "@/data/site";
import { Availability } from "@/components/ui/Availability";

export function MobileMenu({ open, onClose, isActive }: { open: boolean; onClose: () => void; isActive: (h: string) => boolean }) {
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="theme-dark fixed inset-0 z-40 flex flex-col bg-bg px-[var(--gutter)] pb-8 pt-[calc(var(--nav-h)+2rem)] text-fg md:hidden"
        >
          <nav aria-label="Mobile" className="flex-1">
            <ul>
              {navigation.map((n, i) => (
                <li key={n.href} className="overflow-hidden border-b border-line">
                  <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}>
                    <Link href={n.href} onClick={onClose} aria-current={isActive(n.href) ? "page" : undefined} className="flex items-baseline justify-between py-4 t-h1">
                      <span className={isActive(n.href) ? "text-accent" : ""}>{n.label}</span>
                      <span className="t-meta text-muted">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </nav>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.5 }} className="space-y-6">
            <Availability />
            <Link href={cta.href} onClick={onClose} className="t-meta flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-[#171717]">{cta.label} ↗</Link>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="t-meta block text-center text-muted">Instagram {site.instagramHandle}</a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
