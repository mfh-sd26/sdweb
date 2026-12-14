import Link from "next/link";
import { navigation } from "@/data/navigation";
import { site, whatsappLink } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="theme-dark bg-bg text-fg">
      <div className="container-x pt-20 md:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 md:col-span-5">
            <Logo size="text-2xl md:text-3xl" />
            <p className="t-lead mt-6 max-w-sm text-muted">{site.statement}</p>
          </div>
          <nav aria-label="Footer" className="col-span-6 md:col-span-3 md:col-start-7">
            <p className="t-meta mb-5 text-muted">Navigate</p>
            <ul className="space-y-2">
              {[...navigation.filter((n) => n.href !== "/"), { label: "Contact", href: "/contact" }, { label: "Start a project", href: "/start-a-project" }].map((n) => (
                <li key={n.href}><Link href={n.href} className="t-h3 link-u">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="col-span-6 md:col-span-3">
            <p className="t-meta mb-5 text-muted">Elsewhere</p>
            <ul className="space-y-2 t-body">
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-u">Instagram ↗</a></li>
              {site.email && <li><a href={`mailto:${site.email}`} className="link-u break-all">{site.email}</a></li>}
              {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="link-u">WhatsApp ↗</a></li>}
              {!site.email && <li className="text-muted"><Link href="/start-a-project" className="link-u">Send us a project brief</Link></li>}
            </ul>
          </div>
        </div>

        <div aria-hidden className="mt-20 select-none overflow-hidden whitespace-nowrap font-display text-[14.5vw] font-semibold leading-[.8] tracking-[-0.07em] text-fg">
          SIMPLEDESIGN<span className="text-accent">®</span>
        </div>

        <div className="rule mt-6 flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="t-meta text-muted">© {site.year} {site.name}. All rights reserved.</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
