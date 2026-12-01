# WDD 231 Project Agent Instructions

## Scope

This file governs work inside the `project/` directory of the `semhaydn/wdd231` repository.

The project is an individual WDD 231 final website centered on Romanian skiing. The working site concept is **A Romanian Ski Guide**.

## Critical course constraint

The course materials explicitly state that AI tools should help the student understand what each section of the site plan needs and **should not write the site plan or create the wireframes**.

Therefore:

- Do not generate, complete, or submit the W05 site-plan prose on the student's behalf.
- Do not create the required black-and-white mobile or desktop wireframes.
- Do not disguise AI-generated site-plan content as student-authored work.
- You may inspect, explain, validate, and critique a site-plan draft supplied by the student.
- You may implement the website after the student's planning decisions are supplied.
- If the student asks for prohibited site-plan or wireframe generation, stop and explain the constraint rather than silently proceeding.

## Project goal

Build a professional, responsive, accessible three-page Romanian ski information website using only course-appropriate HTML, CSS, and JavaScript.

Planned pages:

1. `index.html` - Home
2. `resorts.html` - Ski Resorts
3. `planning.html` - Trip Planning

A form-processing/action page may exist if required by the assignment and does not count toward the three primary pages.

## Repository and file conventions

Use lowercase, meaningful names and hyphens where needed. Do not use spaces or special characters in filenames.

Use the course folder conventions:

- `styles/` for CSS
- `images/` for images
- `scripts/` for JavaScript
- `data/` for local JSON data when appropriate

Keep the project self-contained inside `project/`.

Do not modify unrelated WDD 231 assignments elsewhere in the repository.

## Technology restrictions

Use:

- Semantic HTML5
- Custom CSS
- Vanilla JavaScript
- Local JSON and/or a permitted external API
- ES modules

Do not use:

- Bootstrap
- Tailwind
- React
- Vue
- Angular
- jQuery
- Third-party UI frameworks
- Third-party JavaScript libraries

Use Google Fonts only if appropriate to the course requirements and performance budget.

## Design direction

The site should feel like a modern mountain/ski information guide, not a generic travel template.

Use the approved typography direction:

- Montserrat for headings/navigation
- Open Sans for body text

The color palette is intentionally delegated to the implementing agent. Before implementation:

1. Select a coherent minimum two-color palette.
2. Check foreground/background contrast.
3. Record the final values in the project's design documentation.
4. Use the same palette consistently across all three pages.
5. Avoid choosing colors merely because they look attractive. Accessibility and readability take priority.

## Required website architecture

All pages should share a consistent:

- Header
- Logo/brand treatment
- Responsive navigation
- Main content structure
- Footer
- Visual language
- Wayfinding treatment

Use semantic elements such as:

`header`, `nav`, `main`, `section`, `article`, `footer`, `form`, `button`, and appropriate headings.

Follow the course's responsive-navigation pattern: hamburger navigation on small screens and horizontal navigation on larger screens, with visible wayfinding and `aria-current="page"` where appropriate.

## Required project functionality

The implementation plan must satisfy the final-project requirements:

### Data integration

Use Fetch API to load a local JSON file or an appropriate external source.

The asynchronous operation must use `async/await` and `try/catch`.

The application must:

1. Request the data.
2. Check the response where appropriate.
3. Parse JSON when JSON is used.
4. Handle failures gracefully.
5. Dynamically render at least 15 data items.
6. Display at least four distinct data properties per item.

A local JSON file is preferred if it provides reliable, deterministic course-project behavior.

### JavaScript

Demonstrate:

- DOM selection
- DOM modification
- Event listeners
- Array methods such as `map`, `filter`, or `forEach`
- Template literals
- ES modules
- Responsive navigation behavior
- Modal interaction
- Form interaction
- Local storage

Do not write JavaScript inline in HTML.

### Local storage

Use `localStorage` for a meaningful user feature, such as saved/favorite ski resorts.

The feature must:

- Persist across page reloads.
- Handle an empty state.
- Avoid duplicate saved entries.
- Allow removal.
- Update the UI after changes.

### Modal

Provide at least one accessible modal dialog.

The modal should:

- Open from a clear user action.
- Display useful resort information.
- Have an obvious close control.
- Support keyboard interaction appropriately.
- Avoid trapping users in an unusable state.
- Return focus sensibly when practical.

### Form

Include a meaningful HTML form related to ski-trip planning or recommendations.

Use:

- Labels
- Appropriate input types
- Required fields where justified
- Clear validation
- Accessible error/status messaging

The submitted form data must be displayed on the form action page as required by the course. The form action page does not count toward the three primary pages.

## Performance requirements

Treat performance as a hard requirement, not an afterthought.

The course material states that images used in the class should be optimized and that the class image memory threshold is 125 kB or less per image.

For this project:

- Keep individual raster images at or below 125 kB whenever possible.
- Prefer appropriately sized images.
- Preserve intrinsic aspect ratios.
- Use `width` and `height` attributes.
- Use lazy loading for below-the-fold images.
- Avoid unnecessary external assets.
- Keep JavaScript modular and page-specific.
- Avoid excessive DOM generation.
- Avoid unused CSS.
- Test on a throttled mobile connection.
- Target the final project transfer budget of less than 500 kB from an empty cache as specified by the project instructions.

## Accessibility

Build accessibility into the implementation:

- Semantic HTML first.
- Logical heading hierarchy.
- Descriptive link text.
- Meaningful image alt text.
- Keyboard-accessible controls.
- Visible focus states.
- Accessible form labels and messages.
- Sufficient color contrast.
- Correct button/link semantics.
- ARIA only when native HTML is insufficient.
- Modal behavior that works with keyboard input.

Do not use color as the only way to communicate state.

## SEO and metadata

Every primary page needs:

- Distinct descriptive `<title>`
- Unique `meta[name="description"]`
- `meta[name="author"]`
- Appropriate Open Graph/social sharing metadata
- Favicon

Do not duplicate the same page title or description across pages.

## Images and attribution

Every image must have:

- Correct intrinsic dimensions
- Appropriate `alt` text
- Optimized file size
- Lazy loading when appropriate

Track the source and license/usage basis of externally sourced content.

If external content is used, provide the required Attributions link in the footer.

Do not silently copy protected images or text.

## Testing gate

Before considering the project complete, test:

1. HTML validity
2. CSS validity
3. Accessibility with WAVE
4. Lighthouse mobile
5. Lighthouse desktop
6. SEO
7. Best Practices
8. Color contrast
9. Responsive behavior at 320px and larger
10. Multiple browsers
11. JavaScript console
12. Navigation and wayfinding
13. Form submission/action page
14. Modal keyboard behavior
15. Local-storage persistence
16. Fetch failure behavior
17. Image dimensions and file sizes
18. Horizontal scrolling
19. Page-transfer size
20. Broken links/assets

Do not declare success based only on visual inspection.

## Video requirement

The final project requires a public 3–5 minute demonstration video showing:

- The student's face
- The student's screen
- The working project
- API/data integration
- The asynchronous `try` block

The final website footer must contain the video link on each page.

Do not fabricate the video or claim that a video exists when it does not.

## Agent workflow

Use this order:

### Phase 1 - Inspect

- Inspect the existing repository structure.
- Inspect only the files needed for the project.
- Do not modify unrelated assignments.
- Identify existing reusable patterns from the student's WDD 231 work without copying another student's work.

### Phase 2 - Plan implementation

- Confirm page responsibilities.
- Confirm data schema.
- Confirm JavaScript modules.
- Confirm responsive layout.
- Confirm accessibility strategy.
- Confirm performance strategy.
- Confirm attribution strategy.

Do not create the prohibited W05 site-plan prose or wireframes.

### Phase 3 - Build foundation

Create:

- Three HTML pages
- Shared header/navigation/footer
- CSS architecture
- JavaScript module structure
- Data directory
- Image directory
- Favicon

### Phase 4 - Build functionality

Implement incrementally:

1. Navigation
2. Responsive layout
3. Resort data loading
4. Resort cards
5. Filtering/sorting if useful
6. Modal
7. Local-storage favorites
8. Form
9. Form action display
10. Footer/video link
11. Metadata

### Phase 5 - Test

Run the full testing gate.

When a test fails:

1. Identify the root cause.
2. Fix the smallest appropriate component.
3. Retest.
4. Record unresolved issues instead of hiding them.

### Phase 6 - Final review

Compare the implementation against the final-project requirements line by line.

Produce a checklist with:

- Requirement
- Evidence/file
- Status
- Remaining issue

Never mark a requirement complete without evidence.

## Coding quality

Prefer simple, readable solutions.

Use:

- Descriptive variable/function names
- Small functions with clear responsibilities
- Reusable components/functions where appropriate
- Consistent indentation
- Minimal comments that explain intent rather than obvious syntax
- No dead code
- No duplicated CSS rules
- No unnecessary abstractions

Do not over-engineer a WDD 231 project.

## Important decision rule

When a design choice is ambiguous, choose the option that maximizes:

1. Assignment compliance
2. Accessibility
3. Maintainability
4. Performance
5. Simplicity
6. Visual quality

in that order.

If two choices are equally compliant, prefer the simpler implementation.
