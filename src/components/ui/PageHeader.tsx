import { Container } from "./Container";
import { AnimatedText } from "./AnimatedText";
import { Reveal } from "./Reveal";

export function PageHeader({ eyebrow, title, text, className = "" }: { eyebrow: string; title: string; text?: string; className?: string }) {
  return (
    <header className={`pt-[calc(var(--nav-h)+4rem)] pb-16 md:pt-[calc(var(--nav-h)+7rem)] md:pb-24 ${className}`}>
      <Container>
        <p className="t-meta mb-8 text-muted">{eyebrow}</p>
        <AnimatedText as="h1" text={title} className="t-mega !text-[clamp(3rem,12vw,13rem)] break-words" onView={false} />
        {text && (
          <Reveal delay={0.4} className="mt-10 max-w-lg"><p className="t-lead text-muted">{text}</p></Reveal>
        )}
      </Container>
    </header>
  );
}
