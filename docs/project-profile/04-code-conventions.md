# 04 — Code Conventions

These are observed conventions from the existing code, not a style guide imposed on the project. Follow them when editing to stay consistent with the rest of the site.

## Naming conventions

- **Page files**: kebab-case, descriptive of the page (`about-us.html`, `service-ecommerce-solutions.html`, `news-single-sidebar-left.html`). Blog posts: `blog-<topic-slug>.html` (e.g. `blog-quantum-computing.html`), consistently under `blog/`.
- **CSS classes**: lowercase, hyphenated, template-era naming (`navbar`, `sandwich-menu`, `page-header`, `post-content`, `post-meta`, `post-tags`, `col-lg-4` from Bootstrap's grid). No BEM, no CSS modules, no utility-class framework beyond Bootstrap's own grid/utility classes.
- **IDs**: camelCase/PascalCase mix inherited from Bootstrap accordion patterns (`collapseOne`, `headingTwo` in [faq.html](../../faq.html)) — follow the existing per-component pattern rather than introducing a new convention.
- **Script filenames**: `scripts/` uses `verb_noun.py` / `verb-noun.js` (`fix_blogs.py`, `build-smart.js`, `restore_content_from_git.py`) — snake_case for Python, kebab-case for JS, no strict enforcement either way.
- **Images**: inconsistent — some descriptive (`hero.jpg`), some templated/numbered (`image04.jpg`, `LOGO_FSC-17.png`). No naming scheme to extend; just avoid colliding with existing names.

## File organization

- One HTML file per page, fully self-contained (full `<head>`, full nav, full footer). There is **no shared layout file for the live site** — editing shared chrome (header/nav/footer) means editing every page that needs the change. Only the (non-functional) blog build pipeline has shared partials, in [templates/](../../templates/).
- Shared static assets live in top-level, purpose-named folders: `css/`, `js/`, `images/`, `fonts/`, `ico/`, `videos/`.
- Page-relative asset paths: pages at the repo root reference assets as `css/...`, `js/...`, `images/...`; pages one level deep (`blog/`, `authors/`, `solutions/`) reference them as `../css/...`, `../images/...`, etc. **Keep this one-level-relative pattern** — don't introduce absolute paths (`/css/...`) inconsistently, since some pages already mix styles (e.g. nav links in [index.html](../../index.html) use both `/` for home and relative paths elsewhere).

## Coding style (HTML/CSS/JS)

- HTML: 2-space indentation, lowercase tags/attributes, Bootstrap 4-era markup (`class="row"`, `class="col-lg-4"`), HTML comments used as section dividers (`<!-- end logo -->`, `<!-- META TAGS -->`).
- CSS: [scss/style.scss](../../scss/style.scss) is organized into numbered sections with a table-of-contents comment block at the top (`01. GOOGLE FONTS`, `02. BODY`, … `28. TESTIMONIALS`, etc.) — if you touch styling, extend the relevant numbered section rather than appending unrelated rules at the end. Remember `scss/style.scss` is not currently wired into a build (see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md)) — changes there won't appear on the live site unless you also hand-edit (or externally recompile into) `css/style.css`.
- JS: plain jQuery-style scripts, no strict mode declarations observed, functions and `$(document).ready`-style initialization in [js/scripts.js](../../js/scripts.js). No linter config found (no `.eslintrc`, no `.stylelintrc`) — there is no automated style enforcement.

## Reusable patterns

- **Per-page SEO block** at the top of `<head>`: charset → viewport → `<title>` → author meta → description → keywords → Open Graph block → Twitter Card block → canonical link → favicon links → CSS links. New pages should follow this exact ordering to match the rest of the site (see any `blog/blog-*.html` for the fullest example, including JSON-LD `Article` structured data).
- **Redirect stub pattern**: old URLs that moved are replaced with a minimal HTML file containing `<meta http-equiv="refresh" content="0; url=...">` plus a `canonical` link and a plain-text fallback link (see [blogs.html](../../blogs.html), [blog-ai-revolution.html](../../blog-ai-revolution.html)). Use this pattern for any future URL moves instead of deleting old files outright (preserves SEO value, matches `.htaccess`'s intent even though `.htaccess` itself is inert on the current host).
- **Accordion/FAQ pattern**: Bootstrap collapse components with sequential English ordinal IDs (`collapseOne`...`collapseTen`) — see [faq.html](../../faq.html).

## Error handling

- Client-side: [process.php](../../process.php) returns structured JSON (`{success, message}` / `{success, errors: [...]}`) with appropriate HTTP status codes (400/405/429/500) and does basic server-side validation/sanitization (`sanitize_input`, `sanitize_email`, `FILTER_VALIDATE_EMAIL`, message length checks) plus a simple file-based rate limiter (one request per IP per 5 minutes, see `rate_limit_<md5(ip)>.txt` under a `logs/` folder it creates on demand). This is reasonable defensive code for what it is — but it is currently unreachable from the deployed site (see [07-api-and-integrations.md](07-api-and-integrations.md)), so don't assume it's exercised in production today.
- No client-side JS error handling pattern beyond whatever `jquery.validate.min.js` / `jquery.form.min.js` provide out of the box; no global error boundary (not applicable to plain HTML/jQuery).

## Logging

- [process.php](../../process.php) logs PHP errors to a self-created `logs/php-errors.log` (`ini_set('error_log', ...)`), and per-IP rate-limit timestamps to `logs/rate_limit_<hash>.txt`. No other logging exists anywhere in the project (purely static pages have nothing to log).

## Import conventions

- No module system. CSS/JS are included via plain `<link>`/`<script>` tags, repeated identically across pages in the order: Bootstrap → plugin CSS → `style.css` (for CSS), and jQuery → plugins → `scripts.js` (for JS, typically just before `</body>`). Keep new third-party assets consistent with this "vendor first, custom last" ordering if you add any.
- Python scripts in `scripts/` use only the standard library (`os`, `re`, `pathlib`, `sys`, `datetime`) — no external dependency has ever been added for them (`Confirmed`: empty `.venv`, no `requirements.txt`).

## Linting/formatting

- **None configured.** No ESLint, Prettier, Stylelint, EditorConfig, or Python formatter config found anywhere in the repo (outside `node_modules`/`.venv`). Formatting consistency is maintained by convention/copy-paste from existing files, not tooling.
