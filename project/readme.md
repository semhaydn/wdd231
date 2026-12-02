# A Romanian Ski Guide

A small, responsive resort explorer and trip-planning guide for Romanian ski areas. Built with semantic HTML, custom CSS, vanilla JavaScript modules, and a local JSON dataset.

## Run locally

From the repository root, start a local server:

```powershell
python -m http.server 8000 --directory project
```

Then open `http://localhost:8000/`. The resort explorer and recommendation result use Fetch API, so do not open the pages directly with `file://`.

## Project map

- `index.html` — overview and featured starting points
- `resorts.html` — searchable, filterable resort directory, details dialog, and saved shortlist
- `planning.html` — trip-planning guidance and recommendation form
- `form.html` — displays the submitted preferences and recommended resorts
- `data/resorts.json` — approximate resort reference data
- `scripts/` — shared navigation, data rendering, local storage, dialog, and recommendation modules
- `styles/` — normalize, mobile-first styles, and larger-screen layout

## Data and planning notes

Altitude, piste-length, and run-count figures are approximate reference values, not live operations or snow reports. Resort features and operator website links should be checked directly before travel. No personal information is collected by the recommendation form. Favorites are stored locally in the current browser.

Palette: forest `#142d2a`, warm snow `#f3f0e7`, rust `#dd8055`, and dark rust `#713e29`. Original SVG mountain and favicon artwork are included locally; the typefaces Montserrat and Open Sans load from Google Fonts.

Before submission, review `site-plan.html` against course submission expectations, add the student's demonstration-video URL to every site footer, verify external operator links and current resort facts, and test deployment on GitHub Pages.
