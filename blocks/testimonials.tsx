import { Container, Heading } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type Testimonial = { quote: string; name: string; role: string };
export type TestimonialsProps = { title?: string; items?: Testimonial[] };

/** The first quote is set large, the others beside it. Only publish real ones. */
export function Testimonials({
  title = "Heard at the counter",
  items = [
    { quote: "They mended a wheel two other shops had given up on, and charged me for one spoke.", name: "Naledi M.", role: "Rides to work" },
    { quote: "My son’s first bike came back with a new bell. Nobody had asked for a bell.", name: "Jonas W.", role: "Father of two" },
    { quote: "I bring my own mug now.", name: "Mei L.", role: "Every other Saturday" },
  ],
}: TestimonialsProps) {
  const [first, ...others] = items;
  return (
    <section aria-labelledby="testimonials-title" className="bg-fb-tint py-16 sm:py-24">
      <Container>
        <Heading id="testimonials-title" title={title} />
        <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[1.4fr_1fr]">
          {first ? <Quote item={first} big /> : null}
          <ul className="grid content-start gap-8">
            {others.map((t) => (
              <li key={t.name} className="border-t border-fb-line pt-6 lg:first:border-t-0 lg:first:pt-0">
                <Quote item={t} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Quote({ item: t, big }: { item: Testimonial; big?: boolean }) {
  return (
    <figure className="text-fb-fg">
      <blockquote className={big ? "font-fb-display text-3xl leading-tight font-bold text-balance sm:text-4xl" : "text-lg"}>
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4">
        <span className="font-semibold">{t.name}</span> <span className="block text-fb-muted">{t.role}</span>
      </figcaption>
    </figure>
  );
}
