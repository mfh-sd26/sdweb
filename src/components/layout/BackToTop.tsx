"use client";
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="t-meta link-u inline-flex min-h-11 items-center gap-2"
    >
      Back to top <span aria-hidden>↑</span>
    </button>
  );
}
