# Verseo landing page implementation plan

The target is the [live Verseo site](https://verseo.framer.website/). Keep the existing React, TypeScript and Tailwind stack. Limit changes to the marketing experience and its public routes. Preserve login, the authenticated workspace, providers and API behavior.

Review the [side-by-side captures](./Verseo-comparison.html) alongside the [foreground reference measurements](./verseo-audit-data/foreground0.json) and [local measurements](./verseo-audit-data/motion1.json). Some earlier screenshots show an entrance in progress. Use those for composition only. Measurements below use CSS pixels at 1280 × 900 unless stated otherwise.

## Implementation and verification

[View the updated comparison](./Verseo-implementation.html) or [open the production preview](http://127.0.0.1:4173/). The first comparison linked above is the baseline before implementation.

- [x] Replaced the flat hero reconstruction and simplified card mockups with local artwork. [Asset inventory](./verseo-audit-data/sources.json). The mark is locally drawn. Steps two and three use the existing artwork.
- [x] Verified the desktop, tablet and phone headline, primary button and prompt offsets against the reference.
- [x] Applied the hero rise and stagger, checked the 18px hover label roll and verified the reduced-motion page load.
- [x] Restored continuous logo and integration rows, plus the Results icon rail.
- [x] Checked the sticky step label at y130, the forward sequence at 4200, 5000 and 5800px, and the first step on return to 3900px.
- [x] Tested the Founders selection, annual billing control, FAQ collapse, phone menu open and Escape dismissal.
- [x] Confirmed contact, privacy, terms and missing-page routes render. Tested the preview contact form with synthetic data. No live submission was made.
- [x] Confirmed login loads and unauthenticated /app redirects to login. Production build passes. Lint reports six existing errors and one warning outside the landing pages.
- [ ] Finish frame-level checks for ticker speed, hover easing, accordion height curves, dashboard entrance and mobile workflow. Check landscape and rapid resize.
- [ ] Replace legal template placeholders and configure submission destinations before publishing. The form handlers currently prevent transmission.

## Motion findings before implementation

| Interaction | Reference observation | Local behavior and planned change |
|---|---|---|
| Hero headline | Moves from y272 to y222 while opacity rises from 0.001 to 1. No blur on the moving wrapper. | Currently moves 20px with 3px blur. Use a 50px rise and fade on the headline group. |
| Headline, description, buttons | 800ms each with delays of 0, 100 and 200ms | Replace the shared 470ms reveal and 70, 140 and 210ms delays for these groups. Keep lower sections independently configurable. |
| Prompt and dashboard | Prompt has a 1000ms entrance. The dashboard changes perspective during entrance and measures about 956 × 320 once settled. Its size stays nearly constant over scroll positions 200–600. | Local window is flat at 984 × 350. Animate a perspective wrapper and match its final crop. Verify with fresh loads before adding any scroll-dependent tilt. |
| Primary button hover | Text rolls up about 17px inside a clipped line. Background transition is 300ms. | Replace the single static label and 250ms treatment with two visual lines, one accessible name and a reversible hover transition. Test pointer exit, focus and rapid re-entry. |
| Use cases | Selecting Founders changes the header and active row. Background transitions run for 400ms. | Local branches replace one another immediately. Keep stable row wrappers and animate geometry, artwork and text. Sample expansion separately from background color. |
| Workflow | Pinned step labels sit near y130, 340 and 550. Steps 1, 2 and 3 were active at scroll positions 4600, 5000 and 5800 respectively. Returning to 3900 restored step 1. | Local labels sit near y179, 391 and 603 and the first has already moved to y36 by scroll 5800. Correct pin offset, travel, state changes and reverse scrolling. |
| Pricing | Annual control measures 130 × 42 within a 268 × 50 track. A 200ms background transition was observed. | Inspect thumb movement and values independently. Local prices fade for 130ms and the initial render triggers this effect too. Remove any unmatched flash. |
| FAQ | Clicking the second column question expands the answer progressively to about 154px in the sampled wrapper. A 300ms background transition was observed. | Local grid expands over 450ms and text fades over 350ms. Match the sampled height curve, icon and sibling collapse separately. Never hard-code answer height. |

The timing values above identify specific properties. A background duration does not establish the duration of a layout animation. The scroll samples bracket step changes and are not production thresholds.

## 1. Establish repeatable reference states

- [ ] Capture fresh foreground loads at 390, 900, 1280 and 1440px wide. Wait for fonts, image decoding and stable bounds. Measure actual breakpoint changes by resizing around each transition.
- [ ] Record the entrance at 0, 100, 200, 400, 800, 1000 and 1600ms relative to animation start, plus the settled frame. Compare opacity, displacement, clipping and easing separately.
- [ ] Complete unmeasured motion checks before tuning those components. Record mobile menu open and close, anchor scrolling, card hover, both logo strips, Results counters, section reveals, footer and CTA. Check replay on upward scroll. Measure ticker displacement over two seconds and hover pause behavior.
- [x] Inventory logo, fonts, sky layers, dashboard, workflow art, previews, logos and avatars. Record source, crop, aspect ratio and availability. Flag missing assets explicitly. Use matching originals where available and document any substitutes.

## 2. Repair the responsive foundation

Files in `client/src` include `styles/tokens.css`, `styles/landing.css`, `components/landing/motion.tsx` and `SectionHeading.tsx`.

- [ ] Scope layout changes under the landing page. Keep the existing desktop Inter heading sizes of 60/66 and 48/52.8. Check actual weight and letter spacing after fonts load.
- [x] Fix the 1350px wrapper cap. At 1440px match 40px gutters and 1360px usable width. Preserve 1200px usable width at 1280px.
- [x] Split tablet and phone rules. At 900px use 40px gutters, 52/57.2 and 42/46.2 headings and side-by-side 142 × 48 buttons. At 390px use 42/46.2 and 34/37.4 headings and stacked buttons with a 6px gap.
- [x] Position the hero decoration layer and its five SVG children absolutely. Remove the accidental 200px layout contribution. Set intentional top spacing for each width so desktop remains aligned. Check mobile title near y149 and first button near y401.
- [ ] Separate motion eligibility from layout width. Check narrow-screen workflow behavior before changing the existing 1199px hook. Honor reduced motion in CSS and JavaScript.

## 3. Rebuild navigation and hero as one composition

- [ ] In `LandingNav.tsx`, `PixelGlyph.tsx` and `landing-content.ts`, match the mark, wordmark, text, link positions, mobile menu and the 76px desktop and roughly 63px phone headers.
- [ ] In `HeroSection.tsx`, center the paragraph, align line breaks and place the desktop buttons near y450. Recreate the fine grid, bright intersections, floating marks, cloud crop and foreground masking.
- [x] Expand the prompt from about 516px to 574px on desktop. Match the toolbar, patterned icons, active chip text, microphone, borders, shadow and phone crop.
- [ ] Replace the flat dashboard approximation with accurate artwork or a detailed layered recreation. Match entry and settled states independently. Apply the measured hero timing in `motion.tsx` and `landing.css`.
- [x] Implement shared rolling labels in `LandingButton.tsx` and reuse them only on matching actions. Check keyboard names and touch interaction.

## 4. Match the content sections in document order

| Components under `client/src/components/landing` | Implementation and review |
|---|---|
| MarqueeTicker, ProblemSection, FeaturesSection | Match logo art, masks, tile sizes, shadows and pixel shapes. Tune reveal order, loop speed and hover states from the recordings. |
| UseCasesSection | Match frame chrome, active row spacing, text wrapping and transitions. Test all three choices in both directions. |
| ProcessSection | Rebuild the sticky layout before adjusting transitions. Replace fixed 1800px travel and hard-coded fractions with measured progress relative to the section. Sample in smaller increments around each change. Cross-check step label, caption, artwork and cloud position together. Ensure all steps remain readable on phones. |
| ResultsSection | Align the two panels, counter values, icons and moving rail. Verify count start, duration, formatting and replay. Prevent final values flashing before counting. |
| ExamplesSection, ToolsSection | Match all three alternating preview images, borders and crops. Correct the overly strong sky behind the tools strip. Tune its logo loop separately. |
| TestimonialsSection, PricingSection | Match photos, card heights, shadows, feature lists and billing states. Verify the displayed amounts and transition in both directions. |
| FaqSection, CtaSection, Footer | Match both columns, default open answer, expanded spacing, closing grid, glyph placement, contact block, newsletter and footer links. Capture a settled footer before sign-off. |

After each section compare its height and the following heading. Resolve cumulative drift at its source. The prior comparison showed Results about 218px early, so remeasure after the workflow fix before touching lower margins.

## 5. Match content and public navigation

- [ ] Use Verseo branding and copy for the requested visual match in `lib/landing-content.ts`. Check the logo, page title, favicon, social previews and hard-coded text inside mockups too.
- [ ] Map Product to `#features` and fix the current `examples-2` identifier. Check Use Cases, Examples and Pricing anchors with the sticky header.
- [x] Inspect and implement the contact, privacy, terms and 404 views through `App.tsx` and `pages/`. Point the relevant hero, Results, pricing and closing actions to `/contact-us`. Match template and footer destinations. Keep external destinations configurable.
- [ ] Verify validation, success and error states with test data. Keep live submissions and third-party recipients disabled until a destination is configured. Distinguish hosting badges from site content.

## 6. Acceptance checks

- [ ] Compare at 390, 900, 1280 and 1440px plus intermediate widths, landscape and a short viewport. Check no overflow, clipped text or overlap.
- [ ] Proposed targets for stable elements are within 3px for key positions and dimensions, matching line breaks, and within 50ms for measured transition starts and finishes. Compare moving content at equivalent progress.
- [ ] Test fresh load, fast scrolling, reverse scrolling, resize during pinning, repeated toggles, keyboard focus, menu dismissal and reduced motion. Look for jumps, blank states and stuck panels.
- [x] Run `npm run build` and `npm run lint` from `client`. Compare against the existing nine errors and one warning. Smoke-test login and protected routing.
- [ ] Deliver refreshed side-by-side screenshots, motion comparisons and a list of any remaining asset or behavior differences.

## Dashboard and client logo transition
- [x] Rechecked the live site at scroll 511px with a 1265 × 665 viewport. The dashboard is 956 × 320 at y100 and logos start at y565. Matched the continuous sky, frosted frame and masked ticker. Checked 900px and 390px widths and rebuilt production. [Reference](verseo-audit-data/ref1265.png) and [local capture](verseo-audit-data/local1265.png).
