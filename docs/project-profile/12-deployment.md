# 12 — Deployment

## Deployment architecture

Static hosting on **GitHub Pages**, with a custom domain:

- [CNAME](../../CNAME) → `fsc-software.com`.
- A single workflow, [.github/workflows/static.yml](../../.github/workflows/static.yml), builds a filtered copy of the repo into `./_site` and deploys it. (The former `jekyll-gh-pages.yml` workflow was removed on 2026-12-18. Before that, both workflows deployed on every push and the Jekyll-processed copy was the one live — confirmed by `.htaccess` being served while other dotfiles were not.)

## Build output

`static.yml` runs `rsync` from the repo root into `./_site`, **excluding** everything that is not part of the public site:

- all dotfiles/dot-folders (`.git`, `.github`, `.claude`, `.htaccess`, `.gitignore`, …)
- every `*.md` file (including `CLAUDE.md` and READMEs)
- `docs/`, `scripts/`, `templates/`, `scss/`, `node_modules/`
- `package.json`, `package-lock.json`, `process.php`, `google-verification.html`
- `wedding-invitation/apps-script/`

It then adds `.nojekyll` and uploads `./_site` with `actions/upload-pages-artifact`. **When adding a new non-public file or folder at the repo root, add it to the exclude list**, otherwise it will be published.

To reproduce the artifact locally, run the same `rsync` command from the workflow into a scratch folder and inspect it.

## Hosting platform

GitHub Pages, under the `github-pages` deployment environment.

## Environment requirements

None beyond what GitHub Actions' hosted runners (`ubuntu-latest`) and GitHub Pages provide. No secrets beyond the default `GITHUB_TOKEN`-based permissions (`contents: read`, `pages: write`, `id-token: write`).

## Deployment process

[.github/workflows/static.yml](../../.github/workflows/static.yml) triggers on every push to `main` (and `workflow_dispatch`), concurrency group `"pages"`, `cancel-in-progress: false`. Action versions: `checkout@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`.

The repo's Pages settings must use **Source: GitHub Actions** (not "Deploy from a branch"); otherwise GitHub's built-in Jekyll build would publish the unfiltered repo again. `Unverified` from the repo alone — check in GitHub → Settings → Pages.

```mermaid
flowchart TD
    A[git push to main] --> C[static.yml]
    C --> E["rsync with excludes → ./_site"]
    E --> F["deploy-pages (environment: github-pages)"]
    F --> G["https://fsc-software.com"]
```

## Custom 404

[404.html](../../404.html) (renamed from `404-error.html`) is GitHub Pages' custom 404. Because it is served at whatever URL was missed, it uses `<base href="/">` so its relative asset paths resolve from the root, and it carries `noindex`.

## Rollback considerations

- GitHub Pages deployments are tied to Actions run history; a rollback today means **reverting the offending commit(s) on `main` and letting the workflow(s) redeploy**, or manually re-running a prior successful Actions run from the Actions tab (`Unverified` whether GitHub's current Pages UI exposes a one-click "redeploy this run" affordance — treat as something to check at the time, not assume).
- There is no blue/green or staged-rollout mechanism — every push to `main` goes straight to production for all visitors.

## What is NOT part of the current deployment

- **`.htaccess` is inert and no longer published.** GitHub Pages does not read or honor Apache configuration files. The caching, gzip, HTTPS-redirect, legacy-URL-rewrite, and security-header rules in [.htaccess](../../.htaccess) only take effect if this site is ever rehosted on an Apache server. Do not assume any of its `RewriteRule`s (e.g. the `blog-(.+)\.html` → `/blog/blog-$1.html` rewrite) are doing anything on the live site today — that's precisely why the hand-authored meta-refresh redirect stub files (`blog-*.html` at the root) exist as a GitHub-Pages-compatible substitute.
- **`process.php` cannot run and is no longer published.** GitHub Pages serves static files only; see [07-api-and-integrations.md](07-api-and-integrations.md).
- **The wedding-invitation side project's actual deployment target is ambiguous.** [wedding.html](../../wedding.html)'s own Open Graph tags reference `https://phi-linh.xyz/`, a domain different from `fsc-software.com` (this repo's `CNAME`), while `wedding-invitation/README.md` describes it as deployable to "GitHub Pages, Netlify or Vercel as is." `Unverified`: whether `wedding.html` is actually reachable/intended to be reachable at `fsc-software.com/wedding.html`, or whether it's meant to be deployed separately to `phi-linh.xyz` and its presence in this repo's root is just convenient co-location during development. Confirm with whoever owns the wedding domain before assuming either behavior is intentional.
