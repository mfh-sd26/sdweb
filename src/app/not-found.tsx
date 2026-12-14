import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center pt-[var(--nav-h)]">
      <Container>
        <p className="t-meta text-muted">Error / 404</p>
        <h1 className="t-mega mt-6">Lost<br />in space<span className="text-accent">.</span></h1>
        <p className="t-lead mt-8 max-w-sm text-muted">This page doesn&apos;t exist or has moved. Let&apos;s get you back to the good stuff.</p>
        <div className="mt-10 flex flex-wrap gap-4"><Button href="/">Back home</Button><Button href="/works" variant="outline">See works</Button></div>
      </Container>
    </section>
  );
}
