# Final project evidence checklist

Statuses describe the evidence available in this repository; they do not imply a browser, validator, or Lighthouse audit was run.

| Requirement | File / evidence | Status | Notes |
|---|---|---|---|
| Three primary pages | `index.html`, `resorts.html`, `planning.html` | Implemented | `form.html` is an additional result page and is not in primary navigation. |
| Semantic HTML | All four HTML pages | Implemented; review pending | Landmarks, headings, lists, forms, buttons, and links use native semantics. |
| Responsive navigation | `scripts/navigation.js`, `styles/small.css`, `styles/larger.css` | Implemented; browser test pending | Small-screen menu exposes `aria-expanded`; wide layout is horizontal. |
| Wayfinding | Primary page navigation links | Implemented | Each primary page uses `aria-current="page"` and a distinct visual state. |
| Fetch API | `scripts/resorts.js`, `scripts/form.js` | Browser-tested | Both data consumers check `response.ok`; resort fetch success and a simulated 503 error were tested. |
| `async` / `await` | `scripts/resorts.js`, `scripts/form.js` | Implemented | Used for resort data loading. |
| `try` / `catch` | `scripts/resorts.js`, `scripts/form.js` | Implemented | Errors are logged and surfaced in-page. |
| 15+ dynamic items | `data/resorts.json`, `scripts/resorts.js` | Browser-tested | All 18 JSON records rendered as resort cards. |
| Four or more item properties | Resort card template in `scripts/resorts.js` | Implemented | Cards show name, location, region, altitude, approximate piste length, marked runs, and planning suitability. |
| Search and filters | `resorts.html`, `scripts/resorts.js` | Browser-tested | Search returned a single Sinaia result; experience filtering and longest-piste sorting worked. |
| Local storage | `scripts/storage.js`, `scripts/resorts.js` | Browser-tested | Saved IDs persisted after reload; duplicate prevention and removal are implemented. |
| Empty favorites state | `resorts.html`, `scripts/resorts.js` | Browser-tested | Empty message returned after removing the saved resort. |
| Accessible modal | `resorts.html`, `scripts/modal.js` | Browser-tested | Native dialog opened; close button received focus; Escape closed it and restored focus. |
| DOM manipulation and events | `scripts/main.js`, `scripts/navigation.js`, `scripts/resorts.js`, `scripts/form.js` | Implemented | Event listeners update navigation, filters, cards, and recommendation results. |
| Array methods | `scripts/resorts.js`, `scripts/form.js` | Implemented | Meaningful `map`, `filter`, `forEach`, `sort`, and `find` usage. |
| Template literals | `scripts/resorts.js`, `scripts/modal.js`, `scripts/form.js` | Implemented | Used for dynamic card and detail markup. |
| ES modules | Page script tags and `scripts/` | Implemented | `type="module"` scripts and explicit imports/exports. |
| HTML form and validation | `planning.html` | Browser-tested | Empty required fields blocked submission; valid preferences submitted without personal data. |
| Form result page | `form.html`, `scripts/form.js` | Browser-tested | Four submitted choices were shown and three scored resort matches rendered. |
| Unique SEO metadata | All four HTML pages | Implemented | Unique title and description, author, Open Graph metadata, favicon. |
| Optimized images | `images/ridge.svg`, `images/favicon.svg` | Implemented | Original local SVGs; no raster assets. Verify transfer size in DevTools. |
| Accessibility / contrast | HTML and CSS | Partially tested; WAVE not run | Visible focus styles, labels, status regions, reduced-motion handling, keyboard controls, and selected text-pair contrast checks. |
| Responsive widths | `styles/small.css`, `styles/larger.css` | Browser smoke-tested | No horizontal overflow at 320, 375, 768, 1024, 1200, and 1280 px; homepage and explorer were visually reviewed. |
| Page-transfer budget under 500 kB | Local assets and remote Google Fonts | Locally estimated; deployment check pending | All local web assets total about 88 kB; cold-cache deployed transfer should still be confirmed because Google Fonts are remote. |
| Attribution and data caveat | Footers, `planning.html#sources`, `readme.md` | Implemented; source verification pending | Artwork is original; numeric data is approximate. Verify operator URLs and figures. |
| Demonstration video | Every page footer | Student action required | Replace the visible placeholder with the student's actual 3–5 minute video URL. |
| HTML/CSS validation | HTML and CSS files | Not run | Run W3C HTML/CSS validation before final submission. |
| JavaScript console | Project scripts | Browser smoke-tested | Successful navigation, data, modal, storage, and form workflows had no page errors; review the deployed console. |
| WAVE and Lighthouse | Deployed site | Not run | Student should run accessibility and mobile/desktop Lighthouse audits. |
| GitHub Pages | Repository deployment | Student action required | Confirm paths, fetch behavior, and final deployed URL. |
| Site plan and wireframes | `site-plan.html` | Created; student review required | Includes the W05 site-plan sections and mobile/wide home-page wireframes; confirm course submission expectations. |
| Final Canvas submission | Course submission | Student action required | Submit the project and required evidence. |
