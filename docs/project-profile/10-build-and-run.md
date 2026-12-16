# 10 — Build and Run

## Prerequisites

- **To just view/edit the site**: nothing beyond a text editor and a browser — it's plain static HTML/CSS/JS with no build step for the pages themselves.
- **To serve it locally** (recommended over opening files via `file://`, since some relative paths/AJAX behavior differ): Python 3 (for `http.server`) or PHP (if you want `process.php` to actually run locally), per [.claude/launch.json](../../.claude/launch.json).
- **To attempt the (currently broken) blog build pipeline**: Node.js + npm (for the Handlebars path) and/or Python 3 (for the equivalent Python script) — see "Known-broken build pipeline" below before investing time in this.

## Installation

```bash
# Node dependency (only used by the legacy/broken blog build script)
npm install
```

This installs `handlebars` per [package.json](../../package.json)/[package-lock.json](../../package-lock.json). **No installation step is required to run or preview the live site itself** — there is nothing else to install.

## Environment configuration

No `.env` file, no environment variables, and no secrets are used anywhere in the FSC site (`Confirmed` — `.gitignore` defensively excludes `.env`/`.env.local`, but none exist or are referenced in any script). `process.php` requires no configuration beyond a working PHP `mail()` setup on whatever host eventually runs it.

## Local development commands

Serve the whole repo as static files from the repo root:

```bash
# Option A — Python (matches .claude/launch.json "static-http")
python3 -m http.server 8000
# then open http://localhost:8000/

# Option B — PHP built-in server (needed if you want process.php to actually respond)
php -S localhost:8080
# then open http://localhost:8080/
```

Then open any page directly, e.g. `http://localhost:8000/index.html`, `http://localhost:8000/blog/blogs.html`, `http://localhost:8000/our-offices.html`.

There is no hot-reload/watch tooling — refresh the browser after editing a file.

## Known-broken build pipeline (read before trying to "build" the blogs)

[package.json](../../package.json) declares `"main": "build.js"` and `"scripts": {"build": "node build.js"}`, but **`build.js` does not exist at the repo root** — the actual script is [scripts/build.js](../../scripts/build.js). Running `npm run build` as-written will fail with a module-not-found error.

Even calling the real script directly will not work as intended:

```bash
node scripts/build.js
# or
python3 scripts/build_blogs_final.py
# or
bash scripts/run_build.sh   # this one also fails: it `cd`s to the repo root then calls
                             # `python3 build_blogs_final.py` with no scripts/ prefix — file not found
```

Both `scripts/build.js` and `scripts/build_blogs_final.py` compute their working directories as `__dirname`/`Path(__file__).parent` — i.e. `scripts/` — and look for `blog-*.html` files and a `templates/` folder **inside `scripts/`**. Neither exists there: the real blog posts live in [blog/](../../blog/), and the real `templates/` directory lives at the repo root. The scripts will run without crashing but will find and process **zero files** (or, for `run_build.sh`, fail immediately on the wrong path). This is a direct consequence of git commit `9d15d88` ("Change alt name and move script py to script folder"), which relocated the scripts without updating their internal path assumptions — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md) for the full analysis and what it would take to fix.

**Current actual practice for editing blog content**: hand-edit the relevant `blog/blog-*.html` file directly, keeping its structure consistent with sibling files (full head/SEO block, JSON-LD, `.post-content`, `.post-meta`, `.post-tags`) — do not rely on any script to regenerate it.

## "Build" commands for styling (manual today)

There is no npm/gulp task that compiles `scss/style.scss` → `css/style.css` in this repo. If you edit the SCSS, you must compile it yourself with an external Sass toolchain (e.g. `sass scss/style.scss css/style.css`, requires the `sass` CLI or `dart-sass`/`node-sass`, **not currently a project dependency**) and commit the resulting `css/style.css` (and ideally regenerate `css/style.css.map`). Otherwise, edit `css/style.css` directly, accepting that `scss/style.scss` will drift out of sync (`Confirmed` risk — see [13-known-issues-and-tech-debt.md](13-known-issues-and-tech-debt.md)).

## Production build process

**There is none.** The deployed artifact is the repository's working tree itself (or, for the Jekyll workflow, the working tree passed through Jekyll's default processing — see [12-deployment.md](12-deployment.md)). There is no compile/minify/bundle step between committing a change and it going live other than whichever GitHub Actions workflow runs on push to `main`.

## Preview before deploying

Use the local static server above and click through the specific page(s) you changed. Since every page is self-contained, there is no global "does the site still build" signal beyond manually checking the pages you touched — there is no automated broken-link checker or HTML validator wired into this repo (`Confirmed` absence; [scripts/check_blogs.sh](../../scripts/check_blogs.sh) and [scripts/count_blogs.sh](../../scripts/count_blogs.sh) are blog-specific ad hoc helpers from past sessions, not general-purpose checks — review their contents before relying on them for anything beyond their original one-off use).
