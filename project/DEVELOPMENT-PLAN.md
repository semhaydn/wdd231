# A Romanian Ski Guide - Development Blueprint

> This is an implementation blueprint for the website project. It is not the student's W05 site-plan submission. The course materials state that AI tools should help the student understand the site-plan sections but should not write the plan or create the required wireframes. The student must complete those prohibited submission components personally.

## 1. Project identity

**Working site name:** A Romanian Ski Guide

**Primary subject:** Romanian ski resorts and practical ski-trip planning.

**Primary audience:**
- Skiers looking for Romanian resort information.
- Visitors comparing resorts before choosing where to ski.
- People planning a short ski trip and needing practical information.

**Core user problem:** Romanian ski information is often fragmented across resort pages, tourism pages, weather sources, and informal recommendations. The site should make comparison and initial trip planning easier.

## 2. Primary pages

### Page 1: index.html - Home

Purpose:

- Establish the site's identity.
- Explain what the guide provides.
- Give visitors immediate access to the resort directory.
- Highlight a small selection of useful resort information.
- Direct visitors toward trip-planning resources.

Suggested functional content:

- Hero/introduction
- Short explanation of Romanian skiing
- Featured resorts
- Quick comparison indicators
- Call-to-action to browse resorts
- Call-to-action to plan a trip

### Page 2: resorts.html - Ski Resorts

Purpose:

- Main data-driven page.
- Load resort data dynamically.
- Present at least 15 resorts.
- Allow visitors to inspect individual resorts.
- Provide useful comparison/filtering behavior.

Each resort item should expose at least four properties.

Recommended data model:

- id
- name
- county/region
- location
- altitude
- pisteLength
- slopeCount or slopeBreakdown
- difficulty
- description
- image
- website

The exact schema can be simplified if the implementing agent finds a cleaner structure.

Recommended interaction:

- Search or filter controls
- Dynamically generated resort cards
- Details button
- Accessible modal
- Favorite/save control
- Favorite state stored in localStorage

### Page 3: planning.html - Trip Planning

Purpose:

- Turn resort information into practical planning help.
- Explain what visitors should consider before travelling.
- Provide a recommendation/contact form.
- Demonstrate form handling.

Suggested sections:

- Choosing a resort
- When to go
- What to check before travelling
- Equipment/packing considerations
- Transport/accommodation considerations
- Recommendation form

## 3. Data strategy

Preferred approach: local JSON.

Reason:

- Deterministic behavior.
- No API key.
- No third-party service outage risk.
- Easy to demonstrate Fetch API.
- Easy to guarantee at least 15 records.
- Better control over page-transfer size.

Suggested file:

`data/resorts.json`

Minimum target:

- 15+ complete resort objects.
- At least four meaningful properties per object.
- Optimized image references.
- Consistent property names.

The implementing agent should validate the JSON before integrating it.

## 4. Async JavaScript architecture

Suggested module structure:

`scripts/main.js`
- Shared page initialization.
- Imports shared modules as necessary.

`scripts/navigation.js`
- Hamburger menu.
- aria-expanded.
- Open/close behavior.
- Wayfinding support where dynamic behavior is needed.

`scripts/resorts.js`
- Fetch resort JSON.
- try/catch error handling.
- Parse JSON.
- Render resort cards.
- Filtering/search.
- Modal interaction.

`scripts/storage.js`
- Read favorites.
- Write favorites.
- Remove favorites.
- Prevent duplicates.

`scripts/modal.js`
- Open/close modal.
- Populate modal content.
- Keyboard behavior.
- Focus handling.

`scripts/form.js`
- Form behavior.
- Validation/supporting interaction.
- Form action page behavior if needed.

Use ES modules rather than one oversized script.

The exact module breakdown may be adjusted if the implementing agent can produce a simpler architecture without losing clarity.

## 5. Fetch requirement

The resort page must visibly depend on fetched data.

Required flow:

1. Page loads.
2. JavaScript selects the resort container.
3. JavaScript fetches `data/resorts.json`.
4. The response is checked.
5. JSON is parsed.
6. At least 15 records are processed.
7. Resort cards are generated dynamically.
8. Errors are caught and displayed to the user.

The final implementation must contain a real asynchronous `try/catch` block. Do not fake the requirement with hard-coded HTML cards.

## 6. Dynamic card strategy

Each generated card should contain:

- Resort name
- Location
- Altitude
- Piste/slope information
- Difficulty or another meaningful property
- Image
- Details button
- Favorite/save control where appropriate

Use template literals for generated markup.

Use an array method such as:

- `map()` for rendering
- `filter()` for search/filter behavior
- `forEach()` for event/data processing

The implementation should make the array-method requirement obvious in the code.

## 7. Local-storage feature

Recommended feature: Favorite resorts.

Behavior:

- User selects a favorite.
- Resort ID is stored.
- Reloading the page preserves the favorite.
- User can remove a favorite.
- UI indicates favorite state.
- Empty favorites state is handled.
- Duplicate IDs are prevented.

Do not store the entire resort dataset in localStorage. Store only the minimum useful state, such as IDs.

## 8. Modal design

Use the native `<dialog>` element if it produces a clean, accessible implementation.

Modal content can include:

- Resort name
- Location
- Altitude
- Piste information
- Difficulty
- Description
- Official link

The modal must have:

- Clear close button
- Keyboard support
- Accessible naming
- No inaccessible interaction state

## 9. Form design

Recommended purpose:

"Help me choose a Romanian ski resort"

Potential fields:

- Name
- Email
- Experience level
- Preferred region
- Preferred trip type
- Approximate trip length
- Additional preferences

Avoid collecting unnecessary personal information.

Use native HTML validation first.

The action/result page must display the submitted data as required by the course.

## 10. Responsive design

Use a mobile-first approach.

At minimum:

### Small screens

- Single-column content where appropriate.
- Hamburger navigation.
- Comfortable touch targets.
- No horizontal scrolling.
- Readable typography.
- Cards that fit narrow screens.

### Wider screens

- Horizontal navigation.
- Multi-column resort cards.
- More efficient content grouping.
- Grid/flex layouts.
- Wider modal/content presentation.

The course materials emphasize responsive behavior, accessibility, and avoiding horizontal scrolling between 320px and 1200px. fileciteturn1file4

Do not build the entire site as a single-column layout at every width.

## 11. Navigation and wayfinding

Follow the course navigation principles:

- Semantic `nav`
- Unordered list for navigation links
- Hamburger on small screens
- Horizontal navigation on larger screens
- Current page visually differentiated
- `aria-current="page"` for the current link

The supplied course material specifically describes this navigation structure and wayfinding approach. fileciteturn1file2turn1file9

## 12. Visual system

Approved typography direction:

- Montserrat: headings/navigation
- Open Sans: body

Color palette (implemented):

- Forest `#142d2a` for navigation, hero panels, and primary actions.
- Warm snow `#f3f0e7` and paper `#fbfaf6` for readable light surfaces.
- Rust `#dd8055` for accent actions and markers; dark rust `#713e29` for text on light surfaces.
- Moss `#718e7c` and muted ink `#5d6b63` for supporting detail.

The palette prioritizes dark/light contrast and uses rust with text labels rather than as the only state indicator. Contrast still requires a final independent accessibility audit.

## 13. Image strategy

Use original lightweight SVG artwork rather than filling every card with large photographs.

Rules:

- Optimize all images.
- Keep each image at or below the course's 125 kB class threshold where practical.
- Preserve aspect ratio.
- Provide intrinsic width/height.
- Lazy-load non-critical images.
- Use meaningful alt text.
- Avoid decorative images with unnecessary alt text.
- `images/ridge.svg` is original decorative mountain artwork; the favicon is also a local SVG.
- Resort cards reuse the small illustration as decoration rather than implying a verified photograph of each individual resort.

The supplied course context explicitly states the 125 kB per-image threshold and requires optimized images. fileciteturn1file4

## 14. SEO metadata

Each primary page should have:

- Unique title
- Unique meta description
- Author metadata
- Open Graph metadata
- Favicon

Example title strategy, not final copy:

- Home: A Romanian Ski Guide | Romanian Ski Resorts
- Resorts: Romanian Ski Resorts | A Romanian Ski Guide
- Planning: Ski Trip Planning in Romania | A Romanian Ski Guide

The implementing agent should write final metadata based on the actual page content.

## 15. Footer

Consistent footer across pages should include:

- Site identity
- Relevant navigation links
- Copyright/year where required
- Attribution link when external content is used
- Final project demonstration video link

The course context also establishes dynamic footer information as part of the site's JavaScript practice. fileciteturn1file8turn2file4

## 16. Favicon and assets

Create or select a simple ski/mountain favicon.

Keep assets inside the project directory.

Suggested structure:

project/
- index.html
- resorts.html
- planning.html
- form.html or equivalent action page
- AGENTS.md
- DEVELOPMENT-PLAN.md
- images/
- styles/
- scripts/
- data/

The site should not modify unrelated root-level course files.

## 17. CSS architecture

A practical structure:

- `styles/base.css`
- `styles/small.css`
- `styles/larger.css`

The course context uses a small-screen stylesheet followed by a larger stylesheet with a media query. fileciteturn2file9

Possible organization:

### base.css

- Reset/base rules
- Typography
- Variables
- Global elements
- Accessibility utilities

### small.css

- Mobile layout
- Hamburger navigation
- Cards
- Forms
- Modal
- Footer

### larger.css

- Media query
- Horizontal navigation
- Multi-column grids
- Larger spacing
- Desktop layout refinements

Avoid duplicating rules unnecessarily.

## 18. Accessibility checklist

Before completion verify:

- One clear h1 per primary page.
- Heading hierarchy is logical.
- Links describe destinations.
- Buttons describe actions.
- Images have appropriate alt text.
- Form controls have labels.
- Focus is visible.
- Navigation works by keyboard.
- Modal works by keyboard.
- Color contrast passes.
- No information depends only on color.
- Error/status messages are understandable.
- Mobile content remains usable at 320px.

## 19. Performance checklist

Target:

- <500 kB page transfer from empty cache as required by the final project.
- Images optimized.
- Lazy loading where appropriate.
- Minimal external requests.
- Minimal JavaScript.
- No unnecessary libraries.
- No unused CSS.
- Avoid huge background images.
- Avoid loading resort images before they are needed.
- Keep JSON compact.

Do not sacrifice accessibility or required functionality merely to achieve a superficial Lighthouse score.

## 20. Testing sequence

### HTML

Validate every page.

### CSS

Validate every stylesheet.

### Accessibility

Run WAVE.

### Lighthouse

Run mobile and desktop audits for:

- Performance
- Accessibility
- Best Practices
- SEO

### Browser testing

Test at minimum in:

- Chromium-based browser
- Firefox if available

### Responsive testing

Test:

- 320px
- 375px
- 768px
- 1024px
- 1200px+

### Functional testing

Verify:

- Navigation
- Wayfinding
- Fetch
- Error handling
- 15+ resort records
- Four+ properties per record
- Modal
- localStorage
- Form validation
- Form action/result page
- External links
- Video link
- Attribution link
- Favicon

## 21. Final-project evidence matrix

Before submission, produce a private development checklist like:

| Requirement | Evidence | Status |
|---|---|---|
| Three primary pages | index.html, resorts.html, planning.html | Verify |
| Fetch API | resorts.js | Verify |
| Async try/catch | resorts.js | Verify |
| 15+ dynamic items | resorts.json + rendering code | Verify |
| 4+ properties | resort card template | Verify |
| localStorage | storage.js | Verify |
| Modal | dialog/modal module | Verify |
| DOM manipulation | JavaScript modules | Verify |
| Event listeners | navigation/resorts/form | Verify |
| Array method | map/filter/forEach | Verify |
| Template literals | card/modal rendering | Verify |
| ES modules | import/export | Verify |
| HTML form | planning.html | Verify |
| Form action page | form-result page | Verify |
| Responsive navigation | navigation.js + CSS | Verify |
| Wayfinding | aria-current + visual state | Verify |
| Accessibility | WAVE/Lighthouse | Verify |
| SEO | metadata + Lighthouse | Verify |
| Optimized images | image audit | Verify |
| <500 kB target | DevTools/network | Verify |
| Attribution | footer | Verify |
| Video | footer on all pages | Verify |

## 22. Agent execution rule

Do not attempt to complete everything in one uncontrolled pass.

Build in small stages and verify after each stage.

Preferred sequence:

1. Inspect repository.
2. Create project folder and basic structure.
3. Create HTML skeletons.
4. Implement shared responsive navigation.
5. Implement base/mobile CSS.
6. Implement desktop CSS.
7. Add resort JSON.
8. Implement Fetch and dynamic rendering.
9. Add filtering.
10. Add modal.
11. Add localStorage favorites.
12. Add form.
13. Add result/action page.
14. Add metadata/favicon/attributions.
15. Optimize assets.
16. Test.
17. Fix.
18. Retest.
19. Produce final evidence matrix.

## 23. Hard stop conditions

Stop and ask the student before making a decision if:

- The requested change would modify an unrelated assignment.
- A required course rule is unclear.
- The student has not supplied required personal information for the form.
- A required external resource cannot be used legally or reliably.
- A design choice would materially change the approved project scope.
- The implementation would require a prohibited framework/library.
- The request asks the agent to create the prohibited W05 wireframe or submit-ready site-plan content.

Otherwise, make reasonable implementation decisions and document them.

## 24. Implemented architecture snapshot

- The three primary pages are `index.html`, `resorts.html`, and `planning.html`; `form.html` displays the planning form result and is not in the primary navigation.
- `data/resorts.json` is fetched by the resort explorer and the result page. Figures are approximate planning references and are not live operational data.
- `scripts/navigation.js` handles the responsive menu; `scripts/resorts.js`, `scripts/storage.js`, and `scripts/modal.js` handle the explorer; `scripts/form.js` scores and displays submitted preferences; `scripts/main.js` handles shared footer dates.
- `styles/normalize.css`, `styles/small.css`, and `styles/larger.css` contain the reset, mobile-first system, and larger-screen rules.
- The design avoids third-party runtime libraries and raster photos. Google Fonts are the only remote visual dependency.
- Serve the folder over HTTP for JSON fetch support; direct `file://` previews do not support the required fetch workflow.
