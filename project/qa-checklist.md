# Final project evidence checklist

Evidence updated after browser and validator checks against the current GitHub `main` baseline plus the uncommitted fixes in this workspace. The latest local patch has not been pushed.

| Requirement | File / evidence | Status | Notes |
|---|---|---|---|
| Three primary pages | `index.html`, `resorts.html`, `planning.html` | Implemented | `form.html` is an additional result page and is not in primary navigation. |
| Semantic HTML | All five HTML pages | Browser/validator verified | Nu HTML Checker reports zero errors and informational warnings on every page. 88 static internal links and fragments resolve. |
| Responsive navigation | `scripts/navigation.js`, `styles/small.css`, `styles/larger.css` | Browser-tested | Mobile menu opens, closes with Escape, and restores focus; tablet and desktop navigation is visible. |
| Wayfinding | Primary page navigation links | Implemented | Each primary page uses `aria-current="page"` and a distinct visual state. |
| Fetch API | `scripts/resorts.js`, `scripts/form.js` | Browser-tested | Both data consumers succeed with local JSON and show useful fallback messages for simulated HTTP 503 responses. |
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
| Unique SEO metadata | All five HTML pages | Implemented; locally verified | Each page has an absolute HTTPS `og:url` and the 1200×630 social image; the image loads in the browser. |
| Images | `images/` and `data/resorts.json` | Browser-tested | Homepage and planning hero artwork loads; all 18 resort-card image references load; the wireframe artwork is unchanged. |
| Accessibility / contrast | HTML and CSS | Axe/browser-tested | Axe reports zero violations on all five pages at 375, 768, 1024, and 1366 px. Explorer/result rust text and image-backed hero labels exceed AA; focus indicators use contrasting forest/snow colors. WAVE was not run. |
| Responsive widths | `styles/small.css`, `styles/larger.css` | Browser-tested | No horizontal overflow on all five pages at 320, 375, 768, 1024, and 1366 px; navigation, hero imagery, and focus states were visually checked. |
| Page-transfer budget under 500 kB | Local assets and remote Google Fonts | Not fully measured | Project files total about 170 kB; deployed per-page transfer and remote Google Fonts are not included in that figure. |
| Attribution and data caveat | Footers, `planning.html#sources`, `readme.md` | Implemented; source verification pending | Artwork is original; numeric data is approximate. Verify operator URLs and figures. |
| Demonstration video | Every page footer | Student action required | Replace the visible placeholder with the student's actual 3–5 minute video URL. |
| HTML/CSS validation | HTML and CSS files | Verified with limitations | Nu reports zero HTML errors; tinycss2 reports zero stylesheet parse errors. The W3C CSS validator returned HTTP 500, so its validation remains unverified. |
| JavaScript console | Project scripts | Browser-tested | Search, filters, sorting, favorites, dialog, navigation, and form workflows passed without unexpected page errors; simulated 503 errors were logged and handled. |
| WAVE and Lighthouse | Local browser | Partially verified | Axe-core 4.10.3 was run locally; WAVE was not run, and no Lighthouse CLI/DevTools audit runner was available. |
| GitHub Pages | Repository deployment | Pending publish | Latest local fixes are uncommitted and therefore are not yet on the live site. |
| Site plan and wireframes | `site-plan.html` | Created; student review required | Includes the W05 site-plan sections and mobile/wide home-page wireframes; confirm course submission expectations. |
| Final Canvas submission | Course submission | Student action required | Submit the project and required evidence. |
