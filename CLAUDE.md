# CLAUDE.md

## What this is

Two unrelated static websites in one repo, deployed via GitHub Pages:

1. **FSC Software corporate website** (primary — nearly everything at the repo root). A marketing site for a Vietnam-based IT outsourcing/software development company (`fsc-software.com`). This is what almost all work in this repo is about.
2. **An embedded personal wedding invitation** (`wedding.html`, `config.js` at root, `wedding-invitation/`, `wedding/`) — unrelated side project, out of scope unless explicitly asked about.

**Full details, evidence, and file references live in [docs/project-profile/](docs/project-profile/). Read the relevant file there before making non-trivial changes** — this file is intentionally a short pointer, not a restatement.

## Tech stack (summary — see [01-tech-stack.md](docs/project-profile/01-tech-stack.md))

Plain HTML5 + Bootstrap 4 + jQuery + vendored plugins (Swiper, Fancybox, Isotope, Odometer, WOW.js). No framework, no bundler, no package manager in active use for the live site. `npm`'s only dependency (`handlebars`) belongs to a blog-build pipeline that is currently **broken** (see below). No database, no backend runtime except a non-functional PHP contact-form handler.

## Architecture essentials (see [02-architecture.md](docs/project-profile/02-architecture.md))

- Every `.html` page is **fully self-contained** — full head, nav, footer, and script tags duplicated in every file. There is no shared layout/include system for the live site. A global nav/footer change means editing every page.
- `blog/` holds the 39 real blog posts; root-level `blog-*.html` files are redirect stubs (`<meta http-equiv="refresh">`) to the new `/blog/...` location — don't delete them, and follow the same stub pattern for any future URL moves.
- `solutions/` (3 real, vertical-specific pages) is separate from `solutions01.html`–`solutions09.html` (generic, unbranded legacy template demo pages still linked in the main nav).

## Essential commands (see [10-build-and-run.md](docs/project-profile/10-build-and-run.md))

```bash
python3 -m http.server 8000   # local preview, no build step needed
```

**Do not run `npm run build`** expecting it to regenerate blog pages — it's broken (wrong paths; `package.json` even points at a `build.js` that doesn't exist). Edit blog HTML in `blog/` directly by hand, matching sibling files' structure.

## Critical implementation constraints

- **GitHub Pages hosting**: no PHP, no `.htaccess` effect, no server-side anything. Don't add backend-dependent features without first confirming a hosting change.
- **Contact form is currently non-functional** (wrong AJAX path + PHP unsupported on GitHub Pages) — don't assume it works; see [07-api-and-integrations.md](docs/project-profile/07-api-and-integrations.md) before touching it.
- **`scss/style.scss` is not compiled by anything in this repo.** Editing it has no effect on the live site. Edit `css/style.css` directly unless you're also setting up and running an external Sass compile step.
- **One GitHub Actions workflow ([static.yml](.github/workflows/static.yml)) deploys to GitHub Pages on every push to `main`, publishing an `rsync`-filtered copy of the repo.** Any new non-public file/folder at the root (docs, scripts, configs) must be added to its exclude list or it goes live; see [12-deployment.md](docs/project-profile/12-deployment.md).

## Coding conventions (see [04-code-conventions.md](docs/project-profile/04-code-conventions.md))

- kebab-case page filenames; 2-space HTML indent; follow the existing per-page `<head>` ordering (charset → viewport → title → meta → OG → Twitter → canonical → favicons → CSS) for any new page.
- No linter/formatter is configured — match surrounding code by hand.

## Testing and verification (see [11-testing-and-debugging.md](docs/project-profile/11-testing-and-debugging.md))

- **There are no automated tests.** Verify changes by serving locally and manually checking the specific page(s) you touched in a browser.
- Before claiming a UI change works, actually load the page locally — don't rely on reading the HTML alone.

## Project Profile documentation

Full profile (architecture, conventions, data flow, APIs, business logic, deployment, known issues, glossary, etc.) is under **[docs/project-profile/](docs/project-profile/)**:

- [00-project-overview.md](docs/project-profile/00-project-overview.md)
- [01-tech-stack.md](docs/project-profile/01-tech-stack.md)
- [02-architecture.md](docs/project-profile/02-architecture.md)
- [03-directory-structure.md](docs/project-profile/03-directory-structure.md)
- [04-code-conventions.md](docs/project-profile/04-code-conventions.md)
- [05-components-and-modules.md](docs/project-profile/05-components-and-modules.md)
- [06-data-flow.md](docs/project-profile/06-data-flow.md)
- [07-api-and-integrations.md](docs/project-profile/07-api-and-integrations.md)
- [08-ui-and-design-system.md](docs/project-profile/08-ui-and-design-system.md)
- [09-business-logic.md](docs/project-profile/09-business-logic.md)
- [10-build-and-run.md](docs/project-profile/10-build-and-run.md)
- [11-testing-and-debugging.md](docs/project-profile/11-testing-and-debugging.md)
- [12-deployment.md](docs/project-profile/12-deployment.md)
- [13-known-issues-and-tech-debt.md](docs/project-profile/13-known-issues-and-tech-debt.md)
- [14-glossary.md](docs/project-profile/14-glossary.md)

(The `docs/` folder also contains older, session-specific status reports from past blog-fixing work — e.g. `00_START_HERE.md`, `ACTION_PLAN.md`, `DELIVERY_SUMMARY.md`. Those are historical; `docs/project-profile/` is the current, maintained source of truth.)

**Before modifying code, consult the relevant Project Profile document(s) above.** They're evidence-based (cite exact files/lines) and flag several non-obvious traps (broken build scripts, the dead contact form, the deploy exclude list) that are easy to rediscover the hard way otherwise.

## Keeping this documentation current

Whenever a task changes any of the following, **update the corresponding `docs/project-profile/` file(s) in the same change**: architecture, tech stack/dependencies, components/modules, API contracts or integrations, business logic/claims on the site, data flow, UI/design conventions, build or deployment process, or testing procedures. Don't bother updating documentation for trivial changes (copy tweaks, a single image swap) that don't affect anything documented here.
