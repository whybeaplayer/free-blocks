import { Container, Heading, cx, focusRing } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type FaqItem = { q: string; a: string };
export type FaqProps = { title?: string; lead?: string; items?: FaqItem[] };

/** Questions and answers in native <details>: no JavaScript. */
export function Faq({
  title = "Before you ride over",
  lead = "Something else? Call us. A person picks up, usually with greasy hands.",
  items = [
    { q: "Do I need to book?", a: "For small things, no. For a full service, book a day so your bike does not wait in line." },
    { q: "What will it cost?", a: "We look first and call you with a price. If you say no, you pay nothing and take it home." },
    { q: "Can you fix a very old bicycle?", a: "Usually. We keep three drawers of parts that nobody makes any more." },
    { q: "Do you buy bikes?", a: "Sometimes. Bring it in and we will be honest about what it is worth." },
  ],
}: FaqProps) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-fb-bg py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <Heading id="faq-title" title={title} lead={lead} />
        <div className="border-y-2 border-fb-fg">
          {items.map((it) => (
            <details key={it.q} className="group border-t border-fb-line first:border-t-0">
              <summary className={cx("flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-semibold text-fb-fg [&::-webkit-details-marker]:hidden", focusRing)}>
                {it.q}
                <span aria-hidden="true" className="text-3xl leading-none font-normal text-fb-brand transition-transform group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="max-w-prose pb-5 text-fb-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
