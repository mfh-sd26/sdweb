# SimpleDesign - website

Next.js (App Router) · React · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis smooth scroll.

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build; npm start
```

## What still needs to be supplied (nothing here is invented)

| Item | Where | Status |
|---|---|---|
| Logo, colours, fonts | `src/components/ui/LogoMark.tsx`, `src/styles/globals.css`, `src/app/layout.tsx` | Logomark is a **vector re-draw** of the Instagram "S" mark and the orange accent is taken from it - swap in the original SVG when you have it. Typeface (Space Grotesk/Inter) is still proposed. |
| Portfolio | `src/data/projects.ts`, `/public/images/work` | 10 real posts imported from the studio Instagram at 640px. Case-study text is empty (sections hidden) until written. Replace with full-resolution originals. |
| Services list | `src/data/services.ts` | **Proposed** list from the brief - set `enabled: false` on anything the studio doesn't offer. |
| Testimonials | `src/data/testimonials.ts` | Empty → section hidden. |
| Email / WhatsApp | `.env.local` (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`) | Hidden until set. Instagram is linked. |
| Availability text | `src/data/site.ts` | Defaults to "Available" - confirm. |
| Team / founder | `src/app/about/page.tsx` | Placeholder note only. |
| Site URL | `NEXT_PUBLIC_SITE_URL` | Used for canonical, sitemap, OG. |

## Inquiry form → email (Resend)

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` (sender on a Resend-verified domain). Keys are read server-side only in `src/app/api/inquiry/route.ts` → `src/lib/email.ts`.

* **Not configured + development:** inquiries are appended to `.inquiries/inquiries.jsonl` and the success screen says so explicitly (no email was sent).
* **Not configured + production:** the API returns 503 and the form shows an error - it never pretends to submit.
* Validation runs on client and server; honeypot + simple rate limit included.

## Adding a project

Append an entry in `src/data/projects.ts` (images in `/public/images/projects`). Each gets `/works/[slug]` automatically, plus sitemap and prev/next links. Gallery items choose `full | half | wide` layouts.

## Moving to Sanity

Schemas for project, service and testimonial are in `sanity/schemas/index.ts`. Create a Sanity Studio, then replace the imports of `src/data/*` with fetchers returning the same types (`Project`, `Service`, `Testimonial`).

## Deploy

Push to Vercel, add the env vars above. No other configuration needed.
