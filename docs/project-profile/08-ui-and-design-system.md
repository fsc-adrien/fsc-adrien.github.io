# 08 — UI and Design System

There is no formal design system (no documented tokens file, no Figma-to-code pipeline, no CSS custom-property palette). What follows is reconstructed directly from [scss/style.scss](../../scss/style.scss) and the compiled [css/style.css](../../css/style.css).

## Layout structure

- Built on **Bootstrap 4's 12-column grid** (`container`, `row`, `col-lg-*`) for page layout — confirmed by class usage throughout every page and the inclusion of `css/bootstrap.min.css`.
- Standard page skeleton: off-canvas `sandwich-menu` nav → fixed/top `navbar` → full-width hero/page-header section → main content in a `container` with `row`/`col-lg-*` → footer. Every page repeats this skeleton in full (no shared layout at build time — see [02-architecture.md](02-architecture.md)).
- Section-based composition: homepage and most content pages are built from stacked, independently-styled `<section>`/`<div>` blocks (e.g. "Featured Services", "Home Cases", "Testimonials", "Timeline" — named directly in the SCSS table of contents at the top of [scss/style.scss](../../scss/style.scss)).

## Design tokens

**None are centralized.** There is no `:root { --color-... }` block and no Sass `$variable` palette found in `scss/style.scss` — colors and font stacks are written as literal values inline, repeated wherever needed. Anyone changing the brand palette today has to find-and-replace hex values across the stylesheet rather than edit a single token. This is a real limitation to flag before doing any visual rebrand work — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).

## Colors (as observed, not a declared palette)

Most frequent literal values found in `scss/style.scss`:

- Neutrals: `#fff` (by far the most common), `#9aa0ae` / `#999` (muted grey text), `#c1c4ce` (light grey), `#eaebee` (light background), `#2f4f4f` (dark slate, used in a few `color:` rules), `#131314` / `#282f4a` (near-black / dark navy backgrounds).
- Accent-ish values appear scattered and inconsistent rather than one defined brand color: reds (`#f61c0d`, `#f34a38`, `#f1293c`), blues (`#0077b7`, `#475993`, `#76a9ea`), a green (`#2ca549`). **Do not assume any single one of these is "the" brand color** — `Unverified`/`Inferred` only; if a definitive brand color is needed, check the logo asset ([images/LOGO_FSC-17.png](../../images/) referenced in nav) or ask the stakeholder rather than guessing from CSS.

## Typography

- Fonts loaded via Google Fonts `@import` at the top of `scss/style.scss`:
  `Playfair Display` (400/700/700italic), `Poppins` (300/400/600/800).
- Body/heading font stacks observed: `"Poppins", sans-serif` and `"Montserrat", serif` and `"Fjalla One", sans-serif` used in different rules — `Montserrat`/`Fjalla One` are referenced as font-family values but **not** found in the Google Fonts `@import` line above, meaning they may fall back to the browser's default serif/sans-serif rather than actually loading those typefaces (`Unverified` — would need to check if another `@import`/`<link>` loads them elsewhere; not found in the files inspected).

## Responsive breakpoints

Only `max-width` breakpoints are used (mobile-last / desktop-first authoring), matching Bootstrap 4 conventions:

- `max-width: 1199px`
- `max-width: 991px`
- `max-width: 767px`

(found via `@media` queries in `scss/style.scss`; exact breakpoint content per rule is `Unverified` without reading each block, but these are the only three cutoffs used.)

## Shared UI components (vendored, not custom-built)

See [05-components-and-modules.md](05-components-and-modules.md) for the full list — Bootstrap components (navbar, accordion, grid), Swiper carousels, Fancybox lightboxes, Isotope filterable grids, Odometer counters, WOW.js scroll animations. No custom component library exists beyond page-specific SCSS sections.

## Interaction patterns

- **Off-canvas sandwich menu**: primary nav pattern on every page (hamburger icon opens a full nav panel with nested dropdowns, including some non-functional placeholder links — e.g. `<a href="#">Testing Dropdown</a>` in the Solutions dropdown markup, `Confirmed` leftover template content).
- **Scroll-triggered animation**: WOW.js classes (`wow fadeInUp`, etc. — `Inferred` exact class names, not individually verified per element) drive entrance animations as sections scroll into view.
- **Lazy map embeds**: Google Maps iframes use `data-src` instead of `src` (see [our-offices.html](../../our-offices.html)), implying a lazy-load script swaps the attribute on scroll/visibility — consistent with performance-conscious authoring, though all current embeds show the wrong (placeholder) location; see [09-business-logic.md](09-business-logic.md).
- **Client-side form validation**: via `jquery.validate.min.js` on the contact form before the (currently broken) AJAX submit.

## Accessibility conventions

No formal accessibility documentation or audit exists. Observed, partial accessibility support:
- `role="tablist"` / `role="tabpanel"` / `aria-labelledby` on the FAQ accordion ([faq.html](../../faq.html)).
- `alt` attributes present on at least some images (e.g. logo: `alt="FSC Software - white logo"`), but **not verified to be present/meaningful on all images** — treat full image-alt coverage as `Unknown` until audited.
- No skip-navigation link, no visible focus-state audit, no ARIA landmark roles (`<header>`/`<nav>`/`<main>`) consistently confirmed across pages — flag as an area for future accessibility review rather than an implemented practice.

## Content components added for SEO (2026-12-18)

Defined directly in `css/style.css` (not in `scss/`):

- `.post-single .post-related-services`: light grey (`#f5f6f8`) box with a 4px `#fdbf43` left border, heading, link list and a yellow `.related-cta` button. Used at the end of every blog post.
- `.page-faq` / `.faq-item`: plain, always-visible Q&A list (no accordion, so the answers are readable by crawlers and answer engines), separated from the article by a `#eaebee` top border.
- `.page-header h1` shares the `.page-header h2` banner style (Poppins 800, 54px, white), so pages can use a real H1 in the banner without a visual change.
