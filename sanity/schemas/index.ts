/**
 * Sanity schemas (CMS-ready). Not installed by default so the site runs on local data.
 * To enable: `npm create sanity@latest` in /studio, copy these into its schemaTypes,
 * then implement the fetchers in src/lib/content.ts to return the same shapes as src/data/*.
 */
const category = ["Branding", "Graphic Design", "Digital", "Packaging", "Campaigns"];

export const project = {
  name: "project", title: "Project", type: "document",
  fields: [
    { name: "title", type: "string", validation: (r: any) => r.required() },
    { name: "slug", type: "slug", options: { source: "title" }, validation: (r: any) => r.required() },
    { name: "client", type: "string" },
    { name: "category", type: "string", options: { list: category } },
    { name: "year", type: "number" },
    { name: "thumbnail", type: "image", options: { hotspot: true } },
    { name: "hero", title: "Hero image", type: "image", options: { hotspot: true } },
    { name: "summary", type: "string" },
    { name: "overview", title: "Project description", type: "text" },
    { name: "challenge", type: "text" },
    { name: "direction", title: "Creative direction", type: "text" },
    { name: "solution", type: "text" },
    { name: "gallery", type: "array", of: [{ type: "image", fields: [{ name: "caption", type: "string" }, { name: "layout", type: "string", options: { list: ["full", "half", "wide"] } }] }] },
    { name: "deliverables", type: "array", of: [{ type: "string" }] },
    { name: "featured", type: "boolean", initialValue: false },
  ],
};

export const service = {
  name: "service", title: "Service", type: "document",
  fields: [
    { name: "title", type: "string" },
    { name: "slug", type: "slug", options: { source: "title" } },
    { name: "description", type: "string" },
    { name: "overview", title: "Detailed content", type: "text" },
    { name: "deliverables", type: "array", of: [{ type: "string" }] },
    { name: "image", title: "Featured image", type: "image" },
    { name: "enabled", type: "boolean", initialValue: true },
  ],
};

export const testimonial = {
  name: "testimonial", title: "Testimonial", type: "document",
  fields: [
    { name: "name", title: "Client name", type: "string" },
    { name: "company", type: "string" },
    { name: "quote", type: "text" },
    { name: "projectType", type: "string" },
    { name: "project", title: "Related project", type: "reference", to: [{ type: "project" }] },
  ],
};

export const schemaTypes = [project, service, testimonial];
