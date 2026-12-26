import { ButtonLink, type Link } from "./ui";

// Free Blocks. Copyright (c) 2026 Yogesh Biyani. MIT licence.

export type HeroProps = {
  title?: string;
  lead?: string;
  primary?: Link;
  secondary?: Link;
  /** Your photo. Without it, a drawing is shown. */
  image?: { src: string; alt: string; width: number; height: number };
};

export function Hero({
  title = "Your bicycle, back by Friday.",
  lead = "Drop it off before work. We find what squeaks, tell you the price, and fix it only when you say yes.",
  primary = { label: "Book a repair", href: "#pricing" },
  secondary = { label: "What we fix", href: "#features" },
  image,
}: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-fb-bg">
      <div className="mx-auto grid max-w-[96rem] lg:grid-cols-[1fr_1.05fr]">
        <div className="px-5 py-12 sm:px-8 sm:py-20 lg:py-28 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
          <h1 id="hero-title" className="font-fb-display text-[2.7rem] leading-[1.04] font-bold text-balance text-fb-fg sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-md text-lg text-pretty text-fb-muted sm:text-xl">{lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            <ButtonLink href={secondary.href} look="outline" className="text-fb-fg">
              {secondary.label}
            </ButtonLink>
          </div>
        </div>
        <div className="min-h-72 bg-fb-accent sm:min-h-96">
          {image ? <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-full w-full object-cover" /> : <Bicycle />}
        </div>
      </div>
    </section>
  );
}

/** A bicycle on the repair stand, front wheel off. */
function Bicycle() {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 12;
    const [x, y] = [Math.round(Math.cos(a) * 1040) / 10, Math.round(Math.sin(a) * 1040) / 10];
    return `M${-x} ${-y}L${x} ${y}`;
  }).join("");
  const wheel = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`}>
      <circle r="120" fill="none" className="stroke-fb-accent-fg" strokeWidth="15" />
      <circle r="106" fill="none" className="stroke-fb-brand-fg" strokeWidth="5" />
      <path d={spokes} className="stroke-fb-accent-fg" strokeWidth="1.6" />
      <circle r="11" className="fill-fb-accent-fg" />
    </g>
  );
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" className="block h-full w-full" aria-hidden="true">
      <path d="M0 540h800v80H0z" className="fill-fb-brand" />
      <path d="M330 545V120" className="stroke-fb-accent-fg" strokeWidth="16" />
      <path d="M250 548h160" className="stroke-fb-accent-fg" strokeWidth="18" strokeLinecap="round" />
      {wheel(200, 360)}
      <g transform="rotate(9 690 420)">{wheel(690, 420)}</g>
      <g fill="none" className="stroke-fb-brand" strokeWidth="17" strokeLinejoin="round" strokeLinecap="round">
        <path d="M200 360L318 190 372 372zM318 190L520 178M372 372L526 206" />
        <path d="M514 146l16 74" />
      </g>
      <path d="M530 220q10 60 46 118" fill="none" className="stroke-fb-accent-fg" strokeWidth="13" strokeLinecap="round" />
      <path d="M318 190l-14-46" className="stroke-fb-accent-fg" strokeWidth="11" />
      <path d="M252 136q46-16 98-4 8 16-22 16h-50q-22 0-26-12z" className="fill-fb-accent-fg" />
      <path d="M512 142l-6-34q34-16 66 0 22 14 8 40" fill="none" className="stroke-fb-accent-fg" strokeWidth="11" strokeLinecap="round" />
      <path d="M372 334H200M372 410L204 374" className="stroke-fb-accent-fg" strokeWidth="4" strokeDasharray="7 4" />
      <circle cx="372" cy="372" r="38" className="fill-fb-brand-fg stroke-fb-accent-fg" strokeWidth="7" />
      <circle cx="372" cy="372" r="8" className="fill-fb-accent-fg" />
      <path d="M372 372l44 76M372 372l-44-76" className="stroke-fb-accent-fg" strokeWidth="9" strokeLinecap="round" />
      <path d="M400 450h34M310 294h34" className="stroke-fb-accent-fg" strokeWidth="11" strokeLinecap="round" />
      <path d="M300 176h52v30h-52z" className="fill-fb-accent-fg" />
      <g transform="translate(520 512) rotate(-7)">
        <path d="M-70 -9H54" className="stroke-fb-accent-fg" strokeWidth="15" strokeLinecap="round" />
        <path d="M50 -28a22 22 0 1 0 0 38l-14-19z" className="fill-fb-accent-fg" />
      </g>
    </svg>
  );
}
