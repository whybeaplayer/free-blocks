import { ButtonLink, Container, type Link } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type CtaProps = { title?: string; lead?: string; primary?: Link; secondary?: Link };

export function Cta({
  title = "Hear a squeak? Bring it in.",
  lead = "Open Tuesday to Saturday. The dog likes visitors.",
  primary = { label: "Book a repair", href: "#pricing" },
  secondary = { label: "Call the workshop", href: "#" },
}: CtaProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-fb-accent py-16 text-fb-accent-fg sm:py-20">
      <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div>
          <h2 id="cta-title" className="max-w-xl font-fb-display text-4xl leading-[1.08] font-bold text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={primary.href} look="dark">
            {primary.label}
          </ButtonLink>
          <ButtonLink href={secondary.href} look="outline">
            {secondary.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
