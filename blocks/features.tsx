import { Container, Heading } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type Feature = { title: string; body: string };
export type FeaturesProps = { title?: string; lead?: string; features?: Feature[] };

export const defaultFeatures: Feature[] = [
  { title: "Brakes that bite", body: "New pads, fresh cables, and a test ride down the hill behind the shop." },
  { title: "Gears that change", body: "Cleaned, set, and lined up so they stop skipping on the climb." },
  { title: "Wheels that run true", body: "The wobble comes from one or two loose spokes. We find them." },
  { title: "Punctures while you wait", body: "Ten minutes, one coffee, back on the road." },
  { title: "Children’s bicycles", body: "Seats up, wheels on, bells that ring. We grow the bike with the child." },
  { title: "Honest advice", body: "If it costs more to mend than it is worth, we say so." },
];

/** Six short points in a ruled list. No icons to choose, no boxes to fill. */
export function Features({ title = "What we fix", lead = "Most of it the same week. Some of it while you stand there.", features = defaultFeatures }: FeaturesProps) {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-fb-bg py-16 sm:py-24">
      <Container>
        <Heading id="features-title" title={title} lead={lead} />
        <ul className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="border-t-2 border-fb-fg pt-4 pb-10">
              <h3 className="text-xl font-semibold text-fb-fg">{f.title}</h3>
              <p className="mt-2 text-fb-muted">{f.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
