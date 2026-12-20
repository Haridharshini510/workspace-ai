# workspace.ai — landing page

A section-for-section rebuild of the Verseo reference (https://verseo.framer.website),
done at 1280px against the live page. Plain React + Tailwind v4, no Framer code and no
Framer assets.

## Replacing the words

Every user-visible string lives in one file:

    client/src/lib/landing-content.ts

It has three blocks, in this order:

1. **Short labels** — `brand`, `nav`, `hero`, `logoStrip`, `difference`, `features`,
   `useCases`, `howItWorks`, `results`, `examples`, `toolsStrip`, `testimonials`,
   `pricing`, `faq`, `cta`, `footer`. Nav items, buttons, eyebrows, headings, card
   titles, plan names, tags, FAQ questions.
2. **`longCopy`** — every body paragraph, feature line, quote, plan description, FAQ
   answer and the footer blurb, grouped in one object so the whole lot can be swapped
   in a single pass. Each entry is written to the same length and line count as the
   slot it fills; a `\n` in a string is a hard line break, placed where the design
   breaks that line.
3. **Data** — numbers, names, prices, roles, logo wordmarks, the contact email and the
   newsletter placeholder.

Nothing else needs touching to change the copy. Two strings are worth a look first
because they are inherited from the reference rather than true of this product:
`footer.builtWith` ("Built in Framer") and `footer.createdBy`.

## Running it

    cd client
    npm install
    npm run dev        # dev server
    npm run build      # type-check + production build
    npm run preview    # serve the production build

## Where things are

    client/src/pages/LandingPage.tsx          composes the page
    client/src/components/landing/            one component per section
      LandingNav.tsx        nav (fixed, 76px)
      HeroSection.tsx       eyebrow, headline, subcopy, buttons, prompt bar, product window
      MarqueeTicker.tsx     "Trusted by modern teams" logo marquee
      ProblemSection.tsx    three-column difference section
      FeaturesSection.tsx   four feature cards
      UseCasesSection.tsx   browser-chrome card, numbered entries 001-003
      ProcessSection.tsx    three steps + pinned panel, advances on scroll
      ResultsSection.tsx    two-panel results card
      ExamplesSection.tsx   three example cards
      ToolsSection.tsx      tools strip
      TestimonialsSection.tsx
      PricingSection.tsx    monthly/annual toggle, three plans
      FaqSection.tsx        two-column accordion, first row open
      CtaSection.tsx        closing call to action
      Footer.tsx            four-cell footer
      PixelGlyph.tsx / SectionHeading.tsx / LandingButton.tsx   shared pieces
    client/src/styles/tokens.css              colours, radii, grid size, container width
    client/src/styles/landing.css             frame, grid wash, marquees, sky
    client/src/lib/landing-content.ts         all copy
    client/public/sky-clouds.png              generated sky (see note below)

## Changes made outside the landing page

The repository did not type-check at the starting commit, which blocked `npm run build`.
These are the minimum fixes, none of which change behaviour:

- `src/api/calendar.ts` — `api.post` takes two arguments; the `daysAhead` value is now
  passed as a query string instead of a third config argument.
- `src/components/ui/ToastProvider.tsx` — the context now also exposes `showToast`
  (same function as `addToast`), which `use-gmail` and `use-calendar` already used.
- `src/components/commitments/CommitmentForm.tsx`,
  `src/components/workspace-items/WorkspaceItemForm.tsx` — the `Select` change handler
  casts the string back to the field's union type.
- `src/components/layout/UserMenu.tsx` — dropped an unused `User` import.
- `src/contexts/AuthContext.tsx` — `ReactNode` imported as a type.

Files deleted: `src/components/landing/HowItWorksSection.tsx` (superseded by
`ProcessSection.tsx`, which is the section the reference calls "how it works"). The
previous `HeroSection`, `ProblemSection`, `ProcessSection`, `CtaSection` and `Footer`
were replaced in place; `LandingNav` and `MarqueeTicker` were rewritten.

## One asset that is not the reference's

The reference's hero and how-it-works background is a photograph of clouds. That image
is theirs, so this build ships a generated sky instead
(`client/public/sky-clouds.png`, produced with a fractal-noise script). The gradient is
close — within about ten levels per channel at matching heights — but the cloud shapes
are not identical. Replace that one file if you want a different sky.
