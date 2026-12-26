import { Container, cx, focusRing, type Link } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type FooterColumn = { title: string; links: Link[] };
export type FooterProps = { brand?: string; tagline?: string; columns?: FooterColumn[]; legal?: string };

export function Footer({
  brand = "Wonky Wheel Workshop",
  tagline = "Bicycle repairs, 8 Sample Street.",
  columns = [
    { title: "Workshop", links: [{ label: "What we fix", href: "#features" }, { label: "Prices", href: "#pricing" }] },
    { title: "Help", links: [{ label: "Questions", href: "#faq" }, { label: "Privacy", href: "#" }] },
  ],
  legal = "© Wonky Wheel Workshop. A made-up shop, for show.",
}: FooterProps) {
  return (
    <footer className="bg-fb-bg py-12 text-fb-fg">
      <Container>
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-fb-display text-2xl font-bold">{brand}</p>
            <p className="mt-2 text-fb-muted">{tagline}</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-semibold">{c.title}</h2>
              <ul className="mt-1">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={cx("inline-flex min-h-11 items-center text-fb-muted underline-offset-4 hover:text-fb-fg hover:underline", focusRing)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-10 border-t border-fb-line pt-5 text-sm text-fb-muted">{legal}</p>
      </Container>
    </footer>
  );
}
