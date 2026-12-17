# 02 — Architecture

## Overall architecture

This is a **static, server-less, multi-page website**. There is no application server, no API layer, no database, and (with one broken exception) no server-side rendering. Every `.html` file is a complete, independent document: head, inline/linked CSS, full header/nav markup, page body, full footer markup, and script tags are all duplicated in every file rather than assembled from shared includes at request time. This is typical of static HTML business templates (confirmed by the Envato-style boilerplate comments and consistent class names like `navbar`, `sandwich-menu`, `page-header`).

```mermaid
flowchart TD
    subgraph Browser
        A[Static HTML page] --> B[css/*.min.css + css/style.css]
        A --> C[js/*.min.js + js/scripts.js]
        A -- AJAX via jquery.form.min.js --> D[php/process.php?]
    end
    D -. "path mismatch: file is at /process.php, PHP unsupported on GH Pages" .-> E((Non-functional))
    F[GitHub Pages: fsc-software.com] --> A
```

## Application "layers"

There are no runtime layers in the traditional sense. The closest analogue to layers is **authoring-time structure**:

1. **Page layer** — the ~90 standalone HTML documents (the actual deployed artifacts).
2. **Shared asset layer** — `css/`, `js/`, `fonts/`, `images/`, `ico/`, `videos/` — static assets linked by relative path from every page.
3. **Authoring/build layer (partially dead)** — [templates/*.hbs](../../templates/) + [scripts/build.js](../../scripts/build.js) / [scripts/build_blogs_final.py](../../scripts/build_blogs_final.py), meant to regenerate the 39 `blog-*.html` pages from a shared layout so header/footer edits don't require touching 39 files. **Currently non-functional** (see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md)); blog pages today are edited directly, each HTML file carrying its own full copy of the header/footer markup.
4. **Contact-form backend (broken)** — [process.php](../../process.php), reachable only on a PHP-capable host, not on the current GitHub Pages deployment.

## Main modules and responsibilities

| Module / directory | Responsibility | Notes |
|---|---|---|
| Root-level corporate `.html` pages | One page = one URL = one self-contained document (About, Services, Careers, FAQ, Case Studies, Contact, etc.) | No shared runtime layout |
| [blog/](../../blog/) | 39 blog post pages + [blog/blogs.html](../../blog/blogs.html) listing page | Same self-contained-page pattern; was intended to be templated, is now hand-maintained |
| [authors/](../../authors/) | Author bio page(s) referenced from blog posts | Only one author page exists ([nguyen-minh-duc.html](../../authors/nguyen-minh-duc.html)) and is the only one referenced by any blog post (`Confirmed` via grep across `blog/*.html`) |
| [solutions/](../../solutions/) | 3 vertical-specific landing pages (FinTech, Healthcare, Retail/E-commerce) | Linked from the homepage content, **not** from the main nav menu |
| `solutions01.html`–`solutions09.html` (root) | Generic, unbranded Envato template demo pages | Still linked from the primary nav-menu "Solutions" dropdown; not FSC-specific content |
| `news-sidebar-*.html`, `news-single-*.html` (root) | Generic Envato "news" demo pages | Still linked from nav; unrelated to the real blog system in `blog/` |
| Root `blog-*.html` stub files | Meta-refresh redirect shims (`<meta http-equiv="refresh" ...>`) pointing old URLs at `/blog/blog-*.html` | Exist for SEO/backward-compatibility after blog content moved into `blog/` (git commit `9d15d88`) |
| [css/](../../css/), [scss/](../../scss/) | Visual styling | `scss/` is source-of-truth in intent but not wired to any build step currently in the repo |
| [js/](../../js/) | Vendored interaction libraries + [scripts.js](../../js/scripts.js) site glue | No bundling; loaded as plain `<script>` tags per page |
| [templates/](../../templates/) + [scripts/](../../scripts/) | Intended blog-templating/build pipeline + many one-off content-migration scripts | Broken paths; effectively legacy tooling (see [10-build-and-run.md](10-build-and-run.md)) |
| [process.php](../../process.php) | Contact form email handler | Unreachable in production (wrong client path + GitHub Pages can't execute PHP) |
| [.htaccess](../../.htaccess) | Apache config: gzip, caching, HTTPS redirect, legacy blog-URL rewrites, security headers | **Has no effect on GitHub Pages**, which ignores `.htaccess` entirely — only relevant if/when rehosted on Apache |
| [.github/workflows/](../../.github/workflows/) | CI/CD: deploy to GitHub Pages | Two workflows both trigger on push to `main` (see [12-deployment.md](12-deployment.md)) |
| [docs/](../../docs/) (root, not this profile) | Legacy, session-specific status reports from prior blog-standardization work | Historical; superseded as the source of truth by this `docs/project-profile/` |
| `wedding.html`, `config.js` (root), wedding-specific parts of `assets/` | Unrelated personal wedding invitation page | Separate project sharing this repo/deployment — see [00-project-overview.md](00-project-overview.md) |
| [wedding-invitation/](../../wedding-invitation/) | Full, independent source of the wedding invitation project | Has its own README/config/Apps Script backend; out of scope here |
| [wedding/](../../wedding/) | Illustrated wedding invitation page, served at `/wedding/` | Standalone: has its own `config.js`, `assets/` (envelope art, photos, music) and `invitation-assets/` (card bundle, CSS, fonts, artwork). Reads nothing from `../wedding-invitation/` or the root `config.js`, so shared content changes (times, venue, RSVP endpoint) must be made in both folders. Previous page kept as `index-backup.html` |

## Module dependencies

Dependencies are purely **asset references**, not code imports:

```mermaid
flowchart LR
    Pages["*.html pages (root, blog/, solutions/, authors/)"] --> CSS["css/*.min.css, css/style.css"]
    Pages --> JS["js/*.min.js, js/scripts.js"]
    Pages --> Images["images/, ico/, videos/, fonts/"]
    Contact["contact.html"] -. "AJAX (broken path)" .-> PHP["process.php"]
    BlogPages["blog/blog-*.html"] -. "intended, currently unused" .-> Templates["templates/*.hbs"]
    Templates -. "intended, currently broken" .-> BuildScripts["scripts/build.js / build_blogs_final.py"]
```

There is no cross-page JS routing, no shared state, and no inter-page data passing beyond plain `<a href>` navigation and URL query strings (e.g. the wedding page's `?lang=en`, and `/wedding/?dd=<event id>`, which shows the venue of that event in `wedding/config.js` — `?dd=nhagai` is the bride's-side version; unrelated to the main site).

## Important architectural decisions (Confirmed / Inferred)

- **No templating at serve time** (`Confirmed`): every page is literally stand-alone HTML. This maximizes GitHub Pages compatibility (zero build step needed to go live) at the cost of duplicated header/footer markup across ~90 files — any global nav/footer change must be hand-applied to every page (`Inferred` cost, consistent with the sheer number of per-page "Update ..." commits in git history).
- **Attempted but abandoned templating for blogs** (`Confirmed`): the `templates/*.hbs` + `scripts/build.js`/`build_blogs_final.py` system was built to solve the duplication problem for the 39 blog pages specifically, but a later refactor that moved scripts into `scripts/` (`Confirmed`, git commit `9d15d88 Change alt name and move script py to script folder`) broke the relative paths the scripts rely on, and it was never fixed. Current practice per [docs/FINAL_BLOG_SYNC_REPORT.md](../../docs/FINAL_BLOG_SYNC_REPORT.md) and related reports is manual/scripted one-off repair of individual blog files, not a repeatable build.
- **Hosting target is GitHub Pages** (`Confirmed` via `CNAME` + workflows), which dictates several other decisions: no PHP backend is actually usable, `.htaccess` is dead weight, and Jekyll-specific behavior (from the Jekyll workflow) is an additional, likely unintended, processing step over plain static files (no `_config.yml` present, so Jekyll runs with defaults).
