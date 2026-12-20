const fs=require('fs')
let file='VERSEO-PLAN.md'
let s=fs.readFileSync(file,'utf8')
let checked=['Inventory logo','Fix the 1350px','Split tablet','Position the hero','Expand the prompt','Implement shared rolling','Inspect and implement','Run `npm run build`']
for(let start of checked)s=s.replace('- [ ] '+start,'- [x] '+start)
s=s.replace('## Motion findings',`## Implementation and verification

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

## Motion findings before implementation`)
fs.writeFileSync(file,s)
