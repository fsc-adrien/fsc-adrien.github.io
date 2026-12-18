# 13 — Known Issues and Technical Debt

All items below are `Confirmed` by direct code inspection unless marked otherwise. None of these have been fixed as part of producing this profile — documentation only, per the scope of this task.

## High priority (user-facing or deployment risk)

1. **Contact form is completely non-functional.**
   - [js/contact.form.min.js](../../js/contact.form.min.js) AJAX-posts to `"php/process.php"`.
   - The actual handler is at the repo root: [process.php](../../process.php) (no `php/` subfolder exists).
   - Even with the path fixed, **GitHub Pages cannot execute PHP** — the whole approach is incompatible with the current hosting target.
   - Impact: every lead submitted through [contact.html](../../contact.html) is silently lost.
   - Fix direction (for the user to decide, not pre-empted here): either move to a PHP-capable host, or replace with a static-compatible form backend (Formspree/Netlify Forms/etc.).

2. ~~**Two GitHub Actions workflows deploy to GitHub Pages on every push to `main`.**~~ **Resolved 2026-12-18**: `jekyll-gh-pages.yml` removed; `static.yml` now publishes a filtered `_site` (internal docs, `CLAUDE.md`, scripts, templates, SCSS, `process.php`, `.htaccess` were previously publicly reachable on the live domain). See [12-deployment.md](12-deployment.md).

3. **The blog build/templating pipeline is broken and has been since git commit `9d15d88`** ("Change alt name and move script py to script folder").
   - [scripts/build.js](../../scripts/build.js) and [scripts/build_blogs_final.py](../../scripts/build_blogs_final.py) both resolve `BLOG_DIR`/`TEMPLATE_DIR` relative to their own location (`scripts/`), but the real `blog-*.html` files live in [blog/](../../blog/) and the real `templates/` directory lives at the repo root.
   - [scripts/run_build.sh](../../scripts/run_build.sh) calls `python3 build_blogs_final.py` with no `scripts/` prefix after `cd`-ing to the repo root — also wrong.
   - Net effect: there is currently no working way to regenerate blog pages from the shared `templates/*.hbs` layout. All 39 posts are maintained by hand-editing HTML directly, which is exactly the duplication problem the templating system was built to avoid.
   - `package.json`'s `"main": "build.js"` / `"scripts": {"build": "node build.js"}` additionally point at a root-level `build.js` that **does not exist at all** (the real file is `scripts/build.js`) — a separate, compounding path error.

4. **`our-offices.html` shows 6 identical, unedited template map embeds** pointing to "Hard Rock Cafe," New York, instead of any real FSC Software office location. This is live, user-visible, incorrect content on a page whose entire purpose is to show office locations.

## Medium priority (content/IA inconsistency)

5. **Primary navigation links to generic, unbranded template demo pages** alongside real content: `solutions01.html`–`solutions09.html` (generic "Solutions" dropdown items, including at least one literal placeholder link `<a href="#">Testing Dropdown</a>`) and `news-sidebar-*.html`/`news-single-*.html` (generic "news" demo pages, unrelated to the real blog system in `blog/`). The genuinely FSC-specific vertical pages in [solutions/](../../solutions/) (fintech/healthcare/retail) are, conversely, **not** linked from the main nav at all — only from the homepage body.
6. **Most pages still carry the default, non-unique template `<title>`/meta copy** (*partially resolved 2026-12-18*: about-us, contact, career now have unique title/description/canonical; the junk `keywords` meta was removed everywhere; the remaining generic pages are the filler pages in item 18): `"FSC Software - Software Development | IT Consultant | E-commerce Solutions"` with keywords `"business, corporate, fscsoftware, corps, template, carousel, parallax, office, team"` (`Confirmed` via grep across all top-level pages). Only `index.html`, `faq.html`, `case-studies.html`, and the 3 `service-*.html` pages have been given unique, intent-matched SEO metadata. This likely undermines SEO performance for every other page (About, Team, Prices, Offices, Press, Clients, Careers, Contact, Services, Showcases, etc.).
7. **Only one author page exists** ([authors/nguyen-minh-duc.html](../../authors/nguyen-minh-duc.html)) and every one of the 39 blog posts attributes to that same author (`Confirmed` via grep) — `Unverified`/plausible that this doesn't reflect the real editorial team, but it is at least internally consistent.
8. **`scss/style.scss` is not wired to any build step.** `css/style.css.map` proves it was compiled by some external Sass tool at some point, but there is no Sass/Gulp/webpack config in this repo today. Editing the SCSS has zero effect on the live site; only editing `css/style.css` directly does. This makes the SCSS "source of truth" claim (implied by its presence and detailed table-of-contents comments) misleading unless/until a build step is reintroduced.
9. **No centralized design tokens.** Colors and font stacks are hardcoded, repeated literals throughout `scss/style.scss` rather than CSS custom properties or Sass variables — a rebrand or theme change requires find-and-replace across a 4,260-line file. See [08-ui-and-design-system.md](08-ui-and-design-system.md).
10. **Typography may be silently falling back.** `font-family: "Montserrat", serif` and `font-family: "Fjalla One", sans-serif` are used in `scss/style.scss`, but the single Google Fonts `@import` at the top of that file only loads `Playfair Display` and `Poppins`. `Unverified` whether those two fonts are loaded elsewhere; if not, text styled with them is silently rendering in a fallback serif/sans-serif font instead of the intended typeface.

18. **Several "corporate" pages are still unedited template filler, not just generic metadata** (`Confirmed` by reading their body copy, 2026-12-18): `team-members.html` (ten copies of "Peter Abramers"), `our-offices.html` (fake New York/Los Angeles/Boston/Kiev/Odessa/Lviv offices, all with the same Wisconsin address and a Ukrainian phone number), `press-releases.html` ("NEW YORK TIMES" headlines that are lorem-style placeholders), `showcases.html` ("REDWOOD INC", "MOUNTAIN INC" …), `prices.html` (basic/advanced/premium placeholders), `services.html` (only a "CLIENTS" heading), `clients.html` (placeholder logos), `mission-vision.html` (partly redwood/cone filler). These hurt trust/E-E-A-T and can read as false claims (e.g. press coverage). They are excluded from the sitemaps but still linked and indexable; replacing the content or `noindex`-ing/removing them is a business decision for the owner. See [docs/SEO-AEO-GEO-PLAN.md](../SEO-AEO-GEO-PLAN.md).

## Lower priority / housekeeping

11. ~~**`404-error.html` is not named `404.html`.**~~ **Resolved 2026-12-18**: renamed to `404.html` with `<base href="/">` and `noindex`.
12. **Empty/placeholder scripts left in the repo**: [scripts/rebuild_blogs_complete.py](../../scripts/rebuild_blogs_complete.py) and [scripts/verify_blogs_comprehensive.py](../../scripts/verify_blogs_comprehensive.py) are 0 bytes; [docs/BLOG_STANDARDIZATION_COMPLETE.md](../../docs/BLOG_STANDARDIZATION_COMPLETE.md) and [docs/STATUS_REPORT_FINAL.md](../../docs/STATUS_REPORT_FINAL.md) are also 0 bytes. Harmless, but dead weight.
13. **Large volume of one-off historical reports in `docs/`** (not this profile) — `00_START_HERE.md`, `ACTION_PLAN.md`, `DELIVERY_SUMMARY.md`, `FINAL_SUMMARY.md`, etc. — document point-in-time blog-fixing sessions rather than the current, durable state of the project. They are useful as history but should not be treated as current instructions; this `docs/project-profile/` tree is the intended durable reference going forward.
14. **No automated tests, linting, or formatting of any kind.** See [11-testing-and-debugging.md](11-testing-and-debugging.md) and [04-code-conventions.md](04-code-conventions.md).
15. **Wedding-invitation domain ambiguity.** `wedding.html`'s own Open Graph tags reference `https://phi-linh.xyz/`, not `fsc-software.com` (this repo's actual `CNAME`). `Unverified` whether the wedding page is meant to be live at `fsc-software.com/wedding.html` or is simply co-located in this repo during development for a separately-deployed domain. See [12-deployment.md](12-deployment.md).
16. **No analytics confirmed.** No `gtag`/analytics SDK was found in the pages inspected — `Unverified` across the full page set whether this is true everywhere or just where checked. Worth a definitive check if analytics is assumed to exist for marketing reporting purposes.
17. **Accessibility has not been audited.** Partial ARIA usage exists (FAQ accordion) but there's no consistent landmark-role, skip-link, or alt-text coverage verification across the site. See [08-ui-and-design-system.md](08-ui-and-design-system.md).

## Explicitly not fixed as part of this task

Per the scope of this documentation task, none of the above have been remediated — this file exists so a future session (or the user) can prioritize and fix them deliberately, with full context on cause and evidence, rather than rediscovering them from scratch.
