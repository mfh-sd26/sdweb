import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Availability } from "@/components/ui/Availability";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with SimpleDesign - start a project, ask a question or say hello.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappLink();
  const rows: { label: string; value: string; href: string }[] = [
    { label: "Project inquiry", value: "Start a project", href: "/start-a-project" },
    { label: "Instagram", value: site.instagramHandle, href: site.instagram },
    ...(site.email ? [{ label: "Email", value: site.email, href: `mailto:${site.email}` }] : []),
    ...(wa ? [{ label: "WhatsApp", value: "Message us", href: wa }] : []),
  ];
  return (
    <>
      <PageHeader eyebrow="Contact / Say hello" title="Let's talk." text="Have a project, a question or just an idea? Tell us about it - the quickest route is a short project brief." />
      <Container className="pb-24 md:pb-40">
        <div className="grid-12 gap-y-12">
          <Reveal className="col-span-12 md:col-span-4">
            <Availability />
            <p className="t-body mt-4 max-w-xs text-muted">We reply to every inquiry. Share a few details and we&apos;ll come back with next steps.</p>
            <div className="mt-8"><Button href="/start-a-project" variant="accent">Start a project</Button></div>
          </Reveal>
          <ul className="col-span-12 md:col-span-7 md:col-start-6">
            {rows.map((r) => (
              <li key={r.label} className="border-t border-line last:border-b">
                <a href={r.href} {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex flex-wrap items-baseline justify-between gap-2 py-6 md:py-8">
                  <span className="t-meta text-muted">{r.label}</span>
                  <span className="t-h1 break-all transition-transform duration-500 group-hover:translate-x-2">{r.value} <span aria-hidden className="text-accent [text-shadow:0_0_0_#171717]">↗</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {!site.email && <p className="t-meta mt-12 text-muted">Direct email and WhatsApp appear here once configured (see .env.example).</p>}
      </Container>
    </>
  );
}
