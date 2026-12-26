import type { ReactNode } from "react";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

/** Joins class names, dropping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export type Link = { label: string; href: string };

export const focusRing = "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-fb-ring";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function ButtonLink({ href, children, look = "brand", className }: { href: string; children: ReactNode; look?: "brand" | "outline" | "accent" | "dark"; className?: string }) {
  return (
    <a
      href={href}
      className={cx(
        "inline-flex min-h-12 rounded-fb items-center justify-center px-6 py-2.5 text-center font-semibold transition-colors motion-reduce:transition-none",
        look === "brand" && "bg-fb-brand text-fb-brand-fg hover:bg-[color-mix(in_oklab,var(--color-fb-brand),var(--color-fb-fg)_20%)]",
        look === "accent" && "bg-fb-accent text-fb-accent-fg hover:bg-[color-mix(in_oklab,var(--color-fb-accent),white_25%)]",
        look === "dark" && "bg-fb-accent-fg text-fb-accent hover:bg-[color-mix(in_oklab,var(--color-fb-accent-fg),var(--color-fb-accent)_15%)]",
        look === "outline" && "border-2 border-current hover:bg-[color-mix(in_oklab,currentColor,transparent_90%)]",
        focusRing,
        className,
      )}
    >
      {children}
    </a>
  );
}

export function Heading({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="max-w-xl">
      <h2 id={id} className="font-fb-display text-3xl leading-[1.12] font-bold text-balance text-fb-fg sm:text-[2.6rem]">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lg text-pretty text-fb-muted">{lead}</p> : null}
    </div>
  );
}
