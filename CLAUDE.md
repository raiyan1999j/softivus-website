# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Softivus is a modern website built with **HTML, Tailwind CSS v4, and Webpack**. It's a multi-page portfolio/marketing site with pages for:
- Home (index.html)
- About (about.html)
- Services (services.html)
- Work/Portfolio (work.html, allwork.html, details.html)
- Resources (resources.html)
- Contact (contact.html)

The site features advanced animations using **GSAP** (GreenSock Animation Platform), including scroll-triggered effects, custom cursors, and smooth scrolling. It uses **Three.js** for 3D effects on certain pages.

## Build & Development Commands

```bash
# Start development server with hot reload
npm start

# Watch for new files and restart dev server (alternative to above)
npm run dev

# Build for production
npm run build

# Format code with Prettier
npm run format
```

The dev server runs on **port 5001** with hot module reloading enabled.

## Project Architecture

### Directory Structure
- **`src/`** — Source files
  - **`*.html`** — Page templates (e.g., index.html, about.html, contact.html)
  - **`partials/`** — Reusable HTML components (header.html, footer.html) included via custom tags like `<include-header />`
  - **`assets/`**
    - **`script/`** — JavaScript files
      - **`index.js`** — Main entry point; registers GSAP plugins, initializes global components (cursor, nav, HUD clock), handles page routing to page-specific modules
      - **`mainpage.js`, `about.js`, `services.js`, etc.** — Page-specific initialization functions exported as `initXxxPage(reducedMotion, smoother)`
      - **`additional.js`** — Shared data and utilities: exports `workData`, `industryData` arrays and helpers (`renderWorkCards`, `initAboutStats`, `renderIndustries`) used across multiple pages
      - **`suppress-errors.js`** — Suppresses ResizeObserver console noise from GSAP/Webpack dev server
      - **`hover-effect.umd.js`**, **`purecounter.js`** — Bundled third-party libraries
      - **`three.js`** — Large library for 3D graphics
    - **`css/`** — Stylesheets (one per page + index.css for global styles)
    - **`fonts/`** — Custom fonts (MangoGrotesque variants)
    - **`img/`** — Images organized by page
    - **`resources/`** — Other assets
- **`dist/`** — Build output (generated, not committed)
- **`webpack.config.js`** — Webpack configuration with multi-page setup

### Key Technologies

- **Webpack 5** — Bundles HTML, CSS, JS, fonts, images
- **Tailwind CSS v4** — Utility-first CSS framework (configured via PostCSS)
- **GSAP** — Animation library with ScrollTrigger, ScrollSmoother, ScrambleTextPlugin
- **Three.js** — 3D graphics (used selectively on certain pages)
- **Swiper** — Carousel/slider component
- **Lucide** — Icon library
- **Prettier** — Code formatter

### Build Process Details

1. **HTML Processing**: Webpack dynamically discovers all `.html` files in `src/` and generates HtmlWebpackPlugin instances for each
2. **CSS Pipeline**: CSS/SCSS → PostCSS (Tailwind + autoprefixer) → MiniCssExtractPlugin → single `assets/css/index.css` in dist
3. **JS Entry**: `src/assets/script/index.js` is the entry point; imports all page-specific modules and assets
4. **Partial Includes**: Custom `HtmlWebpackSimpleIncludePlugin` replaces tags like `<include-footer />` with actual partial HTML content
5. **File Watching**: `watch-new-files.js` monitors for new `.html` files in `src/` and `src/partials/` and restarts the server (needed because Webpack doesn't auto-detect new entry points)

## Global Components & Patterns

### Page Initialization
Each page has an init function in its JS file (e.g., `initMainPage()`) that is called from `index.js` based on the current page. Functions receive:
- `reducedMotion` — Boolean indicating if user prefers reduced motion (from `prefers-reduced-motion` media query)
- `smoother` — GSAP ScrollSmoother instance (for smooth scrolling), or `undefined` if motion is reduced

### Animations
- **Reveal animations** — Elements with class `.reveal` use IntersectionObserver to animate on scroll
- **Fade animations** — Elements with class `.tp_fade_anim` use ScrollTrigger with customizable attributes:
  - `data-delay` — Animation delay in seconds
  - `data-fade-from` — Direction: 'top', 'bottom', 'left', 'right'
  - `data-fade-offset` — Pixel offset for initial position
  - `data-y-end` / `data-x-end` — Final position offsets

### Custom Cursor
Visible only on pointer-capable devices. Uses elements with IDs `cD` (dot) and `cR` (ring). Grows on hover over interactive elements (links, buttons, `.feature-column`, `.svc-card`, `.svc-toggle`, `.foot-links a`).

### Navigation
- Active nav link is determined by comparing current page path to `href` attributes
- Mobile nav is a burger menu (ID: `burger`) that toggles element with ID `mobile-nav`
- Smooth scrolling to anchors (links starting with `#`) uses ScrollSmoother if available

### HUD Clock
Element with ID `coordTL` displays system time in format `SYS://SOFTIVUS.ENG.V8 [HH:MM:SS]` (updates every second).

## Common Development Tasks

### Adding a New Page
1. Create `src/xxxname.html` with header/footer partials: `<include-header />` and `<include-footer />`
2. Create `src/assets/script/xxxname.js` with export function:
   ```javascript
   export function initXxxnamePage(reducedMotion, smoother) {
     // Page-specific setup
   }
   ```
3. Add CSS file `src/assets/css/xxxname.css` (included in HTML via link tag)
4. Import and call the init function in `index.js`

### Adding Animations
- Use `.reveal` class for scroll-triggered fade animations (uses IntersectionObserver)
- Use `.tp_fade_anim` with data attributes for more control over fade direction/timing
- GSAP ScrollTrigger is pre-registered; use `ScrollTrigger.create()` for custom scroll effects
- Always check `reducedMotion` before animating; skip GSAP animations if true

### Adding Partials
- Create `.html` file in `src/partials/` (e.g., `src/partials/mynav.html`)
- Include in any page with: `<include-mynav />`
- Tag name is auto-generated from filename (mynav.html → `<include-mynav />`)
- Server must restart for new partials to be recognized (handled by watch-new-files.js)

## Code Style

- Formatted with **Prettier** (config: `.prettierrc` — 420 char print width, single quotes, semicolons, 2-space indent, trailing commas)
- CSS uses **Tailwind utilities** first, custom styles only when necessary
- JavaScript uses **ES6 modules** (`import`/`export`)
- Each page-specific module should be independent; avoid global state where possible
- Details and AllWork page initializations are wrapped in try-catch in `index.js` to handle async/dynamic data loading errors

## Environment & Deployment

- **`.env.local`** contains local config (not committed)
- **Vercel** deployment configured (`.vercel/project.json` exists)
- Build output goes to `dist/` (clean on each build)

