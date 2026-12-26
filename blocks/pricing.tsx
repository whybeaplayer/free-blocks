"use client";

import { useState } from "react";
import { ButtonLink, Container, Heading, cx, focusRing } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type Plan = {
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
  /** Short note on a featured plan. Only say what is true. */
  badge?: string;
};

export type PricingProps = {
  title?: string;
  lead?: string;
  /** ISO 4217 code: "USD", "EUR", "INR"... */
  currency?: string;
  /** How numbers are written: "en-US", "de-DE"... */
  locale?: string;
  words?: { period: string; monthly: string; yearly: string; perMonth: string; perYear: string; free: string };
  plans?: Plan[];
};

export const defaultPlans: Plan[] = [
  { name: "Just looking", description: "For the bike that is mostly fine.", monthly: 0, yearly: 0, features: ["A free check, any time", "Air in both wheels", "An honest answer"], cta: { label: "Drop in", href: "#" } },
  { name: "Every day", description: "For the bike that takes you to work.", monthly: 12, yearly: 120, features: ["Two full services a year", "Punctures repaired free", "A loan bike while we work", "Parts at cost"], cta: { label: "Join", href: "#" }, featured: true, badge: "For people who ride daily" },
  { name: "The whole family", description: "For up to five bikes in one hallway.", monthly: 25, yearly: 250, features: ["Everything above, for each bike", "Children’s bikes resized free", "We pick up and bring back"], cta: { label: "Join", href: "#" } },
];

export function Pricing({
  title = "Look after it all year",
  lead = "One price, then stop thinking about it.",
  currency = "USD",
  locale = "en-US",
  words: w = { period: "Payment period", monthly: "Monthly", yearly: "Yearly", perMonth: "a month", perYear: "a year", free: "Free" },
  plans = defaultPlans,
}: PricingProps) {
  const [yearly, setYearly] = useState(false);
  const price = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", ...(Number.isInteger(n) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}) })
      .format(n)
      .replace(/[\u202f\u00a0]/g, " ");
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-fb-bg py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading id="pricing-title" title={title} lead={lead} />
          <div role="group" aria-label={w.period} className="flex gap-6">
            {[false, true].map((y) => (
              <button
                key={String(y)}
                type="button"
                aria-pressed={yearly === y}
                onClick={() => setYearly(y)}
                className={cx("min-h-11 border-b-4 px-1", yearly === y ? "border-fb-brand font-semibold text-fb-fg" : "border-transparent text-fb-muted hover:border-fb-line hover:text-fb-fg", focusRing)}
              >
                {y ? w.yearly : w.monthly}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-10 grid gap-px border-2 border-fb-fg bg-fb-fg lg:grid-cols-3">
          {plans.map((p) => {
            const amount = yearly ? p.yearly : p.monthly;
            return (
              <li key={p.name} className={cx("flex flex-col p-7", p.featured ? "bg-fb-accent text-fb-accent-fg" : "bg-fb-bg text-fb-fg")}>
                <h3 className="font-fb-display text-2xl font-bold">{p.name}</h3>
                <p className={cx("mt-1", !p.featured && "text-fb-muted")}>{p.description}</p>
                <p className="mt-7">
                  <span className="font-fb-display text-5xl font-bold">{amount === 0 ? w.free : price(amount)}</span>
                  {amount === 0 ? null : <span> {yearly ? w.perYear : w.perMonth}</span>}
                </p>
                <ul className="mt-6 mb-8 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="border-t border-current/20 pt-2">
                      {f}
                    </li>
                  ))}
                </ul>
                {p.featured && p.badge ? <p className="mb-3 font-semibold">{p.badge}</p> : null}
                <ButtonLink href={p.cta.href} look={p.featured ? "dark" : "outline"} className="mt-auto w-full">
                  {p.cta.label}
                  <span className="sr-only">: {p.name}</span>
                </ButtonLink>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
