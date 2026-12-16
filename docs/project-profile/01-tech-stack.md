# 01 — Tech Stack

Scope: the FSC Software corporate site (repo root). The embedded `wedding-invitation/` project has its own stack described briefly at the end.

## Languages

- **HTML5** — hand-written, one fully self-contained file per page (no templating/includes at runtime). ~90 HTML files at the root + `blog/` + `solutions/` + `authors/`.
- **CSS** — `css/style.css` (compiled/hand-maintained) with a parallel Sass source at [scss/style.scss](../../scss/style.scss) (4260 lines, sectioned with a table of contents comment). `css/style.css.map` references `../scss/style.scss`, indicating the CSS was last compiled by an external Sass toolchain that is **not present in this repo** (no `gulpfile`, no `package.json` sass dependency). Editing `scss/style.scss` today has **no effect** on the shipped site unless the developer compiles it externally — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md).
- **JavaScript (ES5/legacy jQuery style)** — [js/scripts.js](../../js/scripts.js) (site init/behaviors) plus bundled third-party plugins (below). No ES modules, no bundler, no transpilation.
- **PHP** — [process.php](../../process.php), a single-file contact-form mailer. See [07-api-and-integrations.md](07-api-and-integrations.md) for why it's currently unreachable.
- **Node.js** — [scripts/build.js](../../scripts/build.js) / [scripts/build-smart.js](../../scripts/build-smart.js) / [scripts/fix_blogs.js](../../scripts/fix_blogs.js), used only for one-off/legacy blog templating and content-fixing scripts, not a build step for the deployed site.
- **Python 3** — a large set of one-off maintenance scripts under [scripts/](../../scripts/) (e.g. `build_blogs_final.py`, `sync_blogs.py`, `standardize_blogs.py`, `fix_remaining_blogs.py`) used in past sessions to generate/repair blog HTML. Standard library only — no `requirements.txt`, and the repo's `.venv` has no third-party packages installed (`Confirmed` via `pip list`).

## Frameworks / libraries (all vendored, no package manager)

All of the following are committed directly as minified files under [css/](../../css/) and [js/](../../js/) — they are **not** installed via npm/yarn and have no version-pinning beyond the filenames:

- Bootstrap (`css/bootstrap.min.css`, `js/bootstrap.min.js`) — grid/layout and base components.
- jQuery (`js/jquery.min.js`) — DOM/event glue for nearly every interactive widget.
- Font Awesome (`css/font-awesome.min.css`, `fonts/fontawesome-webfont.*`) — icon font.
- Swiper (`css/swiper.min.css`, `js/swiper.min.js`) — carousels/sliders.
- Fancybox (`css/fancybox.min.css`, `js/fancybox.min.js`) — lightbox/galleries.
- Isotope + imagesloaded (`js/isotope.min.js`, `js/imagesloaded.pkgd.min.js`) — filterable/masonry grids (e.g. clients, case studies).
- Odometer (`css/odometer.min.css`, `js/odometer.min.js`) — animated counters.
- WOW.js + animate.css (`js/wow.min.js`, `css/animate.min.css`) — scroll-triggered animations.
- jQuery Stellar (`js/jquery.stellar.js`) — parallax scrolling.
- jQuery Validate + jQuery Form (`js/jquery.validate.min.js`, `js/jquery.form.min.js`) — client-side form validation/AJAX submission (used by the contact form).
- `timeline.css` / `js/timeline.js` — custom timeline component (e.g. company history / process steps).
- Google Maps embed script ([js/google-maps.js](../../js/google-maps.js)) — office location map(s); **Unverified** whether it uses a billed API key or an embed URL (no key found in the file at a glance; treat as `Unverified` rather than assume).

## Build tooling (present but not actively used for the live site)

- **Handlebars** (`^4.7.7`, per [package.json](../../package.json) / [package-lock.json](../../package-lock.json)) — the only declared npm dependency, used by the Node blog-build script. Currently broken (wrong relative paths) — see [10-build-and-run.md](10-build-and-run.md).
- `package.json`'s `main`/`scripts.build` point at a `build.js` in the repo root, which **does not exist**; the real script is [scripts/build.js](../../scripts/build.js) (`Confirmed` discrepancy).

## Runtime requirements

- **Production**: none beyond a static file host (HTML/CSS/JS/images only). No server-side runtime is required for any page except the (currently non-functional) contact form, which would need a PHP runtime with `mail()` configured.
- **Local development**: any static file server. [.claude/launch.json](../../.claude/launch.json) documents two options already set up for this workspace: `python3 -m http.server 8000` or `php -S localhost:8080`.
- **Blog build scripts (if repaired)**: Node.js (any version compatible with Handlebars 4.7.x) and/or Python 3 (no extra packages needed).

## External services

- **GitHub Pages** — hosting, via custom domain `fsc-software.com` ([CNAME](../../CNAME)). See [12-deployment.md](12-deployment.md).
- **Google Fonts** / **Google Maps** — referenced from markup/JS; exact usage per-page is `Unverified` without checking each page's `<head>`.
- **PHP `mail()`** — intended transport for the contact form; requires a mail-capable PHP host, which GitHub Pages is not. `Confirmed` non-functional in the current deployment.
- Social platforms linked in nav/footer (Facebook, Instagram, LinkedIn) — outbound links only, not integrations.

## Dependency versions (from actual config files)

| Package | Version | Source |
|---|---|---|
| handlebars | `^4.7.7` (resolved `4.7.9`) | [package.json](../../package.json), [package-lock.json](../../package-lock.json) |

No other versioned dependency manifest exists for the main site (all other JS/CSS libraries are vendored minified files with no declared version metadata beyond what's in the filename/comment headers).

## The embedded wedding-invitation project (separate stack)

Per [wedding-invitation/README.md](../../wedding-invitation/README.md): plain HTML/CSS/JS, no build step, config-driven via `config.js`, deployable as-is to GitHub Pages/Netlify/Vercel. Has one server-side integration: [wedding-invitation/apps-script/Code.gs](../../wedding-invitation/apps-script/Code.gs), a **Google Apps Script** that writes RSVP submissions to a Google Sheet. This stack is independent of the FSC site and is not covered further in this profile.
