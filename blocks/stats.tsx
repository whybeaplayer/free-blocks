import { Container } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type Stat = { value: string; label: string };
export type StatsProps = { title?: string; stats?: Stat[] };

export function Stats({
  title = "The workshop in numbers",
  stats = [
    { value: "2", label: "days for a normal repair" },
    { value: "31", label: "bicycles on the wall today" },
    { value: "4", label: "mechanics with black fingers" },
    { value: "1", label: "shop dog, asleep" },
  ],
}: StatsProps) {
  return (
    <section aria-labelledby="stats-title" className="bg-fb-brand py-14 text-fb-brand-fg">
      <Container>
        <h2 id="stats-title" className="sr-only">
          {title}
        </h2>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1">{s.label}</dt>
              <dd className="font-fb-display text-6xl leading-none font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
