# 11 — Testing and Debugging

## Existing test framework

**None.** There is no Jest/Mocha/Playwright/Cypress/pytest/PHPUnit configuration or test file anywhere in the repository (`Confirmed` by a repo-wide search for `*.test.*`/`*spec*`, excluding `.venv` and third-party packages — only matches were inside `.venv`'s vendored `pip` package, which is unrelated). `verify_blogs_comprehensive.py` and `rebuild_blogs_complete.py` in [scripts/](../../scripts/) are **empty files (0 bytes)** — placeholders from a past session that were never filled in, not a test suite.

## Test commands

None exist to run. If you need to verify a change, rely on the manual steps in "Debugging procedures" below.

## Test coverage

Not applicable — 0% by absence of any test tooling. (Note: the FAQ page itself *claims* "minimum 80% unit test coverage for critical paths" as part of FSC Software's advertised client-facing development process — that claim describes services FSC Software sells to clients, and has no bearing on this marketing website's own codebase, which has no tests.)

## Debugging procedures

Since this is static HTML/CSS/JS with no runtime framework, debugging is standard web-page debugging:

1. **Serve locally** (see [10-build-and-run.md](10-build-and-run.md)) rather than opening files via `file://`, since AJAX (`process.php`) and some relative-path/favicon behavior can differ under `file://`.
2. **Browser DevTools** — Elements panel for markup/CSS issues (remember every page duplicates its own header/footer, so a fix found on one page does not automatically apply to others — check [05-components-and-modules.md](05-components-and-modules.md) for which chrome is duplicated); Console for JS errors from the vendored plugins (`jquery.*`, `swiper`, `fancybox`, `isotope`, `wow`, `odometer`, `stellar`); Network tab to confirm asset paths resolve (useful for diagnosing the known `php/process.php` vs `process.php` mismatch — see [07-api-and-integrations.md](07-api-and-integrations.md)).
3. **Check meta-refresh redirect stubs manually** if a legacy blog URL seems to "not work" — they redirect instantly via `<meta http-equiv="refresh">`, so a blank flash before redirect is expected behavior, not a bug.
4. **PHP debugging** (only relevant if testing `process.php` behavior): serve with `php -S localhost:8080` and check `logs/php-errors.log` (auto-created under the repo root on first error) and `logs/rate_limit_<md5(ip)>.txt` for the per-IP cooldown state. Delete the relevant `rate_limit_*` file to reset your own cooldown while testing.
5. **Blog metadata/content issues**: remember the blog build scripts are broken (see [10-build-and-run.md](10-build-and-run.md)) — do not try to "rebuild" a blog post to fix it; edit the HTML in [blog/](../../blog/) directly.

## Browser debugging setup

No project-specific browser extension, source-map-enabled dev build, or framework devtools are relevant here (no React/Vue/Angular). `css/style.css.map` does map back to `scss/style.scss` in DevTools' Sources/Elements panel if your browser loads it, but remember the SCSS is not the actual build source for the current `css/style.css` (no compiler wired up) — don't assume editing the SCSS and reloading will show changes.

## Common troubleshooting steps

| Symptom | Likely cause | Where to look |
|---|---|---|
| Contact form submit does nothing / silently fails | AJAX posts to `php/process.php`, which doesn't exist at that path, and GitHub Pages can't run PHP anyway | [js/contact.form.min.js](../../js/contact.form.min.js), [process.php](../../process.php), [07-api-and-integrations.md](07-api-and-integrations.md) |
| `npm run build` fails with "cannot find module" | `package.json`'s `build.js` reference doesn't match the real path | [package.json](../../package.json) vs [scripts/build.js](../../scripts/build.js), [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) |
| Editing `scss/style.scss` has no visible effect | No Sass compiler is wired into this repo | [04-code-conventions.md](04-code-conventions.md), [10-build-and-run.md](10-build-and-run.md) |
| A nav/footer change only shows on one page | Header/footer markup is duplicated per-file, not shared | [02-architecture.md](02-architecture.md), [05-components-and-modules.md](05-components-and-modules.md) |
| Blog "build" script runs but changes nothing | `scripts/build.js`/`build_blogs_final.py` look for files inside `scripts/`, where none exist | [10-build-and-run.md](10-build-and-run.md) |
| Office location map shows a NYC Hard Rock Cafe | Unedited template content, never replaced with a real FSC office embed | [our-offices.html](../../our-offices.html), [09-business-logic.md](09-business-logic.md) |

## Debugging the wedding-invitation side project

Out of scope for this profile — see its own [README.md](../../wedding-invitation/README.md), which documents a `python3 -m http.server 8080` local preview flow and a `?lang=en` query param for language testing.
