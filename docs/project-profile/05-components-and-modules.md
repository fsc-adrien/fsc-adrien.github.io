# 05 — Components and Modules

There is no component framework; "components" here means recurring markup/JS/script units that show up across multiple pages. Each is documented with its responsibility, inputs/outputs, and source location.

## Recurring page chrome (duplicated per page, not shared at runtime)

| Component | Responsibility | Source pattern | Notes |
|---|---|---|---|
| Top `<head>` SEO block | Per-page title/description/keywords/OG/Twitter/canonical/favicons/CSS links | Every `.html` file's `<head>` | See [04-code-conventions.md](04-code-conventions.md) for the exact ordering convention |
| `sandwich-menu` / `nav-menu` | Primary site navigation (off-canvas menu with nested dropdowns) | e.g. [contact.html:59-...](../../contact.html) `<aside class="sandwich-menu">` | Same markup duplicated in every page; a nav change must be applied file-by-file |
| `navbar` | Top bar (logo, search trigger, menu trigger) | e.g. `index.html:292`, `about-us.html:162` | Same duplication caveat |
| Footer block | Address, contact links, social links, copyright | Repeated per page (`Unverified` exact line numbers per file, but structurally present everywhere) | |

## Blog subsystem

| Component | Responsibility | Source | Inputs/Outputs |
|---|---|---|---|
| `blog/blog-*.html` (37 posts + 3 redirect stubs) | One article per file: full head/SEO + JSON-LD `Article` (publisher/author linked to `#organization`) + `BreadcrumbList` + article body + byline + an `<aside class="post-related-services">` block ("How FSC Software can help", links to the matching service/solution pages and the Vietnam outsourcing pillar post) + tags | [blog/](../../blog/) | Byline links to [authors/nguyen-minh-duc.html](../../authors/nguyen-minh-duc.html) — the only author page that exists, referenced by every post (`Confirmed` via grep) |
| `blog/blogs.html` | Blog index/listing page | [blog/blogs.html](../../blog/blogs.html) | Links out to each post |
| Root `blog-*.html` + `blogs.html` | Redirect stubs for old URLs | [blog-ai-revolution.html](../../blog-ai-revolution.html) etc. | Meta-refresh + canonical pointing into `/blog/` |
| `templates/layout.hbs` | Intended master layout for generated blog pages | [templates/layout.hbs](../../templates/layout.hbs) | Expects `{{title}}, {{description}}, {{keywords}}, {{breadcrumb}}, {{date}}, {{tags}}, {{content}}, {{filename}}` — see `scripts/build.js` |
| `templates/_header.hbs`, `_footer.hbs`, `_page-header.hbs`, `_blog-content.hbs` | Partials registered into the layout | [templates/](../../templates/) | Registered via `Handlebars.registerPartial` in `scripts/build.js` |
| `scripts/build.js` (Node) / `scripts/build_blogs_final.py` (Python) | Extract metadata+content from existing blog HTML and re-render through the template | [scripts/build.js](../../scripts/build.js), [scripts/build_blogs_final.py](../../scripts/build_blogs_final.py) | **Broken**: both resolve `BLOG_DIR`/`TEMPLATE_DIR` relative to the script's own folder (`scripts/`), where no `blog-*.html` or `templates/` exist — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) |
| One-off scripts (`sync_blogs.py`, `standardize_blogs.py`, `fix_*.py`, `restore_blogs.py`, `restore_content_from_git.py`, `complete_sync.py`, `extract_blog_content.py`, `add_post_meta.py`, `analyze_blogs.py`, `clean_blogs.py`, `list_fixes.py`, `format_blogs.py`) | Historical, single-purpose repair/migration tools used across past sessions to fix malformed/minified blog HTML | [scripts/](../../scripts/) | Not part of any ongoing pipeline; treat as reference/archive unless a specific future task needs the same kind of bulk fix |

## Service / solution pages

| Component | Responsibility | Source | Notes |
|---|---|---|---|
| `service-software-development.html`, `service-ecommerce-solutions.html`, `service-it-consulting.html` | Flagship, fully custom-SEO'd service pages | root | Only these 3 + `index.html`/`faq.html`/`case-studies.html` have unique, non-template `<title>` tags (`Confirmed` via grep across all page titles) |
| `solutions/retail-ecommerce-enterprise.html`, `solutions/fintech-software-development.html`, `solutions/healthcare-it-outsourcing.html` | Vertical-specific landing pages | [solutions/](../../solutions/) | Cross-link each other and are linked from `index.html`; **not** linked from the main nav menu |
| `solutions01.html`–`solutions09.html` | Legacy generic Envato demo content | root | Still linked from the nav's "Solutions" dropdown; not FSC-specific |

## Contact form

| Component | Responsibility | Source | Inputs/Outputs |
|---|---|---|---|
| Contact form markup | Collects name/email/subject/message | `contact.html:281` `<form class="row" id="contact" name="contact" method="post">` | Submitted via JS, not a plain HTML `action=` |
| `js/contact.form.min.js` | AJAX submit handler | [js/contact.form.min.js](../../js/contact.form.min.js) | Posts to literal URL string `"php/process.php"` (`Confirmed` via grep) — **wrong path**, see [07-api-and-integrations.md](07-api-and-integrations.md) |
| `process.php` | Server-side validation + email dispatch | [process.php](../../process.php) | Input: POST `name,email,subject,message`. Output: JSON `{success, message}` or `{success, errors:[...]}`. Side effect: sends mail to `sales@fsc-software.com` via PHP `mail()`; writes `logs/php-errors.log` and `logs/rate_limit_*.txt` |

## Other interactive widgets (vendored, not custom)

| Widget | Library | Where used (Inferred from included CSS/JS, not exhaustively verified per page) |
|---|---|---|
| Carousels/sliders | Swiper | Homepage hero, testimonials |
| Lightbox galleries | Fancybox | Case studies/showcases, image galleries |
| Masonry/filterable grids | Isotope + imagesloaded | Clients, case studies, showcases |
| Animated counters | Odometer | Homepage stats section |
| Scroll animations | WOW.js + animate.css | Multiple pages |
| Parallax | jQuery Stellar | Homepage hero (per `git log` message "Update video hero banner" / "Slider updates") |
| Accordion | Bootstrap collapse | [faq.html](../../faq.html) |
| Timeline | custom `timeline.css`/`timeline.js` | Likely About/Mission-Vision history sections (`Inferred` — not line-verified) |

## Reusable functionality worth knowing about

- **None of the above is abstracted into a reusable template/partial for the live site.** "Reuse" today means copy-pasting an existing page and editing it — this is the actual, current pattern for adding a new page, not a documented ideal.
- The only genuine reuse mechanism in the repo is the Handlebars partial system in `templates/`, and it is not operable right now.

## SEO components (added 2026-12-18)

- **Shared organization entity**: every JSON-LD node for FSC Software (`Organization`, `ProfessionalService`, Article `author`/`publisher`, Service `provider`) carries `"@id": "https://fsc-software.com/#organization"`, so search engines and AI crawlers merge them into one entity. The homepage also has a `WebSite` node (`#website`). Keep the `@id` on any new schema that names FSC Software.
- **BreadcrumbList** JSON-LD on every real page (blog posts: Home → Blog → post).
- **Page FAQ**: the 3 `service-*.html` pages and the 3 `solutions/` pages have a visible `<section class="page-faq" id="faq">` before the tag row, mirrored one-to-one in a `FAQPage` JSON-LD block in `<head>`. When editing a question or answer, change both. Answers only restate facts published elsewhere on the site.
