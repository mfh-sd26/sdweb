export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export const pad = (n: number) => String(n).padStart(2, "0");
export const absoluteUrl = (path = "") =>
  `${(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "")}${path}`;
