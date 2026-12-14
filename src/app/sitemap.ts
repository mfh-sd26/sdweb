import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/works", "/services", "/about", "/contact", "/start-a-project"];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p || "/"), changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...projects.map((p) => ({ url: absoluteUrl(`/works/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
