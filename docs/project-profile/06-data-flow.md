# 06 — Data Flow

There is very little "data" in this project in the application-state sense — it's a static site. This document covers the few places data actually moves.

## How data enters the application

1. **Visitor navigation** — a browser requests a static HTML file by URL; GitHub Pages returns the matching file (or a redirect-stub HTML file for moved URLs). No query-string-driven content on the FSC site itself (unlike the unrelated wedding page, which reads `?dd=<variant>`/`?cal=page` — see [00-project-overview.md](00-project-overview.md)).
2. **Contact form submission** — a visitor fills in name/email/subject/message in [contact.html](../../contact.html); `js/contact.form.min.js` intercepts submit and POSTs via AJAX. **This is currently a dead end** — see "Known breakage" below.
3. **Search box** — a client-side search input exists in the nav (`<form><input type="search" ...>`), but based on the markup alone it's `Unverified`/likely a non-functional placeholder (no backend or client-side index found for it).
4. **Editorial content** — all page copy (services, blog posts, case studies, FAQ) is authored directly into HTML files by a human/Claude session editing the repo; there is no CMS, headless or otherwise.

## How data is processed

- **Contact form (intended flow)**:
  ```mermaid
  sequenceDiagram
      participant U as Visitor (browser)
      participant JS as js/contact.form.min.js
      participant PHP as process.php
      participant Mail as PHP mail()
      U->>JS: Submit #contact form (name, email, subject, message)
      JS->>PHP: POST "php/process.php" (AJAX)
      Note over JS,PHP: ❌ Actual file is /process.php, not /php/process.php — 404 in practice
      PHP->>PHP: sanitize_input / sanitize_email / validate / rate-limit by IP
      PHP->>Mail: mail(to=sales@fsc-software.com, headers incl. Reply-To)
      PHP-->>U: JSON {success, message} (never reached today)
  ```
  Even if the path were fixed, GitHub Pages serves static files only and cannot execute `process.php` at all — so this flow requires moving the contact form's backend to a PHP-capable host (or swapping to a third-party form service) to ever function. See [07-api-and-integrations.md](07-api-and-integrations.md) and [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).

- **Blog content pipeline (intended, currently inert)**:
  ```mermaid
  flowchart LR
      A[blog/blog-*.html existing content] -->|extractTitle/Description/Keywords/Date/Tags/Content| B[scripts/build.js or build_blogs_final.py]
      B -->|Handlebars render with templates/layout.hbs + partials| C[Regenerated blog/blog-*.html]
  ```
  In practice this loop never runs successfully today because `BLOG_DIR`/`TEMPLATE_DIR` in both scripts resolve to `scripts/`, which contains neither the blog files nor `templates/`. Content changes to blog posts are made by directly editing the HTML in `blog/`.

## State management

None. There is no client-side application state, no `localStorage`/`sessionStorage` usage found on the FSC site (not checked exhaustively — treat as `Unverified` rather than impossible, but no evidence of it in `js/scripts.js` at a skim level), and no server-side session/state.

## Data persistence

- **None for the FSC site.** No database, no file-based content store beyond the HTML files themselves.
- `process.php` incidentally persists two kinds of local files if/when it ever runs: `logs/php-errors.log` (PHP error log) and `logs/rate_limit_<md5(ip)>.txt` (one file per visitor IP, holding a Unix timestamp, used for a 5-minute submission cooldown).

## Communication between modules

There is no inter-module communication in the software sense — pages are independent documents linked by `<a href>`. The only "communication" is:
- Browser → `process.php` (broken, see above).
- Build scripts reading existing HTML files as their only data source (no separate content/data files — metadata like title/description/tags is *extracted by regex* from the existing rendered HTML rather than stored in a structured format anywhere). This means the "source of truth" for a blog post's metadata is the HTML itself, not any JSON/YAML/front-matter file.

## Important data transformations

- `scripts/build.js` / `scripts/build_blogs_final.py` contain the only non-trivial data transformations in the repo: regex-based extraction of `<title>`, meta `description`/`keywords`, a human-readable date from a `.post-meta` span, tag links from `.post-tags`, and the article body from `.post-content` (with sidebar `col-lg-*` blocks and `<aside>` elements stripped out). These exist to let a single template regenerate all blog pages consistently — but, per above, are not currently exercised by any working entry point.
