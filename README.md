# Free Blocks

Eight page sections for React and Tailwind CSS 4: hero, features, stats, pricing, testimonials, questions, call to action, footer. Add one to a shadcn/ui project with one command. It takes on your colours, your heading font and your corners, in light and dark.

**[See them live](https://sports-academy-kit.whybeaplayer.workers.dev/free/)** · [Download as a zip](https://whybeaplayer.gumroad.com/l/free-blocks) · MIT licence

![The hero and features blocks in a new shadcn project, light and dark](pictures/your-colours.png)

## Add one

You need a project with [shadcn/ui](https://ui.shadcn.com/docs/installation) and Tailwind CSS 4.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/hero
```

```tsx
import { Hero } from "@/components/free-blocks/hero"

export default function Page() {
  return (
    <Hero
      title="Ride home tonight."
      lead="Leave it with us at nine, collect it at six."
      primary={{ label: "Book", href: "/book" }}
      secondary={{ label: "Prices", href: "#pricing" }}
    />
  )
}
```

Every text, link and list is a prop, with types. Until you pass your own, a block shows a made-up bicycle workshop.

All eight at once:

```bash
npx shadcn@latest add whybeaplayer/free-blocks/all
```

To see what a command would change before it does, add `--dry-run`.

## The blocks

### Hero

Headline, two buttons, your photo or the drawing. Use one on a page: it holds the main heading.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/hero
```

![Hero](pictures/hero.png)

### Features

Short points in a ruled list. No icons to choose.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/features
```

![Features](pictures/features.png)

### Stats

Four numbers on a band of colour.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/stats
```

![Stats](pictures/stats.png)

### Pricing

Plans by the month or the year. Set `currency="EUR"` and `locale="de-DE"`, or any other pair.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/pricing
```

![Pricing](pictures/pricing.png)

### Testimonials

One large quote, others beside it.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/testimonials
```

![Testimonials](pictures/testimonials.png)

### Questions

Questions and answers that open and close without JavaScript.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/faq
```

![Questions](pictures/faq.png)

### Call to action

The last word of a page, with two buttons.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/cta
```

![Call to action](pictures/cta.png)

### Footer

Name, links, legal line.

```bash
npx shadcn@latest add whybeaplayer/free-blocks/footer
```

![Footer](pictures/footer.png)

## Colours

A block adds twelve lines to your CSS file, all starting with `--color-fb-`, `--font-fb-` or `--radius-fb`. It changes none of yours.

| In a block | Your colour | To change it for these blocks only |
|---|---|---|
| Page | `--background` | `--fb-bg` |
| Quiet band | half of `--muted` | `--fb-tint` |
| Text | `--foreground` | `--fb-fg` |
| Quiet text | `--muted-foreground` | `--fb-muted` |
| Thin lines | `--border` | `--fb-line` |
| Main colour, text on it | `--primary`, `--primary-foreground` | `--fb-brand`, `--fb-brand-fg` |
| Second colour, text on it | `--secondary`, `--secondary-foreground` | `--fb-accent`, `--fb-accent-fg` |
| Keyboard focus | `--foreground` | `--fb-ring` |
| Heading font | `--font-heading`, or `--font-sans` | `--fb-font-display` |
| Button corners | `--radius` | `--fb-radius` |

Put your `--fb-...` values in `:root` and `.dark`. If your own colours are too close to each other, text on them will be hard to read here too, so check your pairs.

**Want the look in the pictures?** This adds the teal, the orange and the Besley heading font, for these blocks only:

```bash
npx shadcn@latest add whybeaplayer/free-blocks/workshop-look
```

## Before you publish

Replace the sample words. Numbers, plans and quotes must be true for your business.

## Tested

In a new Vite project and a new Next.js project made with shadcn 4.24: types, build, and every command above. In the Vite one, also axe-core in light and dark at 375 and 1280 px, and the keyboard. An automatic check finds only some problems, so test your own page too.

## Building for a sports academy or club?

The [Sports Academy Kit](https://whybeaplayer.gumroad.com/l/sports-academy-kit) ($49) has class times, prices, coaches and court booking, with two full pages.

## Licence

MIT, in [`LICENSE`](LICENSE). The workshop look installs the Besley font from the `@fontsource/besley` package. Besley is Copyright 2020 The Besley Project Authors, under the SIL Open Font License 1.1, in [`licences/OFL-besley.txt`](licences/OFL-besley.txt).
